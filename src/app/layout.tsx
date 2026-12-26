import type { Metadata, Viewport } from 'next';
import { DM_Mono, DM_Sans, JetBrains_Mono, Manrope } from 'next/font/google';
import { site } from '@/content';
import './globals.css';
import './terminal.css';
import './work.css';
import './systems.css';

// Headings: same font as the Clippy website.
const display = Manrope({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' });
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });
// The terminal window.
const term = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-term' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    firstName: 'Kimbi',
    lastName: 'Darlington',
    username: site.githubHandle,
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // Stop phones from turning text into links on their own; links are set explicitly.
  formatDetection: { email: false, telephone: false, address: false },
  // Optional: paste the code from Google Search Console / Bing Webmaster Tools into these env vars in Vercel.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: '#090b0e',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${term.variable}`}>
      <body>{children}</body>
    </html>
  );
}
