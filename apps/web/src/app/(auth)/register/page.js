'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../contexts/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ full_name: '', company_name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(form);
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
        {error && <p style={{ color: 'var(--danger)', fontSize: 14 }}>{error}</p>}
        <button className="btn" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
          {loading ? 'Création…' : 'Créer mon compte'}
        </button>
      </form>
      <p className="muted" style={{ marginTop: 16, fontSize: 14, textAlign: 'center' }}>
        Déjà inscrit ? <Link href="/login" style={{ color: 'var(--primary)' }}>Se connecter</Link>
      </p>
    </div>
  );
}
