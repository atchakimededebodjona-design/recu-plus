'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { invoicesService } from '../../../services/invoices.service';
import { formatMoney, formatDate, STATUS_LABELS } from '../../../utils/format';

export default function DashboardPage() {
  const [overview, setOverview] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [ov, list] = await Promise.all([
          invoicesService.overview(),
          invoicesService.list({ limit: 5 }),
        ]);
        setOverview(ov.data.overview);
        setInvoices(list.data.invoices);
      } catch (err) {
        setError(err.response?.data?.error || "Impossible de charger le tableau de bord. L'API est-elle démarrée ?");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p className="muted">Chargement…</p>;

  return (
    <div className="grid" style={{ gap: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1>Tableau de bord</h1>
        <Link href="/invoices" className="btn">Nouvelle facture</Link>
      </div>

      {error && <div className="card" style={{ color: 'var(--danger)' }}>{error}</div>}

      {overview && (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <StatCard label="Factures" value={overview.invoices_count} />
          <StatCard label="Total facturé" value={formatMoney(overview.total_invoiced)} />
          <StatCard label="Encaissé" value={formatMoney(overview.total_paid)} />
          <StatCard label="Restant dû" value={formatMoney(overview.total_outstanding)} highlight />
        </div>
      )}

      <div className="card">
        <h3>Dernières factures</h3>
        {invoices.length === 0 ? (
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
                  <th style={{ textAlign: 'right' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td>{inv.invoice_number}</td>
                    <td>{inv.client_name || '—'}</td>
                    <td>{formatDate(inv.issue_date)}</td>
                    <td><span className="badge">{STATUS_LABELS[inv.status] || inv.status}</span></td>
                    <td style={{ textAlign: 'right' }}>{formatMoney(inv.total, inv.currency)}</td>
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

function StatCard({ label, value, highlight }) {
  return (
    <div className="card" style={highlight ? { borderColor: 'var(--primary)' } : undefined}>
      <div className="muted" style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 800, marginTop: 6 }}>{value}</div>
    </div>
  );
}
