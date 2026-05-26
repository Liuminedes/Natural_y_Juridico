/**
 * productos.js — Capa de datos con Supabase
 *
 * Estrategias de optimización implementadas:
 * 1. select() con columnas explícitas — nunca select *
 * 2. Caché en sessionStorage (5 min TTL) — evita re-fetches innecesarios
 * 3. Consultas indexadas — usa el índice compuesto (activo, categoria, created_at)
 * 4. limit(50) en listados públicos — evita cargar todo el catálogo de golpe
 * 5. Imágenes: path único por nombre/timestamp — evita duplicados en Storage
 */

import { supabase } from './supabase';

// ── Columnas para el catálogo público (mínimas necesarias) ──────
const PUBLIC_COLS =
  'id,nombre,descripcion,precio,precio_anterior,categoria,badge,imagen_url,agotado';

// ── Columnas para el admin (incluye metadatos) ──────────────────
const ADMIN_COLS =
  'id,nombre,descripcion,precio,precio_anterior,categoria,badge,imagen_url,agotado,activo,created_at,updated_at';

// ─── CACHÉ EN SESIÓN ────────────────────────────────────────────
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutos

function getCached(key) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL_MS) {
      sessionStorage.removeItem(key);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function setCache(key, data) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(key, JSON.stringify({ data, ts: Date.now() }));
  } catch {
    // sessionStorage puede estar lleno o bloqueado — ignorar silenciosamente
  }
}

function clearCatalogCache() {
  if (typeof window === 'undefined') return;
  try {
    Object.keys(sessionStorage)
      .filter((k) => k.startsWith('productos_'))
      .forEach((k) => sessionStorage.removeItem(k));
  } catch {}
}

// ─── LECTURA PÚBLICA ────────────────────────────────────────────

/**
 * Obtiene los productos activos del catálogo público.
 * Usa caché de 5 minutos para minimizar lecturas en Supabase.
 */
export async function getProductos(categoria = null) {
  const cacheKey = `productos_${categoria ?? 'todos'}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  let query = supabase
    .from('productos')
    .select(PUBLIC_COLS)
    .eq('activo', true)
    .order('created_at', { ascending: false })
    .limit(50);

  if (categoria && categoria !== 'todos') {
    query = query.eq('categoria', categoria);
  }

  const { data, error } = await query;
  if (error) throw error;

  const result = data ?? [];
  setCache(cacheKey, result);
  return result;
}

/**
 * Obtiene un solo producto por ID (con caché).
 */
export async function getProducto(id) {
  const cacheKey = `producto_${id}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const { data, error } = await supabase
    .from('productos')
    .select(PUBLIC_COLS)
    .eq('id', id)
    .eq('activo', true)
    .single();

  if (error) throw error;
  setCache(cacheKey, data);
  return data;
}

// ─── ESCRITURA ADMIN ─────────────────────────────────────────────

/**
 * Obtiene todos los productos para el panel admin (sin caché).
 */
export async function getProductosAdmin() {
  const { data, error } = await supabase
    .from('productos')
    .select(ADMIN_COLS)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/**
 * Crea un nuevo producto.
 * Si viene un archivo de imagen lo sube primero a Supabase Storage.
 */
export async function crearProducto(data, imagenFile) {
  let imagen_url = data.imagenUrl || '';
  if (imagenFile) {
    imagen_url = await subirImagen(imagenFile);
  }

  const { error } = await supabase.from('productos').insert([{
    nombre:           data.nombre,
    descripcion:      data.descripcion || null,
    precio:           Number(data.precio),
    precio_anterior:  data.precioAnterior ? Number(data.precioAnterior) : null,
    categoria:        data.categoria,
    badge:            data.badge || null,
    imagen_url,
    agotado:          Boolean(data.agotado),
    activo:           true,
  }]);

  if (error) throw error;
  clearCatalogCache();
}

/**
 * Actualiza un producto existente.
 */
export async function actualizarProducto(id, data, imagenFile) {
  let imagen_url = data.imagenUrl || '';
  if (imagenFile) {
    imagen_url = await subirImagen(imagenFile, id);
  }

  const update = {
    nombre:          data.nombre,
    descripcion:     data.descripcion || null,
    precio:          Number(data.precio),
    precio_anterior: data.precioAnterior ? Number(data.precioAnterior) : null,
    categoria:       data.categoria,
    badge:           data.badge || null,
    agotado:         Boolean(data.agotado),
    activo:          data.activo !== undefined ? data.activo : true,
  };

  if (imagen_url) update.imagen_url = imagen_url;

  const { error } = await supabase
    .from('productos')
    .update(update)
    .eq('id', id);

  if (error) throw error;
  clearCatalogCache();
}

/**
 * Desactiva un producto (soft delete — no borra de la BD).
 */
export async function eliminarProducto(id) {
  const { error } = await supabase
    .from('productos')
    .update({ activo: false })
    .eq('id', id);

  if (error) throw error;
  clearCatalogCache();
}

// ─── SUPABASE STORAGE — IMÁGENES ────────────────────────────────

/**
 * Sube una imagen al bucket "productos" de Supabase Storage.
 * - Convierte a WebP si el navegador lo soporta (reduce tamaño ~30%)
 * - Usa el id del producto como nombre de archivo para evitar duplicados
 * - Retorna la URL pública CDN (sin auth requerida)
 */
export async function subirImagen(file, productoId = null) {
  // Comprimir y convertir a WebP antes de subir
  const fileOptimizado = await comprimirImagen(file);

  const ext = fileOptimizado.type === 'image/webp' ? 'webp' : file.name.split('.').pop();
  const nombreArchivo = productoId
    ? `${productoId}.${ext}`                      // reemplaza la imagen anterior del mismo producto
    : `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const path = `catalogo/${nombreArchivo}`;

  const { error: uploadError } = await supabase.storage
    .from('productos')
    .upload(path, fileOptimizado, {
      upsert: true,         // sobreescribe si ya existe (evita duplicados)
      contentType: fileOptimizado.type,
      cacheControl: '31536000', // 1 año de caché en CDN
    });

  if (uploadError) throw uploadError;

  // URL pública — no requiere auth, servida por CDN de Supabase
  const { data } = supabase.storage.from('productos').getPublicUrl(path);
  return data.publicUrl;
}

/**
 * Comprime una imagen usando Canvas API antes de subirla.
 * Reduce el consumo de Storage sin perder calidad visible.
 * Máximo 800x800px, calidad 0.82, formato WebP.
 */
async function comprimirImagen(file, maxPx = 800, quality = 0.82) {
  return new Promise((resolve) => {
    // Si el navegador no soporta canvas, devolver el archivo original
    if (typeof window === 'undefined' || !window.createImageBitmap) {
      resolve(file);
      return;
    }

    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement('canvas');
      let { width, height } = img;
      if (width > maxPx || height > maxPx) {
        const ratio = Math.min(maxPx / width, maxPx / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => resolve(blob ?? file),
        'image/webp',
        quality
      );
    };
    img.onerror = () => resolve(file);
    img.src = url;
  });
}
