'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getProductosAdmin, crearProducto, actualizarProducto, eliminarProducto } from '@/lib/productos';
import styles from './page.module.css';

const CATEGORIAS = [
  { id: 'cafe-alimentos', nombre: 'Café & Alimentos' },
  { id: 'bebidas', nombre: 'Bebidas Naturales' },
  { id: 'suplementos', nombre: 'Suplementos' },
  { id: 'snacks', nombre: 'Snacks & Alimentos' },
  { id: 'anchetas', nombre: 'Anchetas & Regalos' },
  { id: 'condimentos', nombre: 'Condimentos & Aceites' },
];

const BADGES = ['', 'Nuevo', 'Oferta', 'Organico', 'Vegano'];

const EMPTY_FORM = {
  nombre: '',
  descripcion: '',
  precio: '',
  precioAnterior: '',
  categoria: '',
  badge: '',
  agotado: false,
  imagenUrl: '',
};

function formatPrice(price) {
  if (!price) return '';
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);
}

export default function AdminDashboard({ user, onLogout }) {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imagenFile, setImagenFile] = useState(null);
  const [imagenPreview, setImagenPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const cargar = async () => {
    setLoading(true);
    try {
      const data = await getProductosAdmin();
      setProductos(data);
    } catch {
      showToast('Error al cargar productos', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImagen = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImagenFile(file);
    setImagenPreview(URL.createObjectURL(file));
  };

  const openNew = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setImagenFile(null);
    setImagenPreview('');
    setShowForm(true);
  };

  const openEdit = (p) => {
    setEditing(p.id);
    setForm({
      nombre:         p.nombre || '',
      descripcion:    p.descripcion || '',
      precio:         p.precio || '',
      precioAnterior: p.precio_anterior || '',
      categoria:      p.categoria || '',
      badge:          p.badge || '',
      agotado:        p.agotado || false,
      imagenUrl:      p.imagen_url || '',
    });
    setImagenFile(null);
    setImagenPreview(p.imagen_url || '');
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre || !form.precio || !form.categoria) {
      showToast('Nombre, precio y categoría son requeridos', 'error');
      return;
    }
    setSaving(true);
    try {
      const data = {
        ...form,
        precio: Number(form.precio),
        precioAnterior: form.precioAnterior ? Number(form.precioAnterior) : null,
      };
      if (editing) {
        await actualizarProducto(editing, data, imagenFile);
        showToast('Producto actualizado ✅');
      } else {
        await crearProducto(data, imagenFile);
        showToast('Producto creado ✅');
      }
      setShowForm(false);
      cargar();
    } catch (err) {
      showToast('Error al guardar: ' + err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, nombre) => {
    if (!confirm(`¿Desactivar el producto "${nombre}"? No se borrará de la base de datos.`)) return;
    try {
      await eliminarProducto(id);
      showToast('Producto desactivado');
      cargar();
    } catch {
      showToast('Error al desactivar', 'error');
    }
  };

  return (
    <div className={styles.adminPage}>
      {/* Toast */}
      {toast && (
        <div className={`${styles.toast} ${styles['toast' + toast.type.charAt(0).toUpperCase() + toast.type.slice(1)]}`} role="alert">
          {toast.type === 'success' ? '✅' : '❌'} {toast.msg}
        </div>
      )}

      {/* Header Admin */}
      <div className={styles.adminHeader}>
        <div className="container">
          <div className={styles.adminHeaderInner}>
            <div>
              <h1 className={styles.adminTitle}>⚖️🌿 Panel de Administración</h1>
              <p className={styles.adminUser}>Sesión: {user.email}</p>
            </div>
            <div className={styles.adminHeaderActions}>
              <a href="/" className="btn btn-outline btn-sm" style={{ borderColor: 'rgba(245,240,232,0.4)', color: 'var(--crema)' }} target="_blank">
                Ver tienda ↗
              </a>
              <button className="btn btn-sm" style={{ background: 'rgba(245,240,232,0.1)', color: 'var(--crema)', border: '1px solid rgba(245,240,232,0.2)' }} onClick={onLogout}>
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 32, paddingBottom: 80 }}>
        {/* Stats */}
        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <span className={styles.statNum}>{productos.filter(p => p.activo !== false).length}</span>
            <span className={styles.statLabel}>Productos activos</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNum}>{productos.filter(p => p.agotado).length}</span>
            <span className={styles.statLabel}>Agotados</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNum}>{[...new Set(productos.map(p => p.categoria))].length}</span>
            <span className={styles.statLabel}>Categorías</span>
          </div>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <h2 className={styles.sectionTitle}>Catálogo de Productos</h2>
          <button id="admin-add-product-btn" className="btn btn-primary" onClick={openNew}>
            + Nuevo producto
          </button>
        </div>

        {/* Tabla */}
        {loading ? (
          <p style={{ textAlign: 'center', padding: '48px', color: 'var(--gris-medio)' }}>Cargando...</p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id} className={p.activo === false ? styles.rowInactive : ''}>
                    <td>
                      {p.imagen_url ? (
                        <Image src={p.imagen_url} alt={p.nombre} width={48} height={48} style={{ borderRadius: 8, objectFit: 'cover' }} />
                      ) : (
                        <div className={styles.noImg}>🌿</div>
                      )}
                    </td>
                    <td>
                      <span className={styles.productName}>{p.nombre}</span>
                      {p.badge && <span className={`badge badge-${p.badge.toLowerCase()}`} style={{ marginLeft: 6 }}>{p.badge}</span>}
                    </td>
                    <td><span className={styles.catChip}>{p.categoria?.replace('-', ' & ')}</span></td>
                    <td>
                      <strong>{formatPrice(p.precio)}</strong>
                      {p.precio_anterior && (
                        <span style={{ display: 'block', fontSize: 12, textDecoration: 'line-through', color: 'var(--gris-medio)' }}>
                          {formatPrice(p.precio_anterior)}
                        </span>
                      )}
                    </td>
                    <td>
                      {p.activo === false
                        ? <span className="badge badge-agotado">Inactivo</span>
                        : p.agotado
                          ? <span className="badge badge-agotado">Agotado</span>
                          : <span className="badge badge-nuevo">Activo</span>}
                    </td>
                    <td>
                      <div className={styles.rowActions}>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>Editar</button>
                        {p.activo !== false && (
                          <button className="btn btn-sm" style={{ background: 'var(--magenta)', color: '#fff', border: 'none' }} onClick={() => handleDelete(p.id, p.nombre)}>
                            Desactivar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de formulario */}
      {showForm && (
        <>
          <div className={styles.modalOverlay} onClick={() => setShowForm(false)} aria-hidden="true" />
          <div className={styles.modal} role="dialog" aria-labelledby="product-form-title" aria-modal="true">
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle} id="product-form-title">
                {editing ? 'Editar producto' : 'Nuevo producto'}
              </h2>
              <button className={styles.closeBtn} onClick={() => setShowForm(false)} aria-label="Cerrar formulario">✕</button>
            </div>

            <form onSubmit={handleSubmit} className={styles.productForm}>
              {/* Imagen */}
              <div className={styles.imagenSection}>
                <div className={styles.imagenPreview}>
                  {imagenPreview
                    ? <Image src={imagenPreview} alt="Vista previa" fill style={{ objectFit: 'cover', borderRadius: 12 }} />
                    : <span style={{ fontSize: 48, opacity: 0.4 }}>🌿</span>}
                </div>
                <div>
                  <label className="form-label">Imagen del producto</label>
                  <input
                    id="product-image-input"
                    type="file"
                    accept="image/*"
                    onChange={handleImagen}
                    className={styles.fileInput}
                  />
                  <p style={{ fontSize: 12, color: 'var(--gris-medio)', marginTop: 4 }}>
                    JPG, PNG o WebP. Máx. 5MB.
                  </p>
                  {!imagenFile && (
                    <div className="form-group" style={{ marginTop: 8 }}>
                      <label className="form-label" htmlFor="product-imageurl">O pega una URL de imagen</label>
                      <input id="product-imageurl" name="imagenUrl" type="url" className="form-input" placeholder="https://..." value={form.imagenUrl} onChange={(e) => { handleChange(e); setImagenPreview(e.target.value); }} />
                    </div>
                  )}
                </div>
              </div>

              {/* Campos */}
              <div className={styles.formGrid}>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label" htmlFor="product-nombre">Nombre del producto *</label>
                  <input id="product-nombre" name="nombre" type="text" className="form-input" placeholder="Ej: Granola de Frutos Rojos" value={form.nombre} onChange={handleChange} required />
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label" htmlFor="product-desc">Descripción</label>
                  <textarea id="product-desc" name="descripcion" className="form-textarea" placeholder="Describe el producto, beneficios, modo de uso..." value={form.descripcion} onChange={handleChange} rows={3} />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="product-precio">Precio (COP) *</label>
                  <input id="product-precio" name="precio" type="number" className="form-input" placeholder="23000" value={form.precio} onChange={handleChange} min="0" required />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="product-precioAnt">Precio anterior (opcional)</label>
                  <input id="product-precioAnt" name="precioAnterior" type="number" className="form-input" placeholder="28000" value={form.precioAnterior} onChange={handleChange} min="0" />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="product-categoria">Categoría *</label>
                  <select id="product-categoria" name="categoria" className="form-select" value={form.categoria} onChange={handleChange} required>
                    <option value="">Selecciona una categoría</option>
                    {CATEGORIAS.map((c) => (
                      <option key={c.id} value={c.id}>{c.nombre}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="product-badge">Badge</label>
                  <select id="product-badge" name="badge" className="form-select" value={form.badge} onChange={handleChange}>
                    {BADGES.map((b) => (
                      <option key={b} value={b}>{b || 'Sin badge'}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.checkboxGroup}>
                  <input id="product-agotado" name="agotado" type="checkbox" checked={form.agotado} onChange={handleChange} />
                  <label htmlFor="product-agotado" className={styles.checkboxLabel}>Marcar como agotado</label>
                </div>
              </div>

              <div className={styles.formFooter}>
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancelar</button>
                <button id="save-product-btn" type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Guardando...' : (editing ? 'Actualizar producto' : 'Crear producto')}
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
