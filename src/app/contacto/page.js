import styles from './page.module.css';

export const metadata = {
  title: 'Contacto | Natural y Jurídico',
  description: 'Visítanos en Barrio Quinta Paredes, Bogotá. Horario: Lun–Dom 8am–7pm.',
};

export default function ContactoPage() {
  const numero = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573108500575';
  const whatsappUrl = `https://wa.me/${numero}?text=${encodeURIComponent('¡Hola! Me gustaría saber más sobre sus productos/servicios.')}`;

  return (
    <main className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Estamos aquí para ti</h1>
        <p className={styles.subtitle}>
          Ya sea que busques un consejo naturista, una asesoría legal, o simplemente 
          quieras preguntar por un pedido.
        </p>

        <div className={styles.grid}>
          {/* Información */}
          <div className={styles.infoCards}>
            <div className={styles.card}>
              <div className={styles.cardIcon} aria-hidden="true">📍</div>
              <div className={styles.cardContent}>
                <h3>Visítanos</h3>
                <p>Cra 47 No. 22-69</p>
                <p>Barrio Quinta Paredes, Bogotá</p>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon} aria-hidden="true">🕐</div>
              <div className={styles.cardContent}>
                <h3>Horarios de atención</h3>
                <p>Lunes a Domingo</p>
                <p>8:00 am — 7:00 pm</p>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardIcon} aria-hidden="true">📱</div>
              <div className={styles.cardContent}>
                <h3>WhatsApp Directo</h3>
                <p>
                  Respondemos rápidamente para tomar tus pedidos y resolver tus dudas.
                </p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ marginTop: '12px', display: 'inline-flex' }}>
                  Escríbenos ahora
                </a>
              </div>
            </div>
          </div>

          {/* Mapa Decorativo */}
          <div className={styles.mapSection}>
            <div className={styles.mapWrapper}>
              <span aria-hidden="true">🗺️</span>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', marginBottom: '8px' }}>
                Quinta Paredes, Bogotá
              </h3>
              <p>Un espacio cálido y central para tu bienestar.</p>
            </div>
            <div className={styles.mapFooter}>
              Hacemos envíos a toda la ciudad 🚚
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
