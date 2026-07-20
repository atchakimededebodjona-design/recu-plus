'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { invoicesService } from '../../../services/invoices.service';
import { clientsService } from '../../../services/clients.service';
import { formatMoney, formatDate, STATUS_LABELS } from '../../../utils/format';

const emptyItem = () => ({ description: '', quantity: 1, unit_price: 0 });

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState([]);
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ invoice_number: '', client_id: '', tax_rate: 0, items: [emptyItem()] });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const [list, cl] = await Promise.all([
        invoicesService.list({ limit: 50 }),
        clientsService.list({ limit: 100 }),
      ]);
      setInvoices(list.data.invoices);
      setClients(cl.data.clients);
    } catch (err) {
      setError(err.response?.data?.error || "Impossible de charger les factures. L'API est-elle démarrée ?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const totals = useMemo(() => {
    const subtotal = form.items.reduce((s, it) => s + Number(it.quantity || 0) * Number(it.unit_price || 0), 0);
    const tax = (subtotal * Number(form.tax_rate || 0)) / 100;
    return { subtotal, tax, total: subtotal + tax };
  }, [form.items, form.tax_rate]);

  const setItem = (idx, key, value) => {
    const items = form.items.map((it, i) => (i === idx ? { ...it, [key]: value } : it));
    setForm({ ...form, items });
  };
  const addItem = () => setForm({ ...form, items: [...form.items, emptyItem()] });
  const removeItem = (idx) => setForm({ ...form, items: form.items.filter((_, i) => i !== idx) });

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const payload = {
        invoice_number: form.invoice_number,
        tax_rate: Number(form.tax_rate || 0),
        items: form.items.map((it) => ({
          description: it.description,
          quantity: Number(it.quantity),
          unit_price: Number(it.unit_price),
        })),
      };
      if (form.client_id) payload.client_id = form.client_id;
      await invoicesService.create(payload);
      setForm({ invoice_number: '', client_id: '', tax_rate: 0, items: [emptyItem()] });
      await load();
    } catch (err) {
      setError(err.response?.data?.details?.[0]?.message || err.response?.data?.error || 'Création impossible.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid" style={{ gap: 24 }}>
      <h1>Factures</h1>

      <div className="card">
        <h3>Nouvelle facture</h3>
        <form onSubmit={submit}>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
            <div className="field">
              <label htmlFor="invoice_number">Numéro *</label>
              <input
                id="invoice_number"
                className="input"
                placeholder="FA-2026-001"
                value={form.invoice_number}
                onChange={(e) => setForm({ ...form, invoice_number: e.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="client_id">Client</label>
              <select
                id="client_id"
                className="input"
                value={form.client_id}
                onChange={(e) => setForm({ ...form, client_id: e.target.value })}
              >
                <option value="">— Aucun —</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="tax_rate">Taxe (%)</label>
              <input
                id="tax_rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                className="input"
                value={form.tax_rate}
                onChange={(e) => setForm({ ...form, tax_rate: e.target.value })}
              />
            </div>
          </div>

          <div style={{ marginTop: 8 }}>
            <label className="muted" style={{ fontSize: 13, fontWeight: 600 }}>Lignes</label>
            {form.items.map((it, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
                <input
                  className="input"
                  placeholder="Description"
                  style={{ flex: 3 }}
                  value={it.description}
                  onChange={(e) => setItem(idx, 'description', e.target.value)}
                  required
                />
                <input
                  className="input"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Qté"
                  style={{ flex: 1 }}
                  value={it.quantity}
                  onChange={(e) => setItem(idx, 'quantity', e.target.value)}
                  required
                />
                <input
                  className="input"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Prix unit."
                  style={{ flex: 1 }}
                  value={it.unit_price}
                  onChange={(e) => setItem(idx, 'unit_price', e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => removeItem(idx)}
                  disabled={form.items.length === 1}
                  title="Supprimer la ligne"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button type="button" className="btn btn-outline" onClick={addItem} style={{ marginTop: 10 }}>
              <Plus size={16} /> Ajouter une ligne
            </button>
          </div>

          <div style={{ marginTop: 16, textAlign: 'right' }} className="muted">
            <div>Sous-total : {formatMoney(totals.subtotal)}</div>
            <div>Taxe : {formatMoney(totals.tax)}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)' }}>
              Total : {formatMoney(totals.total)}
            </div>
          </div>

          {error && <p style={{ color: 'var(--danger)', fontSize: 14 }}>{error}</p>}
          <button className="btn" type="submit" disabled={saving} style={{ marginTop: 12 }}>
            {saving ? 'Création…' : 'Créer la facture'}
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Mes factures</h3>
        {loading ? (
          <p className="muted">Chargement…</p>
        ) : invoices.length === 0 ? (
          <p className="muted">Aucune facture pour l'instant.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Numéro</th>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th style={{ textAlign: 'right' }}>Payé / Total</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td>{inv.invoice_number}</td>
                    <td>{inv.client_name || '—'}</td>
                    <td>{formatDate(inv.issue_date)}</td>
                    <td><span className="badge">{STATUS_LABELS[inv.status] || inv.status}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      {formatMoney(inv.amount_paid, inv.currency)} / {formatMoney(inv.total, inv.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
