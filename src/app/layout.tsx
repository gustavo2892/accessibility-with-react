import './globals.css';
import type { ReactNode } from 'react';
import { Roboto } from 'next/font/google';

const roboto = Roboto({ weight: ['400', '700'], subsets: ['latin'], display: 'swap' });

export const metadata = { title: 'My Next App', description: 'Template app' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={roboto.className}>
      <body>{children}</body>
    </html>
  );
}
