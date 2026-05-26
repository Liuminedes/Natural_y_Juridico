import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import WhatsAppButton from '@/components/WhatsAppButton/WhatsAppButton';
import CartDrawer from '@/components/Cart/CartDrawer';

export const metadata = {
  title: 'Natural y Jurídico — Tienda Naturista, Café & Asesoría Legal · Quinta Paredes, Bogotá',
  description:
    'Tienda naturista en Bogotá: suplementos, kéfir, granolas, café de especialidad y asesoría legal. Domicilios a toda la ciudad. Lun–Dom 8am–7pm. Quinta Paredes.',
  keywords: [
    'tienda naturista Bogotá',
    'suplementos naturales',
    'kéfir de agua Bogotá',
    'brunch saludable Bogotá',
    'Quinta Paredes',
    'Natural y Jurídico',
  ],
  openGraph: {
    title: 'Natural y Jurídico',
    description: 'Tienda naturista, café de especialidad y asesoría legal en Bogotá.',
    locale: 'es_CO',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
