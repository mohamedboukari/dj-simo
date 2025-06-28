import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'DJ Simo - Événementiel | Animation DJ Vosges, Belfort, Doubs, Alsace',
  description:
    'DJ Simo Événementiel - Animation professionnelle pour vos mariages, soirées et événements dans les Vosges (88), Territoire de Belfort (90), Doubs (25) et Alsace (68). EI ZAGHDOUDI SABRI',
  keywords:
    'DJ, animation, mariage, soirée, événement, Vosges, Belfort, Doubs, Alsace, DJ Simo',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='fr'>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
