import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'AllMoneyTools — Every Financial Calculator. One Platform.',
    template: '%s | AllMoneyTools',
  },
  description:
    'Free, India-first financial calculators with breakdowns, charts, formulas and plain-language explanations. No login needed.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
