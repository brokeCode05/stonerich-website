import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingButtons from '@/components/layout/FloatingButtons';
import { COMPANY, SITE } from '@/lib/constants';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-heading',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Stonerich Granite Construction and Supply — Premium Stone & Construction Supply',
  description:
    'Your trusted partner for granite, marble, quartz, and construction supply in Rodriguez, Rizal. Quality stone fabrication and supply for residential and commercial projects.',
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: 'Stonerich Granite Construction and Supply',
    description:
      'Premium stone and construction supply in Rodriguez, Rizal. Quality fabrication for residential and commercial projects.',
    type: 'website',
    locale: 'en_PH',
    url: SITE.url,
    siteName: COMPANY.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
    >
      <body className="font-body text-gray-900 bg-white min-h-screen flex flex-col antialiased">
        {/* Skip to main content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-deep-red focus:text-white focus:rounded-md focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 pt-[72px]">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
