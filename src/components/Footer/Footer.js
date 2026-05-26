import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Marca */}
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>⚖️🌿 Natural y Jurídico</div>
            <div className={styles.footerTagline}>Café · Tienda Naturista · Asesoría Legal</div>
            <p className={styles.footerDesc}>
              El punto de encuentro donde la comunidad encuentra bienestar integral: 
              productos naturales seleccionados, café de especialidad y orientación 
              jurídica accesible. Todo bajo un mismo techo.
            </p>
            <div className={styles.footerContact}>
              <div className={styles.footerContactItem}>
                <span>📍</span>
                <span>Cra 47 No. 22-69, Barrio Quinta Paredes, Bogotá</span>
              </div>
              <div className={styles.footerContactItem}>
                <span>📱</span>
                <span>310 850 0575</span>
              </div>
              <div className={styles.footerContactItem}>
                <span>🕐</span>
                <span>Lunes a Domingo · 8:00 am – 7:00 pm</span>
              </div>
            </div>
          </div>

          {/* Tienda */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerSectionTitle}>Tienda</h3>
            <ul className={styles.footerLinks}>
              <li><Link href="/catalogo" className={styles.footerLink}>Todos los productos</Link></li>
              <li><Link href="/catalogo?cat=suplementos" className={styles.footerLink}>Suplementos</Link></li>
              <li><Link href="/catalogo?cat=bebidas" className={styles.footerLink}>Bebidas naturales</Link></li>
              <li><Link href="/catalogo?cat=snacks" className={styles.footerLink}>Snacks & Alimentos</Link></li>
              <li><Link href="/catalogo?cat=anchetas" className={styles.footerLink}>Anchetas 🎁</Link></li>
              <li><Link href="/catalogo?cat=condimentos" className={styles.footerLink}>Condimentos</Link></li>
            </ul>
          </div>

          {/* Empresa */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerSectionTitle}>Empresa</h3>
            <ul className={styles.footerLinks}>
              <li><Link href="/nosotros" className={styles.footerLink}>Nosotros</Link></li>
              <li><Link href="/contacto" className={styles.footerLink}>Contacto</Link></li>
              <li>
                <a
                  href="https://wa.me/573108500575"
                  className={styles.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp directo
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/naturalyjuridico"
                  className={styles.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @naturalyjuridico
                </a>
              </li>
            </ul>
          </div>

          {/* Horario */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerSectionTitle}>Horario</h3>
            <div className={styles.footerHours}>
              <div className={styles.footerHoursItem}>
                <strong>Lun – Dom</strong>
              </div>
              <div className={styles.footerHoursItem}>8:00 am – 7:00 pm</div>
              <div className={styles.footerHoursItem} style={{ marginTop: 12 }}>
                <strong>🚚 Domicilios</strong>
              </div>
              <div className={styles.footerHoursItem}>Toda Bogotá</div>
              <div className={styles.footerHoursItem}>Pide por WhatsApp</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.footerBottom}>
          <p className={styles.footerCopy}>
            © {year} Natural y Jurídico · Todos los derechos reservados
          </p>
          <a
            href="https://www.instagram.com/naturalyjuridico"
            className={styles.footerInsta}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @naturalyjuridico
          </a>
        </div>
      </div>
    </footer>
  );
}
