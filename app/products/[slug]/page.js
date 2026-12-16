import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import ProductCard from '@/components/ProductCard';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { products, site } from '@/lib/site';
import { photoOf } from '@/lib/photo';
import { wrap, btn, h2, sec, tint, plinth, tile, checkItem } from '@/lib/ui';

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const t = `${p.name} in Nagina, Bijnor`;
  return {
    title: t, description: `${p.short} Available from Smart Work Office Solution, Nagina, Bijnor. Get a free quote.`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: t, description: p.short, url: `/products/${p.slug}`, images: [{ url: '/og.png', width: 1200, height: 630 }] },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const photo = photoOf(p);
  const related = products.filter((x) => x.slug !== slug).slice(0, 3);
  const url = `${site.url}/products/${p.slug}`;
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
        { '@type': 'Product', name: p.name, description: p.intro, image: `${site.url}${photo || p.image}`, brand: { '@type': 'Brand', name: site.name }, url },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${site.url}/products` },
          { '@type': 'ListItem', position: 3, name: p.name, item: url } ] },
      ] }} />
      <PageHero title={p.name} text={p.short} crumbs={[['/products', 'Products'], [null, p.name]]} />
      <section className={sec}>
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <div className={`${tile} ${photo ? '' : `${plinth} p-6`}`}>
            <Image src={photo || p.image} alt={`${p.name} from Smart Work Office Solution`} width={600} height={450} priority unoptimized={!photo} className={photo ? 'aspect-[4/3] w-full object-cover' : ''} />
          </div>
          <div>
            <p className="text-lg text-slate-700 dark:text-slate-300">{p.intro}</p>
            <h2 className="mb-3 mt-8 font-display text-xl font-bold">What you get</h2>
            <ul className="grid gap-2.5">{p.features.map((f) => <li key={f} className={checkItem}>{f}</li>)}</ul>
            <h2 className="mb-3 mt-8 font-display text-xl font-bold">Best for</h2>
            <ul className="flex flex-wrap gap-2.5">{p.bestFor.map((f) => <li key={f} className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[.92rem] font-semibold dark:border-white/10 dark:bg-panel">{f}</li>)}</ul>
            <div className="mt-8"><Link className={btn} href={`/contact?product=${encodeURIComponent(p.name)}`}>Get a quote for {p.name.toLowerCase()}</Link></div>
          </div>
        </div>
      </section>
      <section className={`${sec} ${tint}`}>
        <div className={wrap}>
          <h2 className={`${h2} mb-10`}>More from our range</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
