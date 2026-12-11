import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/lib/language-context';

export const metadata: Metadata = {
  title: 'Aki — Trail Log & Media Vault | xflasar',
  description: 'Aki is reserved! Pickup Jan 1–3, 2027. Self-hosted 4K media timeline for outdoor treks.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className="dark">
      <body className="min-h-screen bg-background text-text-primary antialiased selection:bg-accent-copper/30">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
