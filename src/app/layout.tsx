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
    'DJ, animation, mariage, soirée, événement, Vosges, Belfort, Doubs, Alsace, DJ Simo, ZAGHDOUDI SABRI, DJ professionnel, animation mariage, animation soirée, DJ événementiel, Territoire de Belfort, animation DJ 88, animation DJ 90, animation DJ 25, animation DJ 68',
  authors: [{ name: 'ZAGHDOUDI SABRI' }],
  creator: 'DJ Simo Événementiel',
  publisher: 'DJ Simo Événementiel',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title:
      'DJ Simo - Animation DJ Professionnelle | Vosges, Belfort, Doubs, Alsace',
    description:
      'Animation DJ professionnelle pour mariages, soirées et événements. DJ Simo vous accompagne dans les Vosges, Territoire de Belfort, Doubs et Alsace pour des moments inoubliables.',
    url: 'https://djsimo.fr',
    siteName: 'DJ Simo Événementiel',
    images: [
      {
        url: '/imgs/img2.png',
        width: 1200,
        height: 630,
        alt: 'DJ Simo - Animation DJ Événementiel Vosges Belfort Doubs Alsace',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'DJ Simo - Animation DJ Professionnelle | Vosges, Belfort, Doubs, Alsace',
    description:
      'Animation DJ professionnelle pour mariages, soirées et événements. DJ Simo vous accompagne dans les Vosges, Territoire de Belfort, Doubs et Alsace.',
    images: ['/imgs/img2.png'],
    creator: '@djsimo',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  verification: {
    google: 'your-google-verification-code', // Remplacez par votre code de vérification Google
  },
  category: 'Entertainment',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://djsimo.fr/#organization',
    name: 'DJ Simo Événementiel',
    alternateName: 'DJ Simo',
    description:
      'Animation DJ professionnelle pour mariages, soirées et événements dans les Vosges, Territoire de Belfort, Doubs et Alsace.',
    url: 'https://djsimo.fr',
    logo: 'https://djsimo.fr/imgs/logo.png',
    image: 'https://djsimo.fr/imgs/img2.png',
    founder: {
      '@type': 'Person',
      name: 'ZAGHDOUDI SABRI',
    },
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Grand Est',
      addressCountry: 'FR',
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Vosges',
        alternateName: '88',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Territoire de Belfort',
        alternateName: '90',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Doubs',
        alternateName: '25',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Alsace',
        alternateName: '68',
      },
    ],
    serviceType: [
      'Animation DJ',
      'Animation mariage',
      'Animation soirée',
      'Animation événementielle',
      'DJ professionnel',
    ],
    priceRange: '$$',
    telephone: '+33-X-XX-XX-XX-XX', // Remplacez par votre numéro
    email: 'contact@djsimo.fr', // Remplacez par votre email
    sameAs: [
      'https://www.facebook.com/djsimo', // Remplacez par vos liens réels
      'https://www.instagram.com/djsimo',
      'https://www.youtube.com/djsimo',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services DJ Simo',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Animation DJ Mariage',
            description: 'Animation DJ professionnelle pour votre mariage',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Animation DJ Soirée',
            description: 'Animation DJ pour soirées privées et événements',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Animation DJ Événementielle',
            description:
              "Animation DJ pour événements d'entreprise et festivités",
          },
        },
      ],
    },
  };

  return (
    <html lang='fr'>
      <head>
        {/* Structured Data */}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        {/* Additional SEO Meta Tags */}
        <meta name='theme-color' content='#ff1f7d' />
        <meta name='msapplication-TileColor' content='#ff1f7d' />
        <meta name='apple-mobile-web-app-capable' content='yes' />
        <meta
          name='apple-mobile-web-app-status-bar-style'
          content='black-translucent'
        />
        <meta name='format-detection' content='telephone=no' />
        <link rel='canonical' href='https://djsimo.fr' />
        {/* Favicon */}
        <link rel='icon' href='/favicon.ico' />
        <link rel='apple-touch-icon' href='/imgs/logo.png' />
      </head>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
