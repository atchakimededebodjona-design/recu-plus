'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FileText, LayoutDashboard, Users, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header
      style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <nav
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <Link href="/" style={{ fontWeight: 800, fontSize: 18, color: 'var(--primary)' }}>
          Reçu<span style={{ color: 'var(--text)' }}>+</span>
        </Link>

        {user && (
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Link href="/dashboard" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
              <LayoutDashboard size={16} /> Tableau de bord
            </Link>
            <Link href="/invoices" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
              <FileText size={16} /> Factures
            </Link>
            <Link href="/clients" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
              <Users size={16} /> Clients
            </Link>
          </div>
        )}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center' }}>
          {user ? (
            <>
              <span className="muted" style={{ fontSize: 14 }}>
                {user.company_name || user.full_name || user.email}
              </span>
              <button className="btn btn-outline" onClick={handleLogout}>
                <LogOut size={16} /> Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline">Connexion</Link>
              <Link href="/register" className="btn">Créer un compte</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
