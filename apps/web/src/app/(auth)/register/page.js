'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../contexts/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ full_name: '', company_name: '', email: '', password: '', confirm_password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // true dès que la confirmation est saisie et diffère du mot de passe.
  const passwordsMismatch = form.confirm_password.length > 0 && form.password !== form.confirm_password;

  const submit = async (e) => {
    e.preventDefault();
    setError(null);

    if (form.password !== form.confirm_password) {
      setError('Les deux mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    try {
      // On n'envoie pas confirm_password à l'API.
      const { confirm_password, ...payload } = form;
      await register(payload);
      router.push('/dashboard');
    } catch (err) {
      const details = err.response?.data?.details?.[0]?.message;
      setError(details || err.response?.data?.error || 'Inscription impossible.');
    } finally {
      setLoading(false);
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="card" style={{ maxWidth: 460, margin: '40px auto' }}>
      <h2>Créer un compte</h2>
      <p className="muted" style={{ marginTop: -4 }}>Commencez à facturer en quelques secondes.</p>
      <form onSubmit={submit} style={{ marginTop: 20 }}>
        <div className="field">
          <label htmlFor="full_name">Nom complet</label>
          <input id="full_name" className="input" value={form.full_name} onChange={set('full_name')} />
        </div>
        <div className="field">
          <label htmlFor="company_name">Entreprise (optionnel)</label>
          <input id="company_name" className="input" value={form.company_name} onChange={set('company_name')} />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" className="input" value={form.email} onChange={set('email')} required />
        </div>
        <div className="field">
          <label htmlFor="password">Mot de passe (min. 8 caractères)</label>
          <input id="password" type="password" className="input" value={form.password} onChange={set('password')} required minLength={8} />
        </div>
        <div className="field">
          <label htmlFor="confirm_password">Confirmer le mot de passe</label>
          <input
            id="confirm_password"
            type="password"
            className="input"
            value={form.confirm_password}
            onChange={set('confirm_password')}
            required
            minLength={8}
            aria-invalid={passwordsMismatch}
            style={passwordsMismatch ? { borderColor: 'var(--danger)' } : undefined}
          />
          {passwordsMismatch && (
            <span style={{ color: 'var(--danger)', fontSize: 13 }}>
              Les deux mots de passe ne correspondent pas.
            </span>
          )}
        </div>
        {error && <p style={{ color: 'var(--danger)', fontSize: 14 }}>{error}</p>}
        <button
          className="btn"
          type="submit"
          disabled={loading || passwordsMismatch}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          {loading ? 'Création…' : 'Créer mon compte'}
        </button>
      </form>
      <p className="muted" style={{ marginTop: 16, fontSize: 14, textAlign: 'center' }}>
        Déjà inscrit ? <Link href="/login" style={{ color: 'var(--primary)' }}>Se connecter</Link>
      </p>
    </div>
  );
}
