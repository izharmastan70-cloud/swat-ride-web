import type { Metadata } from 'next';
import React from 'react';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { HomeServiceCardsAndPageNav } from '@/components/layout/HomeServiceCardsAndPageNav';
import { Footer } from '@/components/layout/Footer';
import { SchemaOrg, GLOBAL_ORGANIZATION_SCHEMA, SOFTWARE_APP_SCHEMA } from '@/components/common/SchemaOrg';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'SWAT RIDE — Local Mobility & Services in Swat, KPK',
    template: '%s | SWAT RIDE',
  },
  description:
    'Explore SWAT RIDE services in Swat, Khyber Pakhtunkhwa: local rides, City-to-City travel, food delivery, cargo, student transport, hotels, and tours. Availability is shown by service and booking status.',
  keywords: [
    'SWAT RIDE',
    'Swat local rides',
    'Mingora transport',
    'Swat City-to-City rides',
    'Swat food delivery',
    'Swat cargo',
    'Student transport Swat',
    'Hotels in Swat',
    'Khyber Pakhtunkhwa tourism',
  ],
  authors: [{ name: 'SWAT RIDE' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://swatrideweb.vercel.app'),
  openGraph: {
    title: 'SWAT RIDE — Local Mobility & Services in Swat, KPK',
    description:
      'Explore ride, delivery, student transport, hotel, and tourism services in Swat. Check current availability and booking details in the app.',
    url: 'https://swatrideweb.vercel.app',
    siteName: 'SWAT RIDE',
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SWAT RIDE — Local Mobility & Services in Swat',
    description: 'Explore SWAT RIDE services across Swat, Khyber Pakhtunkhwa.',
  },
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} bg-mountain-950 text-white antialiased`}>
      <body className="min-h-screen flex flex-col bg-mountain-950 text-white selection:bg-swat-500 selection:text-white">
        <SchemaOrg type="Organization" data={GLOBAL_ORGANIZATION_SCHEMA} />
        <SchemaOrg type="SoftwareApplication" data={SOFTWARE_APP_SCHEMA} />
        <Header />
        <HomeServiceCardsAndPageNav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
