'use client'
import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

import ChatwootLoader from "./ChatwootLoader";
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={jakarta.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'GymOS',
              applicationCategory: 'BusinessApplication',
              description: 'Plataforma completa de gestão inteligente para academias, estúdios fitness e boxes de CrossFit.',
              offers: {
                '@type': 'Offer',
                priceCurrency: 'BRL',
              },
              operatingSystem: 'Web',
            }),
          }}
        />
      </head>
      <body className={`${jakarta.variable} font-sans antialiased`}>{children}        <ChatwootLoader />
      </body>
    </html>
  );
}
