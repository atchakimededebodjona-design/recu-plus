'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import Cookies from 'js-cookie';
import { authService } from '../services/auth.service';

const AuthContext = createContext(null);

// Contexte d'authentification minimal : conserve l'utilisateur courant et expose
// login / register / logout. L'utilisateur est mémorisé en localStorage (le token
// vit dans un cookie, cf. services/api.js).
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = typeof window !== 'undefined' ? window.localStorage.getItem('recu_user') : null;
      if (stored && Cookies.get('token')) setUser(JSON.parse(stored));
    } catch (_e) {
      // ignore un JSON corrompu
    }
    setLoading(false);
  }, []);

  const persist = useCallback((u) => {
    setUser(u);
    if (typeof window !== 'undefined') {
      if (u) window.localStorage.setItem('recu_user', JSON.stringify(u));
      else window.localStorage.removeItem('recu_user');
    }
  }, []);

  const login = useCallback(async (body) => {
    const res = await authService.login(body);
    persist(res.data.user);
    return res;
  }, [persist]);

  const register = useCallback(async (body) => {
    const res = await authService.register(body);
    persist(res.data.user);
    return res;
  }, [persist]);

  const logout = useCallback(() => {
    authService.logout();
    persist(null);
  }, [persist]);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans un <AuthProvider>');
  return ctx;
}
