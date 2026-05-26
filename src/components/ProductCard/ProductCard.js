'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import styles from './ProductCard.module.css';

function formatPrice(price) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);
}

const CATEGORIA_EMOJIS = {
  'cafe-alimentos': '☕',
  bebidas: '🥤',
  suplementos: '💪',
  snacks: '🌾',
  anchetas: '🎁',
  condimentos: '🫙',
};

export default function ProductCard({ producto }) {
  const { addItem } = useCart();
  const {
    nombre,
    descripcion,
    precio,
    precio_anterior,
    imagen_url,
    categoria,
    badge,
    agotado,
  } = producto;

  const emoji = CATEGORIA_EMOJIS[categoria] || '🌿';
  const hayOferta = precio_anterior && precio_anterior > precio;


  const handleAdd = (e) => {
    e.stopPropagation();
    if (!agotado) {
      addItem(producto, 1);
    }
  };

  return (
    <article className={styles.card}>
      {/* Imagen */}
      <div className={styles.imageWrapper}>
        {imagen_url ? (
          <Image
            src={imagen_url}
            alt={nombre}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={styles.image}
          />
        ) : (
          <div className={styles.imagePlaceholder} aria-hidden="true">{emoji}</div>
        )}

        {/* Badges */}
        <div className={styles.badges}>
          {badge && (
            <span className={`badge badge-${badge.toLowerCase()}`}>{badge}</span>
          )}
          {hayOferta && !badge && (
            <span className="badge badge-oferta">Oferta</span>
          )}
        </div>

        {agotado && (
          <div className={styles.badges} style={{ top: 'auto', bottom: 10 }}>
            <span className="badge badge-agotado">Agotado</span>
          </div>
        )}
      </div>

      {/* Cuerpo */}
      <div className={styles.body}>
        {categoria && (
          <span className={styles.category}>{categoria.replace('-', ' & ')}</span>
        )}
        <h3 className={styles.name}>{nombre}</h3>
        {descripcion && (
          <p className={styles.desc}>{descripcion}</p>
        )}
        <div className={styles.priceRow}>
          <span className={`${styles.price} ${hayOferta ? styles.priceOferta : ''}`}>
            {formatPrice(precio)}
          </span>
          {hayOferta && (
            <span className={styles.precioAnterior}>{formatPrice(precio_anterior)}</span>
          )}
        </div>
      </div>

      {/* Botón */}
      <div className={styles.cardFooter}>
        <button
          className={styles.addBtn}
          onClick={handleAdd}
          disabled={agotado}
          aria-label={agotado ? `${nombre} — Agotado` : `Agregar ${nombre} al carrito`}
        >
          {agotado ? 'Agotado' : (
            <>
              <span aria-hidden="true">🌿</span>
              Agregar al carrito
            </>
          )}
        </button>
      </div>
    </article>
  );
}
