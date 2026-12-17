import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import ProductCard from '@/components/ProductCard';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { products, site } from '@/lib/site';
import { photos } from '@/lib/gallery';
import { wrap, btn, btnOutline, h2, sec, tint, tile, checkItem } from '@/lib/ui';

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const t = `${p.name} in Nagina, Bijnor`;
  return {
    title: t, description: `${p.short} By Smart Work Office Solution, Nagina, Bijnor. Browse ${p.count} designs and get a free quote.`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: t, description: p.short, url: `/products/${p.slug}`, images: [{ url: '/og.png', width: 1200, height: 630 }] },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const designs = photos.filter((x) => x.cat === slug);
  const related = products.filter((x) => x.slug !== slug).slice(0, 3);
  const url = `${site.url}/products/${p.slug}`;
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
        { '@type': 'Product', name: p.name, description: p.intro, image: designs.map((d) => `${site.url}${d.src}`), brand: { '@type': 'Brand', name: site.name }, url },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${site.url}/products` },
          { '@type': 'ListItem', position: 3, name: p.name, item: url } ] },
      ] }} />
      <PageHero title={p.name} text={p.short} crumbs={[['/products', 'Products'], [null, p.name]]} />
      <section className={sec}>
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <div className={tile}>
            <Image src={p.image} alt={`${p.name} by Smart Work Office Solution`} width={p.w} height={p.h} priority sizes="(max-width: 768px) 100vw, 560px" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div>
            <p className="text-lg text-soft">{p.intro}</p>
            <h2 className="mb-3 mt-8 font-display text-xl font-bold">What you get</h2>
            <ul className="grid gap-2.5">{p.features.map((f) => <li key={f} className={checkItem}>{f}</li>)}</ul>
            <h2 className="mb-3 mt-8 font-display text-xl font-bold">Best for</h2>
            <ul className="flex flex-wrap gap-2.5">{p.bestFor.map((f) => <li key={f} className="rounded-full border border-line bg-surface px-4 py-1.5 text-[.92rem] font-semibold">{f}</li>)}</ul>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link className={btn} href={`/contact?product=${encodeURIComponent(p.name)}`}>Get a quote</Link>
              <Link className={btnOutline} href={`/gallery?cat=${p.slug}`}>Open in gallery</Link>
            </div>
          </div>
        </div>
      </section>
      <section className={`${sec} ${tint}`}>
        <div className={wrap}>
          <h2 className={`${h2} mb-10`}>{p.name} designs</h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {designs.map((d) => (
              <li key={d.src} className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
                <Link href={`/gallery?cat=${p.slug}`} aria-label={d.title}>
                  <Image src={d.src} alt={`${d.title} by Smart Work Office Solution`} fill sizes="(max-width: 768px) 50vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/90 to-transparent p-3 pt-10 text-sm font-semibold text-white">{d.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={sec}>
        <div className={wrap}>
          <h2 className={`${h2} mb-10`}>More categories</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
