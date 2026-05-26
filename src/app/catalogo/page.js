'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard/ProductCard';
import { getProductos } from '@/lib/productos';
import styles from './page.module.css';

const CATEGORIAS = [
  { id: 'todos', nombre: 'Todos', emoji: '🌿' },
  { id: 'cafe-alimentos', nombre: 'Café & Alimentos', emoji: '☕' },
  { id: 'bebidas', nombre: 'Bebidas', emoji: '🥤' },
  { id: 'suplementos', nombre: 'Suplementos', emoji: '💪' },
  { id: 'snacks', nombre: 'Snacks', emoji: '🌾' },
  { id: 'anchetas', nombre: 'Anchetas', emoji: '🎁' },
  { id: 'condimentos', nombre: 'Condimentos', emoji: '🫙' },
];

export default function CatalogoPage() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get('cat') || 'todos';

  const [categoriaActiva, setCategoriaActiva] = useState(catParam);
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');

  const cargar = useCallback(async (cat) => {
    setLoading(true);
    try {
      const data = await getProductos(cat);
      setProductos(data);
    } catch {
      setProductos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setCategoriaActiva(catParam);
  }, [catParam]);

  useEffect(() => {
    cargar(categoriaActiva);
  }, [categoriaActiva, cargar]);

  const productosFiltrados = productos.filter((p) =>
    p.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.descripcion?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <h1 className={styles.pageTitle}>🌿 Tienda Natural</h1>
          <p className={styles.pageSubtitle}>
            Productos seleccionados con criterio real. Cada uno, una decisión consciente.
          </p>
          {/* Búsqueda */}
          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon} aria-hidden="true">🔍</span>
            <input
              id="catalog-search"
              type="search"
              className={styles.searchInput}
              placeholder="Buscar productos..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              aria-label="Buscar productos en el catálogo"
            />
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 32, paddingBottom: 80 }}>
        {/* Filtros de categoría */}
        <div className={styles.filters} role="list" aria-label="Filtrar por categoría">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat.id}
              role="listitem"
              id={`filter-${cat.id}`}
              className={`${styles.filterBtn} ${categoriaActiva === cat.id ? styles.filterActive : ''}`}
              onClick={() => { setCategoriaActiva(cat.id); setBusqueda(''); }}
              aria-pressed={categoriaActiva === cat.id}
            >
              <span aria-hidden="true">{cat.emoji}</span>
              {cat.nombre}
            </button>
          ))}
        </div>

        {/* Resultados */}
        {loading ? (
          <div className={styles.grid} aria-busy="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className={styles.skeletonCard}>
                <div className={`skeleton ${styles.skeletonImg}`} />
                <div className={styles.skeletonBody}>
                  <div className="skeleton" style={{ height: 12, width: '55%' }} />
                  <div className="skeleton" style={{ height: 16, width: '80%' }} />
                  <div className="skeleton" style={{ height: 24, width: '40%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : productosFiltrados.length > 0 ? (
          <>
            <p className={styles.resultCount} aria-live="polite">
              {productosFiltrados.length} {productosFiltrados.length === 1 ? 'producto encontrado' : 'productos encontrados'}
            </p>
            <div className={styles.grid}>
              {productosFiltrados.map((p) => (
                <ProductCard key={p.id} producto={p} />
              ))}
            </div>
          </>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">🌱</span>
            <h2 className={styles.emptyTitle}>Sin resultados</h2>
            <p className={styles.emptyDesc}>
              No encontramos productos con esos filtros. Prueba con otra categoría o{' '}
              <a href="https://wa.me/573108500575" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--verde-bosque)', fontWeight: 600 }}>
                escríbenos por WhatsApp
              </a>{' '}
              para solicitar un producto específico.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
