import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { products, faqs } from '@/lib/site';
import { wrap, narrow, btn, btnOutline, h1, h2, h3, lead, sec, card, tint, darkGrid, plinth, tile, checkItem } from '@/lib/ui';

export const metadata = { alternates: { canonical: '/' } };

const steps = [
  ['Tell us what you need', 'Share room size, number of people and budget.'],
  ['Review your options', 'We send a layout idea and an itemised quote.'],
  ['Confirm, we build', 'Standard items ship fast; custom pieces are made to size.'],
  ['Delivery and set-up', 'We install and check everything with you.'],
];
const why = [
  ['Planned around your room.', 'We work from your floor size and headcount so desks, aisles and storage fit.'],
  ['Made to size when needed.', 'Standard pieces for fast delivery, custom dimensions for awkward spaces.'],
  ['Delivered and installed.', 'Our team assembles everything so you can start work the same day.'],
  ['Clear quotes.', 'An itemised price before you commit.'],
];

export default function Home() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />

      <section className="pb-14 pt-10 md:pb-24 md:pt-20">
        <div className={`${wrap} grid items-center gap-14 md:grid-cols-[.95fr_1.05fr]`}>
          <div>
            <h1 className={h1}>Smart furniture for offices that mean business.</h1>
            <p className={lead}>Chairs, tables, workstations and storage for offices, shops and homes in Nagina, Bijnor and across Uttar Pradesh. Planned to fit, delivered and set up for you.</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link className={btn} href="/contact">Get a free quote</Link>
              <Link className={btnOutline} href="/products">Browse products</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[.95rem] font-semibold">
              {['Free layout planning', 'Delivery and installation', 'Made-to-size furniture'].map((t) => <li key={t} className={checkItem}>{t}</li>)}
            </ul>
          </div>
          <div className="mb-2 mr-2 overflow-hidden rounded-3xl border-2 border-ink shadow-[9px_9px_0_#e8ae2a] md:mb-3.5 md:mr-3.5 md:shadow-[14px_14px_0_#e8ae2a] dark:border-white/80">
            <Image src="/bannerlogo.webp" alt="Smart Work Office Solution logo: SW monogram, Work Smart Grow Smart" width={1400} height={933} priority sizes="(max-width: 768px) 100vw, 620px" />
          </div>
        </div>
      </section>

      <section className={sec} aria-labelledby="h-ranges">
        <div className={wrap}>
          <div className="mb-10">
            <h2 id="h-ranges" className={h2}>Everything a working space needs</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">Six ranges that cover a single cabin or a full floor.</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 3} />)}</ul>
          <p className="mt-10 text-center"><Link className={btnOutline} href="/products">See all products</Link></p>
        </div>
      </section>

      <section className={`${darkGrid} border-y-[3px] border-gold py-14 text-white md:py-24`} aria-labelledby="h-fit">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <div className={`${tile} ${plinth} p-6`}><Image src="/images/workstation.svg" alt="Modular workstation for three people with partitions" width={600} height={450} unoptimized /></div>
          <div>
            <h2 id="h-fit" className={h2}>One partner from the first measurement to the last chair</h2>
            <ul className="my-7 grid gap-4 text-slate-300">
              {why.map(([b, t]) => <li key={b} className={`${checkItem} dark:before:text-gold`}><b className="text-white">{b}</b> {t}</li>)}
            </ul>
            <Link className={btn} href="/contact">Plan my office</Link>
          </div>
        </div>
      </section>

      <section className={sec} aria-labelledby="h-proc">
        <div className={wrap}>
          <h2 id="h-proc" className={`${h2} mb-10`}>From enquiry to a finished office</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className={`${card} p-6`}>
                <span className="mb-4 grid size-10 place-items-center rounded-full border border-gold/60 bg-night font-display font-extrabold text-gold">{i + 1}</span>
                <h3 className={`${h3} mb-1.5`}>{t}</h3>
                <p className="text-[.96rem] text-slate-600 dark:text-slate-400">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${sec} ${tint}`} aria-labelledby="h-faq">
        <div className={narrow}>
          <h2 id="h-faq" className={`${h2} mb-6`}>Questions we hear often</h2>
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-amber-200 py-4 dark:border-white/10">
              <summary className="flex cursor-pointer list-none justify-between gap-4 text-[1.08rem] font-bold [&::-webkit-details-marker]:hidden">
                {f.q}<span className="text-2xl leading-none text-gold-deep group-open:hidden dark:text-gold">+</span><span className="hidden text-2xl leading-none text-gold-deep group-open:inline dark:text-gold">–</span>
              </summary>
              <p className="mt-3 text-slate-600 dark:text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
