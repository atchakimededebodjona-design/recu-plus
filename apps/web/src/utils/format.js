// Utilitaires de formatage.

export const formatMoney = (amount, currency = 'XOF') => {
  const n = Number(amount || 0);
  try {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(n);
  } catch (_e) {
    // Devise non reconnue par Intl → repli simple.
    return `${n.toLocaleString('fr-FR')} ${currency}`;
  }
};

export const formatDate = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('fr-FR', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const STATUS_LABELS = {
  draft: 'Brouillon',
  sent: 'Envoyée',
  partially_paid: 'Partiellement payée',
  paid: 'Payée',
  overdue: 'En retard',
  cancelled: 'Annulée',
};
