import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Nosotros | Natural y Jurídico',
  description: 'Conoce la historia detrás de Natural y Jurídico: un espacio donde el bienestar natural se encuentra con la asesoría legal.',
};

export default function NosotrosPage() {
  return (
    <main>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>Nuestra Esencia</h1>
          <p className={styles.subtitle}>
            Más que una tienda, somos un concepto que une dos mundos aparentemente 
            distintos bajo un mismo propósito: tu bienestar integral.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.textSection}>
              <h2>¿Cómo nace Natural y Jurídico?</h2>
              <p>
                Nacimos en el corazón del Barrio Quinta Paredes en Bogotá, con la visión 
                de crear un espacio donde las personas no solo encontraran productos de 
                alta calidad para cuidar su cuerpo, sino también orientación y claridad 
                para cuidar su tranquilidad.
              </p>
              <p>
                Creemos que el verdadero bienestar es holístico. De nada sirve nutrir 
                el cuerpo con los mejores alimentos si la mente está abrumada por 
                incertidumbres legales o administrativas. Por eso, decidimos fusionar 
                nuestra pasión por lo natural con nuestra experiencia profesional en el derecho.
              </p>
              <p>
                Cada producto en nuestra tienda ha sido seleccionado con el mismo rigor 
                con el que analizamos un caso jurídico: buscando siempre la verdad, 
                la transparencia y el mejor beneficio para ti.
              </p>
            </div>
            <div className={styles.imageSection}>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '80px', opacity: 0.5 }}>
                ⚖️🌿
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.pilares}>
        <div className="container">
          <h2 className="section-title">Nuestros Pilares</h2>
          <div className="divider" />
          <div className={styles.pilaresGrid}>
            <div className={styles.pilarCard}>
              <div className={styles.pilarIcon} aria-hidden="true">🌱</div>
              <h3 className={styles.pilarTitle}>Selección Consciente</h3>
              <p className={styles.pilarDesc}>
                No ofrecemos nada que no consumiríamos nosotros mismos. Evaluamos ingredientes, 
                origen y procesos de cada producto naturista.
              </p>
            </div>
            <div className={styles.pilarCard}>
              <div className={styles.pilarIcon} aria-hidden="true">⚖️</div>
              <h3 className={styles.pilarTitle}>Transparencia Radical</h3>
              <p className={styles.pilarDesc}>
                Tanto en una asesoría legal como en la etiqueta de un suplemento, te decimos 
                exactamente qué estás obteniendo, sin letras pequeñas.
              </p>
            </div>
            <div className={styles.pilarCard}>
              <div className={styles.pilarIcon} aria-hidden="true">🤝</div>
              <h3 className={styles.pilarTitle}>Trato Humano</h3>
              <p className={styles.pilarDesc}>
                Detrás de cada pedido de WhatsApp hay un asesor real. Entendemos que tratamos 
                con personas, no solo con consumidores.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--verde-bosque)', marginBottom: '16px' }}>
            ¿Listo para empezar a cuidarte?
          </h2>
          <p style={{ color: 'var(--gris-medio)', marginBottom: '32px' }}>
            Explora nuestro catálogo y descubre lo que tenemos para ofrecerte.
          </p>
          <Link href="/catalogo" className="btn btn-primary btn-lg">
            Ver catálogo 🛍️
          </Link>
        </div>
      </section>
    </main>
  );
}
