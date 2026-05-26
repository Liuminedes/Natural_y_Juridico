'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import AdminDashboard from './AdminDashboard';
import styles from './page.module.css';

export default function AdminPage() {
  const [session, setSession] = useState(undefined); // undefined = cargando
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [logging, setLogging] = useState(false);

  useEffect(() => {
    // Obtener sesión inicial
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    // Escuchar cambios de sesión (login / logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // Limpiar suscripción al desmontar (evita memory leaks y conexiones extra)
    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLogging(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) throw authError;
    } catch (err) {
      setError(err.message === 'Invalid login credentials'
        ? 'Credenciales incorrectas. Verifica tu email y contraseña.'
        : err.message);
    } finally {
      setLogging(false);
    }
  };

  const handleLogout = () => supabase.auth.signOut();

  // Cargando sesión inicial
  if (session === undefined) {
    return (
      <div className={styles.loadingScreen} aria-busy="true">
        <div className={styles.spinner} aria-hidden="true" />
        <p>Cargando panel...</p>
      </div>
    );
  }

  // No autenticado — mostrar login
  if (!session) {
    return (
      <div className={styles.loginPage}>
        <div className={styles.loginCard}>
          <div className={styles.loginHeader}>
            <span className={styles.loginLogo} aria-hidden="true">⚖️🌿</span>
            <h1 className={styles.loginTitle}>Panel de Administración</h1>
            <p className={styles.loginSubtitle}>Natural y Jurídico</p>
          </div>

          <form onSubmit={handleLogin} className={styles.loginForm} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-email">Correo electrónico</label>
              <input
                id="admin-email"
                type="email"
                className="form-input"
                placeholder="admin@naturalyjuridico.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="admin-password">Contraseña</label>
              <input
                id="admin-password"
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className={styles.loginError} role="alert">{error}</div>
            )}

            <button
              id="admin-login-btn"
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px' }}
              disabled={logging}
            >
              {logging ? 'Ingresando...' : 'Ingresar al panel'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Autenticado — mostrar dashboard
  return <AdminDashboard user={session.user} onLogout={handleLogout} />;
}
