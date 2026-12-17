import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { products, faqs } from '@/lib/site';
import { photos } from '@/lib/gallery';
import { wrap, narrow, btn, btnOutline, h1, h2, h3, lead, sec, card, tint, darkGrid, tile, checkItem, checkItemDark } from '@/lib/ui';

export const metadata = { alternates: { canonical: '/' } };

const steps = [
  ['Tell us what you need', 'Share room size, a few photos and your budget.'],
  ['Review your options', 'We send design ideas and an itemised quote.'],
  ['Confirm, we build', 'Everything is made to your measurements.'],
  ['Delivery and fitting', 'We install and check everything with you.'],
];
const why = [
  ['Planned around your space.', 'We work from your measurements so every unit, door and aisle fits.'],
  ['Made to size.', 'Designs are adjusted to your room, wall or entrance.'],
  ['Delivered and fitted.', 'Our team installs everything so you can start using it right away.'],
  ['Clear quotes.', 'An itemised price before you commit.'],
];
const featured = [...products.map((p) => photos.find((x) => x.cat === p.slug)), photos.filter((x) => x.cat === 'glass-partitions')[1]];

export default function Home() {
  const hero = products[0];
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />

      <section className="pb-14 pt-10 md:pb-24 md:pt-20">
        <div className={`${wrap} grid items-center gap-14 md:grid-cols-[.95fr_1.05fr]`}>
          <div>
            <h1 className={h1}>Smart furniture and interiors for offices and homes.</h1>
            <p className={lead}>Glass partitions, wardrobes, kitchens, TV units, beds and gates, made to fit your space in Nagina, Bijnor and across Uttar Pradesh.</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link className={btn} href="/contact">Get a free quote</Link>
              <Link className={btnOutline} href="/gallery">See our work</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[.95rem] font-semibold">
              {['Free layout planning', 'Delivery and fitting', 'Made-to-size designs'].map((t) => <li key={t} className={checkItem}>{t}</li>)}
            </ul>
          </div>
          <div className="mb-2 mr-2 overflow-hidden rounded-3xl border-2 border-fg shadow-[9px_9px_0_var(--c-primary)] md:mb-3.5 md:mr-3.5 md:shadow-[14px_14px_0_var(--c-primary)]">
            <Image src="/banner.png" alt="Smart Work Office Solution logo: SW monogram, Work Smart Grow Smart" width={1400} height={933} priority sizes="(max-width: 768px) 100vw, 620px" />
          </div>
        </div>
      </section>

      <section className={sec} aria-labelledby="h-ranges">
        <div className={wrap}>
          <div className="mb-10">
            <h2 id="h-ranges" className={h2}>What we make for you</h2>
            <p className="mt-3 text-muted">Seven categories, each made to your measurements.</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0, 6).map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 3} />)}</ul>
          <div className="mt-10 flex flex-wrap justify-center gap-3.5">
            <Link className={btnOutline} href="/products">All categories</Link>
            <Link className={btn} href="/gallery">Open gallery</Link>
          </div>
        </div>
      </section>

      <section className={`${darkGrid} border-y-[3px] border-primary py-14 text-white md:py-24`} aria-labelledby="h-fit">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <div className={tile}><Image src={hero.image} alt={hero.name} width={hero.w} height={hero.h} className="aspect-[4/3] w-full object-cover" sizes="(max-width: 768px) 100vw, 560px" /></div>
          <div>
            <h2 id="h-fit" className={h2}>One partner from the first measurement to the final finish</h2>
            <ul className="my-7 grid gap-4 text-white/70">
              {why.map(([b, t]) => <li key={b} className={checkItemDark}><b className="text-white">{b}</b> {t}</li>)}
            </ul>
            <Link className={btn} href="/contact">Plan my space</Link>
          </div>
        </div>
      </section>

      <section className={sec} aria-labelledby="h-work">
        <div className={wrap}>
          <h2 id="h-work" className={`${h2} mb-10`}>Recent designs</h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.map((p) => (
              <li key={p.src} className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
                <Link href={`/gallery?cat=${p.cat}`} aria-label={p.title}>
                  <Image src={p.src} alt={`${p.title} by Smart Work Office Solution`} fill sizes="(max-width: 768px) 50vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/90 to-transparent p-3 pt-10 text-sm font-semibold text-white">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${sec} ${tint}`} aria-labelledby="h-proc">
        <div className={wrap}>
          <h2 id="h-proc" className={`${h2} mb-10`}>From enquiry to a finished space</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className={`${card} p-6`}>
                <span className="mb-4 grid size-10 place-items-center rounded-full border border-primary/60 bg-night font-display font-extrabold text-primary-light">{i + 1}</span>
                <h3 className={`${h3} mb-1.5`}>{t}</h3>
                <p className="text-[.96rem] text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={sec} aria-labelledby="h-faq">
        <div className={narrow}>
          <h2 id="h-faq" className={`${h2} mb-6`}>Questions we hear often</h2>
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line py-4">
              <summary className="flex cursor-pointer list-none justify-between gap-4 text-[1.08rem] font-bold [&::-webkit-details-marker]:hidden">
                {f.q}<span className="text-2xl leading-none text-primary-ink group-open:hidden">+</span><span className="hidden text-2xl leading-none text-primary-ink group-open:inline">–</span>
              </summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
