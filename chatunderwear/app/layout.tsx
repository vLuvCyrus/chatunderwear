import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'ChatUnderwear — Your AI, Your Rules',
  description: 'A neon-dark AI chat playground.',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'ChatUnderwear' },
  manifest: '/manifest.json'
};
export const viewport: Viewport = { themeColor: '#090711', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
