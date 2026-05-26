import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // En desarrollo sin credenciales solo advertimos, no rompemos el build
  if (process.env.NODE_ENV === 'development') {
    console.warn('[Supabase] Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY en .env.local');
  }
}

// ── Singleton: un solo cliente para toda la app ────────────────
// Esto evita abrir múltiples conexiones (ahorra recursos en plan NANO)
let _supabase = null;

export function getSupabase() {
  if (_supabase) return _supabase;
  _supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '', {
    auth: {
      // Persiste la sesión del admin en localStorage automáticamente
      persistSession: true,
      autoRefreshToken: true,
      // No detectar la sesión en cada tab nueva (ahorra peticiones)
      detectSessionInUrl: false,
    },
    db: {
      // Usar el schema público por defecto
      schema: 'public',
    },
    global: {
      // Header personalizado para identificar peticiones en logs de Supabase
      headers: { 'x-app': 'natural-y-juridico' },
    },
  });
  return _supabase;
}

// Export del cliente por defecto para uso directo
export const supabase = typeof window !== 'undefined'
  ? getSupabase()
  : createClient(supabaseUrl ?? '', supabaseAnonKey ?? '');
