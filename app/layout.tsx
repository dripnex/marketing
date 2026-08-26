import './globals.css';
import '@fontsource-variable/source-serif-4/wght.css';
import '@fontsource-variable/source-sans-3/wght.css';
import '@fontsource-variable/jetbrains-mono';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';

const productTitle = 'Dripnex — The hackable AI note taker.';
const productDescription =
  "Messy input in. A note you'd send, not a dump of the model. SQLite on this machine. Packs are git repos you own.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: productTitle,
    template: '%s | Dripnex',
  },
  description: productDescription,
  applicationName: 'Dripnex',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Dripnex',
    title: productTitle,
    description: productDescription,
    images: [{ url: '/icon.png', width: 512, height: 512, alt: 'Dripnex' }],
  },
  twitter: {
    card: 'summary',
    title: productTitle,
    description: productDescription,
    images: ['/icon.png'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className="bg-background text-text-primary antialiased">{children}</body>
    </html>
  );
}
