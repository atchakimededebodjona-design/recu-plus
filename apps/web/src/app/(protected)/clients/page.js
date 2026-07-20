'use client';

import { useEffect, useState } from 'react';
import { clientsService } from '../../../services/clients.service';

export default function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await clientsService.list({ limit: 100 });
      setClients(res.data.clients);
    } catch (err) {
      setError(err.response?.data?.error || "Impossible de charger les clients. L'API est-elle démarrée ?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await clientsService.create(form);
      setForm({ name: '', email: '', phone: '', address: '' });
      await load();
    } catch (err) {
      setError(err.response?.data?.details?.[0]?.message || err.response?.data?.error || 'Création impossible.');
    } finally {
      setSaving(false);
    }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="grid" style={{ gap: 24, gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)' }}>
      <div className="card">
        <h2>Clients</h2>
        {loading ? (
          <p className="muted">Chargement…</p>
        ) : clients.length === 0 ? (
          <p className="muted">Aucun client. Ajoutez-en un via le formulaire.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Nom</th><th>Email</th><th>Téléphone</th></tr>
              </thead>
              <tbody>
                {clients.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.email || '—'}</td>
                    <td>{c.phone || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="card" style={{ alignSelf: 'start' }}>
        <h3>Nouveau client</h3>
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="name">Nom *</label>
            <input id="name" className="input" value={form.name} onChange={set('name')} required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" className="input" value={form.email} onChange={set('email')} />
          </div>
          <div className="field">
            <label htmlFor="phone">Téléphone</label>
            <input id="phone" className="input" value={form.phone} onChange={set('phone')} />
          </div>
          <div className="field">
            <label htmlFor="address">Adresse</label>
            <input id="address" className="input" value={form.address} onChange={set('address')} />
          </div>
          {error && <p style={{ color: 'var(--danger)', fontSize: 14 }}>{error}</p>}
          <button className="btn" type="submit" disabled={saving} style={{ width: '100%', justifyContent: 'center' }}>
            {saving ? 'Enregistrement…' : 'Ajouter le client'}
          </button>
        </form>
      </div>
    </div>
  );
}
