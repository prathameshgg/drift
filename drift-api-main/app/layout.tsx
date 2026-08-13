import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { PageTransition } from '@/components/site/page-transition';
import { Toaster } from '@/components/ui/toaster';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});
const display = Sora({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'DRIFT — Contract-aware API regression analysis',
    template: '%s · DRIFT',
  },
  description:
    'DRIFT is a premium developer platform for contract-aware API regression analysis. Catch breaking changes before they ship, with cinematic visual diffs and zero false positives.',
  keywords: [
    'API regression testing',
    'contract testing',
    'schema drift',
    'API diffing',
    'developer tools',
  ],
  openGraph: {
    title: 'DRIFT — Contract-aware API regression analysis',
    description:
      'Catch breaking changes before they ship, with cinematic visual diffs and zero false positives.',
    type: 'website',
    siteName: 'DRIFT',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DRIFT — Contract-aware API regression analysis',
    description:
      'Catch breaking changes before they ship, with cinematic visual diffs and zero false positives.',
  },
  themeColor: '#0a0f14',
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${sans.variable} ${mono.variable} ${display.variable} font-sans`}
      >
        <div className="relative min-h-screen flex flex-col">
          <Navbar />
          <PageTransition>
            <main className="flex-1">{children}</main>
          </PageTransition>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
