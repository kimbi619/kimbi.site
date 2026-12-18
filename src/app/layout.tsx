import type { Metadata } from 'next';
import { DM_Mono, DM_Sans, JetBrains_Mono, Manrope } from 'next/font/google';
import { site } from '@/content';
import './globals.css';
import './terminal.css';
import './work.css';
import './systems.css';

// Headings — same font as the Clippy website.
const display = Manrope({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' });
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' });
// The terminal window.
const term = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-term' });

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${term.variable}`}>
      <body>{children}</body>
    </html>
  );
}
