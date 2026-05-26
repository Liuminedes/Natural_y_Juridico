import { Suspense } from 'react';
import CatalogoPage from './page';

// useSearchParams() requires Suspense boundary in App Router
export default function CatalogoRoute() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gris-medio)' }}>
        Cargando catálogo...
      </div>
    }>
      <CatalogoPage />
    </Suspense>
  );
}
