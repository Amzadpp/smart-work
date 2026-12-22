import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import ThemeProvider from '@/components/ThemeProvider';
import ThemeVars from '@/components/ThemeVars';
import { site, products } from '@/lib/site';
import { palette } from '@/lib/colors';
import { pageGrid } from '@/lib/ui';

const display = { variable: '' };
const body = { variable: '' };

const title = 'Furniture & Interior Solutions in Nagina, Bijnor';
const description = 'Smart Work Office Solution makes glass and wooden partitions, wardrobes, modular kitchens, TV units, patient beds, sofas, recliners and main gates in Nagina, Bijnor and across Uttar Pradesh. Get a free quote.';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${title} | ${site.name}`, template: `%s | ${site.name}` },
  description,
  keywords: ['glass partition Nagina', 'office partition Bijnor', 'wardrobe Bijnor', 'modular kitchen Nagina', 'TV unit', 'main gate design', 'furniture Nagina', 'interior solutions Uttar Pradesh', site.name],
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_IN', siteName: site.name, url: '/', title: `${title} | ${site.name}`, description, images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name} logo` }] },
  twitter: { card: 'summary_large_image', title: `${title} | ${site.name}`, description, images: ['/og.png'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  // verification: { google: 'SEARCH-CONSOLE-CODE' },
};
export const viewport = { themeColor: palette.light.bg, width: 'device-width', initialScale: 1 };

const a = site.address;
const business = {
  '@context': 'https://schema.org', '@type': 'FurnitureStore', '@id': `${site.url}/#business`,
  name: site.name, slogan: site.tagline, url: site.url, image: `${site.url}/og.png`, logo: `${site.url}/mark.png`,
  ...(site.phone && { telephone: site.phone }), ...(site.email && { email: site.email }),
  address: { '@type': 'PostalAddress', streetAddress: a.street, addressLocality: a.city, addressRegion: a.state, postalCode: a.pin, addressCountry: a.country },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'East Delhi' }, { '@type': 'State', name: 'Delhi' }],
  makesOffer: products.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name: p.name, description: p.short } })),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${display.variable} ${body.variable} scroll-smooth scroll-pt-20`}>
      <head><ThemeVars /></head>
      <body className="bg-bg font-body text-[17px] leading-relaxed text-fg antialiased">
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[image:radial-gradient(900px_480px_at_90%_-5%,var(--c-glow),transparent_60%)]" />
          <div aria-hidden className={`pointer-events-none fixed inset-0 -z-10 ${pageGrid}`} />
          <JsonLd data={business} />
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
