'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard/ProductCard';
import { getProductos } from '@/lib/productos';
import styles from './page.module.css';

const CATEGORIAS = [
  { id: 'cafe-alimentos', nombre: 'Café & Alimentos', emoji: '☕' },
  { id: 'bebidas', nombre: 'Bebidas Naturales', emoji: '🥤' },
  { id: 'suplementos', nombre: 'Suplementos', emoji: '💪' },
  { id: 'snacks', nombre: 'Snacks', emoji: '🌾' },
  { id: 'anchetas', nombre: 'Anchetas 🎁', emoji: '🎁' },
  { id: 'condimentos', nombre: 'Condimentos', emoji: '🫙' },
];

const FEATURES = [
  { icon: '🌿', title: 'Naturalidad', desc: 'Solo lo que viene de la tierra, seleccionado con criterio real.' },
  { icon: '✅', title: 'Confianza', desc: 'Si está en nuestra tienda, tiene respaldo. Como un sello jurídico.' },
  { icon: '🚚', title: 'Domicilios', desc: 'Te lo llevamos a la puerta. Toda Bogotá, Lun–Dom 8am–7pm.' },
  { icon: '⚖️', title: 'Asesoría Legal', desc: 'Orientación jurídica accesible. El derecho también es tuyo.' },
  { icon: '💚', title: 'Bienestar', desc: 'No vendemos productos, vendemos un estilo de vida consciente.' },
  { icon: '☕', title: 'Calidez', desc: 'Trato personalizado, como en una tienda de barrio con alma premium.' },
];

export default function HomePage() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductos()
      .then((data) => {
        setProductos(data.slice(0, 8));
      })
      .catch(() => setProductos([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* ══ HERO ══ */}
      <section className={styles.hero} aria-label="Presentación de la tienda">
        <div className={styles.heroPattern} aria-hidden="true" />
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <span>🌿</span>
              Tienda Naturista · Café · Asesoría Legal
            </div>

            <h1 className={styles.heroTitle}>
              Lo natural,{' '}
              <span className={styles.heroTitleAccent}>ahora a tu puerta</span>
            </h1>

            <p className={styles.heroDesc}>
              Suplementos, bebidas naturales, granolas, café de especialidad y mucho más.
              Domicilios a toda Bogotá. Cada producto, una decisión consciente.
            </p>

            <div className={styles.heroActions}>
              <Link href="/catalogo" className="btn btn-primary btn-lg">
                Ver catálogo 🛍️
              </Link>
              <a
                href="https://wa.me/573108500575?text=Hola!%20me%20gustar%C3%ADa%20pedir%20un%20domicilio"
                className="btn btn-whatsapp btn-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir domicilio
              </a>
            </div>

            <div className={styles.heroPills}>
              <span className={styles.heroPill}>📍 Quinta Paredes, Bogotá</span>
              <span className={styles.heroPill}>🕐 Lun–Dom 8am–7pm</span>
              <span className={styles.heroPill}>📱 310 850 0575</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CATEGORÍAS ══ */}
      <section className="section" aria-labelledby="categorias-title">
        <div className="container">
          <h2 className="section-title" id="categorias-title">Explora por categoría</h2>
          <p className="section-subtitle">
            Encuentra exactamente lo que tu cuerpo necesita hoy
          </p>
          <div className="divider" aria-hidden="true" />
          <div className={styles.categories}>
            {CATEGORIAS.map((cat) => (
              <Link
                key={cat.id}
                href={`/catalogo?cat=${cat.id}`}
                className={styles.categoryCard}
                aria-label={`Ver productos de ${cat.nombre}`}
              >
                <span className={styles.categoryEmoji} aria-hidden="true">{cat.emoji}</span>
                <span className={styles.categoryName}>{cat.nombre}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRODUCTOS DESTACADOS ══ */}
      <section className="section section-alt" aria-labelledby="destacados-title">
        <div className="container">
          <h2 className="section-title" id="destacados-title">Productos destacados</h2>
          <p className="section-subtitle">
            Nuestros productos más queridos por la comunidad
          </p>
          <div className="divider" aria-hidden="true" />

          {loading ? (
            <div className={styles.loadingGrid} aria-busy="true" aria-label="Cargando productos">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={styles.skeletonCard}>
                  <div className={`skeleton ${styles.skeletonImg}`} />
                  <div className={styles.skeletonBody}>
                    <div className="skeleton" style={{ height: 14, width: '60%' }} />
                    <div className="skeleton" style={{ height: 16, width: '80%' }} />
                    <div className="skeleton" style={{ height: 12, width: '100%' }} />
                    <div className="skeleton" style={{ height: 24, width: '45%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : productos.length > 0 ? (
            <div className={styles.productsGrid}>
              {productos.map((p) => (
                <ProductCard key={p.id} producto={p} />
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--gris-medio)', padding: '48px 0' }}>
              🌱 Estamos cargando nuestros productos. ¡Vuelve pronto o escríbenos!
            </p>
          )}

          {productos.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: 48 }}>
              <Link href="/catalogo" className="btn btn-outline btn-lg">
                Ver todos los productos →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ══ POR QUÉ NOSOTROS ══ */}
      <section className="section" aria-labelledby="features-title">
        <div className="container">
          <h2 className="section-title" id="features-title">¿Por qué elegirnos?</h2>
          <p className="section-subtitle">
            Somos mucho más que una tienda. Somos un concepto de bienestar integral.
          </p>
          <div className="divider" aria-hidden="true" />
          <div className={styles.features}>
            {FEATURES.map((f) => (
              <div key={f.title} className={styles.feature}>
                <div className={styles.featureIcon} aria-hidden="true">{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="section" aria-labelledby="cta-title">
        <div className="container">
          <div className={styles.ctaSection}>
            <div className={styles.ctaPattern} aria-hidden="true" />
            <h2 className={styles.ctaTitle} id="cta-title">
              ¿Listo para pedir tu domicilio? 🚚
            </h2>
            <p className={styles.ctaSubtitle}>
              Escríbenos por WhatsApp y te lo llevamos hoy. Toda Bogotá. Lun–Dom 8am–7pm.
            </p>
            <div className={styles.ctaActions}>
              <a
                href="https://wa.me/573108500575"
                className="btn btn-whatsapp btn-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribir por WhatsApp
              </a>
              <Link href="/catalogo" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(245,240,232,0.5)', color: 'var(--crema)' }}>
                Explorar tienda
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
