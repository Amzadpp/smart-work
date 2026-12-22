import PageHero from '@/components/PageHero';
import ProductCard from '@/components/ProductCard';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { products, site } from '@/lib/site';
import { wrap, sec } from '@/lib/ui';

export const metadata = {
  title: 'Furniture & Interior Categories',
  description: 'Glass partitions, wooden partitions, wardrobes, modular kitchens, TV units, patient beds, sofas, recliners and main gates from Smart Work Office Solution, Nagina, Bijnor.',
  alternates: { canonical: '/products' },
};

export default function Products() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${site.url}/products/${p.slug}`, name: p.name })) }} />
      <PageHero title="What we make" text="Pick a category to see what is included and browse designs, or tell us what you need and we will suggest the right one." crumbs={[[null, 'Products']]} />
      <section className={sec}><div className={wrap}><ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 3} />)}</ul></div></section>
      <CtaBand title="Can't see what you need?" text="We make to size. Send us the details or a photo and we will quote it." />
    </>
  );
}
