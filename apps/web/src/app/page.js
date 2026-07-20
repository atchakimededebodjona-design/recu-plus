import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="grid" style={{ gap: 32 }}>
      <section style={{ textAlign: 'center', padding: '32px 0' }}>
        <span className="badge">Écosystème SHALOM</span>
        <h1 style={{ fontSize: 40, marginTop: 16 }}>
          Reçu<span style={{ color: 'var(--primary)' }}>+</span>
        </h1>
        <p className="muted" style={{ fontSize: 18, maxWidth: 620, margin: '0 auto' }}>
          Créez des factures professionnelles, suivez les paiements et éditez des reçus —
          en francs CFA comme dans n'importe quelle devise.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
          <Link href="/register" className="btn">Créer un compte</Link>
          <Link href="/login" className="btn btn-outline">Se connecter</Link>
        </div>
      </section>

      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        <div className="card">
          <h3>🧾 Factures</h3>
          <p className="muted">
            Lignes détaillées, taxes et totaux calculés automatiquement côté serveur. Numérotation
            unique par émetteur.
          </p>
        </div>
        <div className="card">
          <h3>💳 Reçus & paiements</h3>
          <p className="muted">
            Enregistrez chaque encaissement (espèces, mobile money, virement…) ; le statut de la
            facture se met à jour tout seul.
          </p>
        </div>
        <div className="card">
          <h3>👥 Clients</h3>
          <p className="muted">
            Un répertoire de clients réutilisable, cloisonné à votre compte, prêt pour la facturation.
          </p>
        </div>
      </section>
    </div>
  );
}
