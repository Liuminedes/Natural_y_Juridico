'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import CheckoutModal from './CheckoutModal';
import styles from './CartDrawer.module.css';

function formatPrice(price) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);
}

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateCantidad, clearCart, total, totalItems } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className={styles.overlay} onClick={() => setIsOpen(false)} aria-hidden="true" />

      {/* Panel lateral */}
      <aside className={styles.drawer} role="dialog" aria-label="Carrito de compras" aria-modal="true">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h2 className={styles.headerTitle}>🛒 Tu Carrito</h2>
            <p className={styles.headerCount}>{totalItems} {totalItems === 1 ? 'producto' : 'productos'}</p>
          </div>
          <button
            id="cart-close-btn"
            className={styles.closeBtn}
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar carrito"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Contenido */}
        {items.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🌿</div>
            <p className={styles.emptyText}>Tu carrito está vacío</p>
            <p className={styles.emptySubtext}>
              ¡Pero tu bienestar no tiene por qué estarlo! Explora nuestros productos naturales.
            </p>
            <button className="btn btn-primary" onClick={() => setIsOpen(false)}>
              Ver productos
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className={styles.items}>
              {items.map((item) => (
                <div key={item.id} className={styles.item}>
                  {item.imagenUrl ? (
                    <Image
                      src={item.imagenUrl}
                      alt={item.nombre}
                      width={72}
                      height={72}
                      className={styles.itemImg}
                    />
                  ) : (
                    <div className={styles.itemImgPlaceholder}>🌿</div>
                  )}
                  <div className={styles.itemBody}>
                    <p className={styles.itemName}>{item.nombre}</p>
                    <p className={styles.itemPrice}>{formatPrice(item.precio)}</p>
                    <div className={styles.itemActions}>
                      <div className={styles.qtyControl}>
                        <button
                          className={styles.qtyBtn}
                          onClick={() => updateCantidad(item.id, item.cantidad - 1)}
                          aria-label="Reducir cantidad"
                        >−</button>
                        <span className={styles.qtyNum}>{item.cantidad}</span>
                        <button
                          className={styles.qtyBtn}
                          onClick={() => updateCantidad(item.id, item.cantidad + 1)}
                          aria-label="Aumentar cantidad"
                        >+</button>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.id)}
                        aria-label={`Eliminar ${item.nombre}`}
                      >🗑</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer con total y checkout */}
            <div className={styles.footer}>
              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Total estimado</span>
                <span className={styles.totalAmount}>{formatPrice(total)}</span>
              </div>
              <button
                id="checkout-whatsapp-btn"
                className={styles.checkoutBtn}
                onClick={() => { setIsOpen(false); setShowCheckout(true); }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Pedir por WhatsApp
              </button>
              <button className={styles.clearBtn} onClick={clearCart}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </aside>

      {/* Modal de checkout */}
      {showCheckout && (
        <CheckoutModal
          items={items}
          total={total}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => { setShowCheckout(false); clearCart(); }}
        />
      )}
    </>
  );
}
