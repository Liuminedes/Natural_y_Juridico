'use client';

import { useState } from 'react';
import styles from './CheckoutModal.module.css';

const MEDIOS_PAGO = [
  'Transferencia Bancaria',
  'Nequi',
  'Daviplata',
  'PSE',
  'Efectivo contra entrega',
];

function formatPrice(price) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);
}

function buildWhatsAppMessage(form, items, total) {
  const lineas = items.map(
    (i) => `  • ${i.nombre} x${i.cantidad} — ${formatPrice(i.precio * i.cantidad)}`
  );

  const mensaje = `🌿 *NUEVO PEDIDO — Natural y Jurídico*

👤 *Nombre:* ${form.nombre}
📱 *Teléfono:* ${form.telefono}
📍 *Dirección:* ${form.direccion}
💳 *Medio de pago:* ${form.medioPago}

*PRODUCTOS SOLICITADOS:*
${lineas.join('\n')}

💰 *TOTAL ESTIMADO: ${formatPrice(total)}*

${form.notas ? `📝 *Notas adicionales:* ${form.notas}\n` : ''}
¡Gracias por elegir Natural y Jurídico! 🌿`;

  return encodeURIComponent(mensaje);
}

export default function CheckoutModal({ items, total, onClose, onSuccess }) {
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    direccion: '',
    medioPago: '',
    notas: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.nombre.trim()) errs.nombre = 'El nombre es requerido';
    if (!form.telefono.trim()) errs.telefono = 'El teléfono es requerido';
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.telefono.trim())) errs.telefono = 'Teléfono no válido';
    if (!form.direccion.trim()) errs.direccion = 'La dirección es requerida';
    if (!form.medioPago) errs.medioPago = 'Selecciona un medio de pago';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const numero = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573108500575';
    const msg = buildWhatsAppMessage(form, items, total);
    window.open(`https://wa.me/${numero}?text=${msg}`, '_blank', 'noopener,noreferrer');
    onSuccess();
  };

  return (
    <>
      <div className={styles.overlay} onClick={onClose} aria-hidden="true" />
      <div
        className={styles.modal}
        role="dialog"
        aria-labelledby="checkout-title"
        aria-modal="true"
      >
        <div className={styles.modalHeader}>
          <div>
            <h2 className={styles.modalTitle} id="checkout-title">Finalizar pedido</h2>
            <p className={styles.modalSubtitle}>
              Completa tus datos y te enviaremos directo al WhatsApp 🌿
            </p>
          </div>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Cerrar formulario"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className={styles.modalBody}>
          {/* Resumen */}
          <div className={styles.summary}>
            <h3 className={styles.summaryTitle}>Resumen del pedido</h3>
            <ul className={styles.summaryList}>
              {items.map((item) => (
                <li key={item.id} className={styles.summaryItem}>
                  <span>{item.nombre} × {item.cantidad}</span>
                  <span>{formatPrice(item.precio * item.cantidad)}</span>
                </li>
              ))}
            </ul>
            <div className={styles.summaryTotal}>
              <span>Total estimado</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="checkout-nombre">
                Nombre completo *
              </label>
              <input
                id="checkout-nombre"
                name="nombre"
                type="text"
                className={`form-input ${errors.nombre ? styles.inputError : ''}`}
                placeholder="Ej: María García López"
                value={form.nombre}
                onChange={handleChange}
                autoComplete="name"
              />
              {errors.nombre && <span className={styles.errorMsg}>{errors.nombre}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="checkout-telefono">
                Teléfono de contacto *
              </label>
              <input
                id="checkout-telefono"
                name="telefono"
                type="tel"
                className={`form-input ${errors.telefono ? styles.inputError : ''}`}
                placeholder="Ej: 310 123 4567"
                value={form.telefono}
                onChange={handleChange}
                autoComplete="tel"
              />
              {errors.telefono && <span className={styles.errorMsg}>{errors.telefono}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="checkout-direccion">
                Dirección de entrega *
              </label>
              <input
                id="checkout-direccion"
                name="direccion"
                type="text"
                className={`form-input ${errors.direccion ? styles.inputError : ''}`}
                placeholder="Ej: Cra 47 No. 22-69, Quinta Paredes"
                value={form.direccion}
                onChange={handleChange}
                autoComplete="street-address"
              />
              {errors.direccion && <span className={styles.errorMsg}>{errors.direccion}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="checkout-medioPago">
                Medio de pago *
              </label>
              <select
                id="checkout-medioPago"
                name="medioPago"
                className={`form-select ${errors.medioPago ? styles.inputError : ''}`}
                value={form.medioPago}
                onChange={handleChange}
              >
                <option value="">Selecciona un medio de pago</option>
                {MEDIOS_PAGO.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              {errors.medioPago && <span className={styles.errorMsg}>{errors.medioPago}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="checkout-notas">
                Notas adicionales (opcional)
              </label>
              <textarea
                id="checkout-notas"
                name="notas"
                className="form-textarea"
                placeholder="Instrucciones especiales, horario de entrega, etc."
                value={form.notas}
                onChange={handleChange}
                rows={3}
              />
            </div>

            <button id="send-order-whatsapp-btn" type="submit" className={styles.submitBtn}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Enviar pedido por WhatsApp
            </button>

            <p className={styles.disclaimer}>
              Al hacer clic, se abrirá WhatsApp con tu pedido listo para enviar. 
              Un asesor lo confirmará y coordinará la entrega contigo. 🌿
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
