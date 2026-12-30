import localFont from 'next/font/local';
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import './globals.css';

// Self-hosted (Latin subset, variable weight) so builds don't depend on Google Fonts.
const syne = localFont({
  src: './fonts/Syne-Variable-latin.woff2',
  variable: '--font-syne',
  weight: '400 800',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/Inter-Variable-latin.woff2',
  variable: '--font-inter',
  weight: '300 600',
  display: 'swap',
});

const SITE_URL = 'https://ethan-bwibo.vercel.app';
const TITLE = 'Ethan Bwibo | Software Engineer';
const DESCRIPTION =
  'Personal portfolio of Ethan Bwibo - Software Engineer and Strathmore Tennis Captain. Informatics & Computer Science student at Strathmore University, Nairobi, graduating July 2027.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Ethan Bwibo',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_KE',
    images: [
      {
        url: '/media/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ethan Bwibo, Software Engineer in Nairobi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/media/og-image.jpg'],
  },
  keywords: ['Ethan Bwibo','Software Engineer', 'Nairobi', 'Strathmore University'],
  icons: {
    icon: [
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        url: '/media/icons/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        url: '/media/icons/favicon-16x16.png',
      },
    ],
    apple: [
        {
            rel: 'apple-touch-icon',
            url: '/media/icons/apple-touch-icon.png',
        }
    ],
      shortcut: [
        {
            rel: 'shortcut icon',
            url: '/media/icons/favicon.ico',
        }
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="bg-background text-white font-inter antialiased overflow-x-hidden">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
