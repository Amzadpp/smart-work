import { Bricolage_Grotesque, Manrope } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ThemeProvider from '@/components/ThemeProvider';
import JsonLd from '@/components/JsonLd';
import { site, products } from '@/lib/site';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--f-display', display: 'swap' });
const body = Manrope({ subsets: ['latin'], variable: '--f-body', display: 'swap' });

const title = 'Office & Home Furniture in Nagina, Bijnor';
const description = 'Smart Work Office Solution supplies office chairs, executive tables, workstations, storage and reception furniture in Nagina, Bijnor and across Uttar Pradesh. Get a free quote.';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${title} | ${site.name}`, template: `%s | ${site.name}` },
  description,
  keywords: ['office furniture Nagina', 'office furniture Bijnor', 'office chairs Bijnor', 'workstations Uttar Pradesh', 'executive tables', 'conference table', 'reception sofa', site.name],
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_IN', siteName: site.name, url: '/', title: `${title} | ${site.name}`, description, images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name} logo` }] },
  twitter: { card: 'summary_large_image', title: `${title} | ${site.name}`, description, images: ['/og.png'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  // verification: { google: 'SEARCH-CONSOLE-CODE' },
};
export const viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 };

const a = site.address;
const business = {
  '@context': 'https://schema.org', '@type': 'FurnitureStore', '@id': `${site.url}/#business`,
  name: site.name, slogan: site.tagline, url: site.url, image: `${site.url}/og.png`, logo: `${site.url}/mark.webp`,
  ...(site.phone && { telephone: site.phone }), ...(site.email && { email: site.email }),
  address: { '@type': 'PostalAddress', streetAddress: a.street, addressLocality: a.city, addressRegion: a.state, postalCode: a.pin, addressCountry: a.country },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'Bijnor' }, { '@type': 'State', name: 'Uttar Pradesh' }],
  makesOffer: products.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name: p.name, description: p.short } })),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${display.variable} ${body.variable} scroll-smooth scroll-pt-20`}>
      <body className="bg-[#f6f7f9] font-body text-[17px] leading-relaxed text-ink antialiased dark:bg-night dark:text-slate-100">
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[image:radial-gradient(900px_480px_at_90%_-5%,rgba(232,174,42,.16),transparent_60%)]" />
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[image:url(/images/bg-grid.svg)] bg-[size:240px] dark:bg-[image:url(/images/bg-grid-dark.svg)]" />
        <JsonLd data={business} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </ThemeProvider>
      </body>
    </html>
  );
}
