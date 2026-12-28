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

export const metadata = {
  title: 'Ethan Bwibo | Software Developer & Data Analyst',
  description:
    'Personal portfolio of Ethan Bwibo - Software Developer, Data Analyst, and Strathmore Tennis Captain. final year ICS student at Strathmore University, Nairobi.',
  keywords: ['Ethan Bwibo','Software Developer', 'Data Analyst', 'Nairobi', 'Strathmore University'],
  images: ['/media/favicon-32x32.png'],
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
            url: '/media/icons/apple-icon.png',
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
