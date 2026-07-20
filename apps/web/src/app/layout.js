import './globals.css';
import { AuthProvider } from '../contexts/AuthContext';
import { Navbar } from '../components/layout/Navbar';

export const metadata = {
  title: 'Reçu+ — Facturation & reçus',
  description: 'Créez des factures, suivez les paiements et éditez des reçus. Écosystème SHALOM.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
