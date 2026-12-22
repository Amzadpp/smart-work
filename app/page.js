// import Link from 'next/link';
// import Image from 'next/image';
// import ProductCard from '@/components/ProductCard';
// import CtaBand from '@/components/CtaBand';
// import JsonLd from '@/components/JsonLd';
// import { products, faqs } from '@/lib/site';
// import { photos } from '@/lib/gallery';
// import { wrap, narrow, btn, btnOutline, h1, h2, h3, lead, sec, card, tint, darkGrid, tile, checkItem, checkItemDark } from '@/lib/ui';

// export const metadata = { alternates: { canonical: '/' } };

// const steps = [
//   ['Tell us what you need', 'Share room size, a few photos and your budget.'],
//   ['Review your options', 'We send design ideas and an itemised quote.'],
//   ['Confirm, we build', 'Everything is made to your measurements.'],
//   ['Delivery and fitting', 'We install and check everything with you.'],
// ];
// const why = [
//   ['Planned around your space.', 'We work from your measurements so every unit, door and aisle fits.'],
//   ['Made to size.', 'Designs are adjusted to your room, wall or entrance.'],
//   ['Delivered and fitted.', 'Our team installs everything so you can start using it right away.'],
//   ['Clear quotes.', 'An itemised price before you commit.'],
// ];
// const featured = [...products.map((p) => photos.find((x) => x.cat === p.slug)), photos.filter((x) => x.cat === 'glass-partitions')[1]];

// export default function Home() {
//   const hero = products[0];
//   return (
//     <>
//       <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />

//       <section className="pb-14 pt-10 md:pb-24 md:pt-20">
//         <div className={`${wrap} grid items-center gap-14 md:grid-cols-[.95fr_1.05fr]`}>
//           <div>
//             <h1 className={h1}>Smart furniture and interiors for offices and homes.</h1>
//             <p className={lead}>Glass partitions, wardrobes, kitchens, TV units, patient beds, sofas, recliners and gates, made to fit your space in Nagina, Bijnor and across Uttar Pradesh.</p>
//             <div className="mt-8 flex flex-wrap gap-3.5">
//               <Link className={btn} href="/contact">Get a free quote</Link>
//               <Link className={btnOutline} href="/gallery">See our work</Link>
//             </div>
//             <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[.95rem] font-semibold">
//               {['Free layout planning', 'Delivery and fitting', 'Made-to-size designs'].map((t) => <li key={t} className={checkItem}>{t}</li>)}
//             </ul>
//           </div>
//           <div className="mb-2 mr-2 overflow-hidden rounded-3xl border-2 border-fg shadow-[9px_9px_0_var(--c-primary)] md:mb-3.5 md:mr-3.5 md:shadow-[14px_14px_0_var(--c-primary)]">
//             <Image src="/banner.png" alt="Smart Work Office Solution logo: SW monogram, Work Smart Grow Smart" width={1400} height={933} priority sizes="(max-width: 768px) 100vw, 620px" />
//           </div>
//         </div>
//       </section>

//       <section className={sec} aria-labelledby="h-ranges">
//         <div className={wrap}>
//           <div className="mb-10">
//             <h2 id="h-ranges" className={h2}>What we make for you</h2>
//             <p className="mt-3 text-muted">Seven categories, each made to your measurements.</p>
//           </div>
//           <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0, 6).map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 3} />)}</ul>
//           <div className="mt-10 flex flex-wrap justify-center gap-3.5">
//             <Link className={btnOutline} href="/products">All categories</Link>
//             <Link className={btn} href="/gallery">Open gallery</Link>
//           </div>
//         </div>
//       </section>

//       <section className={`${darkGrid} border-y-[3px] border-primary py-14 text-white md:py-24`} aria-labelledby="h-fit">
//         <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
//           <div className={tile}><Image src={hero.image} alt={hero.name} width={hero.w} height={hero.h} className="aspect-[4/3] w-full object-cover" sizes="(max-width: 768px) 100vw, 560px" /></div>
//           <div>
//             <h2 id="h-fit" className={h2}>One partner from the first measurement to the final finish</h2>
//             <ul className="my-7 grid gap-4 text-white/70">
//               {why.map(([b, t]) => <li key={b} className={checkItemDark}><b className="text-white">{b}</b> {t}</li>)}
//             </ul>
//             <Link className={btn} href="/contact">Plan my space</Link>
//           </div>
//         </div>
//       </section>

//       <section className={sec} aria-labelledby="h-work">
//         <div className={wrap}>
//           <h2 id="h-work" className={`${h2} mb-10`}>Recent designs</h2>
//           <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
//             {featured.map((p) => (
//               <li key={p.src} className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
//                 <Link href={`/gallery?cat=${p.cat}`} aria-label={p.title}>
//                   <Image src={p.src} alt={`${p.title} by Smart Work Office Solution`} fill sizes="(max-width: 768px) 50vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
//                   <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/90 to-transparent p-3 pt-10 text-sm font-semibold text-white">{p.title}</span>
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       <section className={`${sec} ${tint}`} aria-labelledby="h-proc">
//         <div className={wrap}>
//           <h2 id="h-proc" className={`${h2} mb-10`}>From enquiry to a finished space</h2>
//           <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {steps.map(([t, d], i) => (
//               <li key={t} className={`${card} p-6`}>
//                 <span className="mb-4 grid size-10 place-items-center rounded-full border border-primary/60 bg-night font-display font-extrabold text-primary-light">{i + 1}</span>
//                 <h3 className={`${h3} mb-1.5`}>{t}</h3>
//                 <p className="text-[.96rem] text-muted">{d}</p>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </section>

//       <section className={sec} aria-labelledby="h-faq">
//         <div className={narrow}>
//           <h2 id="h-faq" className={`${h2} mb-6`}>Questions we hear often</h2>
//           {faqs.map((f) => (
//             <details key={f.q} className="group border-b border-line py-4">
//               <summary className="flex cursor-pointer list-none justify-between gap-4 text-[1.08rem] font-bold [&::-webkit-details-marker]:hidden">
//                 {f.q}<span className="text-2xl leading-none text-primary-ink group-open:hidden">+</span><span className="hidden text-2xl leading-none text-primary-ink group-open:inline">–</span>
//               </summary>
//               <p className="mt-3 text-muted">{f.a}</p>
//             </details>
//           ))}
//         </div>
//       </section>

//       <CtaBand />
//     </>
//   );
// }



import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { products, faqs } from '@/lib/site';
import { photos } from '@/lib/gallery';
import { wrap, btn, btnOutline, h1, h2, h3, lead, sec, card, tint, darkGrid, tile } from '@/lib/ui';

export const metadata = { alternates: { canonical: '/' } };

/* ---------- inline SVG icons (stroke = currentColor) ---------- */
const paths = {
  'glass-partitions': 'M4 3h16v18H4z M9.3 3v18 M14.7 3v18 M4 12h5.3',
  'wooden-partitions': 'M3 3h18 M3 21h18 M6 3v18 M10 3v18 M14 3v18 M18 3v18',
  wardrobes: 'M5 3h14v18H5z M12 3v18 M9.5 11v3 M14.5 11v3',
  'modular-kitchens': 'M4 3h16v6H4z M12 3v6 M4 13h16v8H4z M4 17h16 M12 13v8',
  'tv-units': 'M3 4h18v11H3z M8 20h8 M12 15v5',
  'patient-beds': 'M3 20V6 M3 15h18v5 M21 20v-6a3 3 0 00-3-3h-8v4',
  'sofa-recliners': 'M3 10h18v8H3z M5 10V7h14v3 M3 18v3 M21 18v3 M7 18v3 M17 18v3',
  'main-gates': 'M3 3v18 M21 3v18 M3 6h18 M12 6v15 M7.5 9v9 M16.5 9v9',
  ruler: 'M3.5 16.5l13-13 4 4-13 13z M7 13l2 2 M10 10l2 2 M13 7l2 2',
  resize: 'M4 9V4h5 M20 15v5h-5 M4 4l6 6 M20 20l-6-6',
  truck: 'M2 6h11v10H2z M13 10h4.5l3.5 3.5V16h-8 M6 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z M17 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  quote: 'M6 2.5h12v19l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6',
  chat: 'M4 5h16v11H10l-5 4v-4H4z',
  layout: 'M3 4h18v16H3z M3 10h18 M9 10v10',
  box: 'M12 2.5l9 5v9l-9 5-9-5v-9z M12 12l9-4.5 M12 12L3 7.5 M12 12v10',
  check: 'M12 3a9 9 0 100 18 9 9 0 000-18z M8 12l3 3 5-6',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
};
const Icon = ({ n, className = 'size-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[n]} />
  </svg>
);

/* logo ke pixel-squares wala motif */
const Pixels = ({ className = '' }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    <rect x="0" y="44" width="22" height="22" rx="3" className="fill-primary" />
    <rect x="28" y="22" width="16" height="16" rx="2.5" className="fill-primary-light" />
    <rect x="50" y="6" width="10" height="10" rx="2" className="fill-fg/35" />
    <rect x="62" y="26" width="7" height="7" rx="1.5" className="fill-primary/60" />
  </svg>
);

/* logo ki swoosh jaisi curve */
const Swoosh = ({ className = '' }) => (
  <svg viewBox="0 0 640 260" className={className} fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="sw-a" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" style={{ stopColor: 'var(--c-primary)', stopOpacity: 0 }} />
        <stop offset=".5" style={{ stopColor: 'var(--c-primary)', stopOpacity: 0.55 }} />
        <stop offset="1" style={{ stopColor: 'var(--c-primary-light)', stopOpacity: 0 }} />
      </linearGradient>
    </defs>
    <path d="M10 240C140 40 380 -10 630 40C400 30 190 90 10 240Z" fill="url(#sw-a)" />
    <path d="M40 250C170 80 390 20 620 70" stroke="url(#sw-a)" strokeWidth="1.5" />
    <path d="M70 258C200 110 400 50 610 100" stroke="url(#sw-a)" strokeWidth="1" />
  </svg>
);

const Underline = ({ className = '' }) => (
  <svg viewBox="0 0 140 14" className={`h-3 w-32 text-primary ${className}`} fill="none" aria-hidden="true">
    <path d="M3 10C35 2 90 1 137 7" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

const Corners = () => (
  <>
    {['-left-3 -top-3 border-l-2 border-t-2', '-right-3 -top-3 border-r-2 border-t-2', '-bottom-3 -left-3 border-b-2 border-l-2', '-bottom-3 -right-3 border-b-2 border-r-2'].map((c) => (
      <span key={c} aria-hidden="true" className={`pointer-events-none absolute z-10 size-6 border-primary ${c}`} />
    ))}
  </>
);

/* ---------- data ---------- */
const steps = [
  ['Tell us what you need', 'Share room size, a few photos and your budget.', 'chat'],
  ['Review your options', 'We send design ideas and an itemised quote.', 'layout'],
  ['Confirm, we build', 'Everything is made to your measurements.', 'box'],
  ['Delivery and fitting', 'We install and check everything with you.', 'check'],
];
const why = [
  ['Planned around your space.', 'We work from your measurements so every unit, door and aisle fits.', 'ruler'],
  ['Made to size.', 'Designs are adjusted to your room, wall or entrance.', 'resize'],
  ['Delivered and fitted.', 'Our team installs everything so you can start using it right away.', 'truck'],
  ['Clear quotes.', 'An itemised price before you commit.', 'quote'],
];
const stats = [[photos.length, 'Designs in our gallery'], [products.length, 'Furniture categories'], ['GST', 'Registered business']];
const featured = [...products.map((p) => photos.find((x) => x.cat === p.slug)), photos.filter((x) => x.cat === 'glass-partitions')[1]];
const bento = (i) => (i === 0 ? 'col-span-2 row-span-2' : i === featured.length - 1 ? 'col-span-2' : '');

const chip = 'absolute z-20 hidden items-center gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-xl shadow-black/10 backdrop-blur sm:flex';
const chipIcon = 'grid size-10 place-items-center rounded-xl bg-primary/15 text-primary-ink';

export default function Home() {
  const hero = products[0];
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
        <Swoosh className="pointer-events-none absolute -left-24 top-0 w-[720px] max-w-none opacity-80" />
        <svg aria-hidden="true" className="pointer-events-none absolute -right-10 bottom-4 hidden h-40 w-72 text-primary/40 md:block" viewBox="0 0 288 160">
          <defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="currentColor" /></pattern></defs>
          <rect width="288" height="160" fill="url(#dots)" />
        </svg>

        <div className={`${wrap} relative grid items-center gap-16 md:grid-cols-[.95fr_1.05fr]`}>
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary-ink">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
              </span>
              Nagina, Bijnor · Serving Uttar Pradesh
            </span>

            <h1 className={`${h1} mt-6`}>
              Smart furniture and interiors for{' '}
              <span className="bg-linear-to-r from-primary-deep via-primary to-primary-light bg-clip-text text-transparent">offices and homes.</span>
            </h1>
            <Underline className="mt-3" />
            <p className={lead}>Glass partitions, wardrobes, kitchens, TV units, patient beds, sofas, recliners and gates, made to fit your space in Nagina, Bijnor and across Uttar Pradesh.</p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link className={`${btn} inline-flex items-center gap-2`} href="/contact">Get a free quote <Icon n="arrow" className="size-5" /></Link>
              <Link className={btnOutline} href="/gallery">See our work</Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 divide-x divide-line2 rounded-2xl border border-line bg-surface/80 py-4 backdrop-blur">
              {stats.map(([n, l]) => (
                <div key={l} className="px-4 text-center">
                  <dt className="font-display text-3xl font-extrabold text-primary-ink">{n}</dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-3 sm:mx-6 md:mx-0">
            <Pixels className="absolute -right-4 -top-12 z-20 w-20 sm:-right-8 sm:w-24" />
            <div className="relative">
              <Corners />
              <div className="overflow-hidden rounded-3xl border-2 border-fg shadow-[9px_9px_0_var(--c-primary)] md:shadow-[14px_14px_0_var(--c-primary)]">
                <Image src="/banner.png" alt="Smart Work Office Solution logo: SW monogram, Work Smart Grow Smart" width={1400} height={933} priority sizes="(max-width: 768px) 100vw, 620px" />
              </div>
            </div>
            <div className={`${chip} -left-8 top-10`}>
              <span className={chipIcon}><Icon n="layout" /></span>
              <span className="text-sm font-bold leading-tight">Free layout planning<small className="block font-medium text-muted">Made to your measurements</small></span>
            </div>
            <div className={`${chip} -bottom-6 -right-4 lg:-right-8`}>
              <span className={chipIcon}><Icon n="truck" /></span>
              <span className="text-sm font-bold leading-tight">Delivery and fitting<small className="block font-medium text-muted">By our own team</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CATEGORY ICON STRIP ============ */}
      <section aria-label="Categories" className="border-y border-line bg-surface/80 backdrop-blur">
        <ul className={`${wrap} flex gap-3 overflow-x-auto py-5 lg:justify-between`}>
          {products.map((p) => (
            <li key={p.slug} className="shrink-0">
              <Link href={`/products/${p.slug}`} className="group flex items-center gap-3 rounded-full py-1 pl-1 pr-4 transition hover:bg-primary/10">
                <span className="grid size-11 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary-ink transition group-hover:bg-primary group-hover:text-on-primary"><Icon n={p.slug} /></span>
                <span className="text-sm font-semibold">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className={`${sec} relative overflow-hidden`} aria-labelledby="h-ranges">
        <Pixels className="pointer-events-none absolute -left-4 top-16 hidden w-20 opacity-60 lg:block" />
        <div className={wrap}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="h-ranges" className={h2}>What we make for you</h2>
              <Underline className="mt-3" />
              <p className="mt-3 text-muted">Seven categories, each made to your measurements.</p>
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 font-bold text-primary-ink hover:gap-3">View all categories <Icon n="arrow" className="size-5" /></Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0, 6).map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 3} />)}</ul>
          <div className="mt-10 flex flex-wrap justify-center gap-3.5">
            <Link className={btnOutline} href="/products">All categories</Link>
            <Link className={btn} href="/gallery">Open gallery</Link>
          </div>
        </div>
      </section>

      {/* ================= WHY US (dark) ================= */}
      <section className={`${darkGrid} relative overflow-hidden border-y-[3px] border-primary py-16 text-white md:py-24`} aria-labelledby="h-fit">
        <Swoosh className="pointer-events-none absolute -right-40 -top-10 w-[760px] max-w-none rotate-12 opacity-60" />
        <div className={`${wrap} relative grid items-center gap-14 md:grid-cols-2`}>
          <div className="relative">
            <Corners />
            <div className={tile}><Image src={hero.image} alt={hero.name} width={hero.w} height={hero.h} className="aspect-[4/3] w-full object-cover" sizes="(max-width: 768px) 100vw, 560px" /></div>
            <div className="absolute -bottom-5 left-5 z-10 flex items-center gap-3 rounded-2xl bg-primary px-4 py-3 text-on-primary shadow-xl">
              <Icon n="resize" className="size-7" />
              <span className="text-sm font-extrabold leading-tight">100% made to<br />your measurements</span>
            </div>
          </div>
          <div>
            <h2 id="h-fit" className={h2}>One partner from the first measurement to the final finish</h2>
            <ul className="my-8 grid gap-5">
              {why.map(([b, t, ic]) => (
                <li key={b} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/15 text-primary-light"><Icon n={ic} /></span>
                  <p className="text-white/70"><b className="block text-white">{b}</b>{t}</p>
                </li>
              ))}
            </ul>
            <Link className={btn} href="/contact">Plan my space</Link>
          </div>
        </div>
      </section>

      {/* ================= RECENT DESIGNS (bento) ================= */}
      <section className={sec} aria-labelledby="h-work">
        <div className={wrap}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="h-work" className={h2}>Recent designs</h2>
              <Underline className="mt-3" />
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-2 font-bold text-primary-ink hover:gap-3">Browse full gallery <Icon n="arrow" className="size-5" /></Link>
          </div>
          <ul className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4 lg:auto-rows-[230px]">
            {featured.map((p, i) => (
              <li key={p.src} className={`group relative overflow-hidden rounded-2xl border border-line ${bento(i)}`}>
                <Link href={`/gallery?cat=${p.cat}`} aria-label={p.title} className="block size-full">
                  <Image src={p.src} alt={`${p.title} by Smart Work Office Solution`} fill sizes={i === 0 ? '(max-width: 768px) 100vw, 560px' : '(max-width: 768px) 50vw, 280px'} className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/90 via-night/40 to-transparent p-3 pt-12 text-sm font-semibold text-white md:p-4">{p.title}</span>
                  <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-night/70 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"><Icon n="arrow" className="size-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className={`${sec} ${tint}`} aria-labelledby="h-proc">
        <div className={wrap}>
          <h2 id="h-proc" className={h2}>From enquiry to a finished space</h2>
          <Underline className="mb-10 mt-3" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d, ic], i) => (
              <li key={t} className={`${card} relative p-6 transition hover:-translate-y-1 hover:border-primary`}>
                <div className="mb-5 flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary-ink"><Icon n={ic} className="size-6" /></span>
                  <span className="font-display text-5xl font-extrabold text-fg/10">0{i + 1}</span>
                </div>
                <h3 className={`${h3} mb-1.5`}>{t}</h3>
                <p className="text-[.96rem] text-muted">{d}</p>
                {i < steps.length - 1 && (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute -right-[22px] top-1/2 z-10 hidden size-5 -translate-y-1/2 text-primary lg:block" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className={sec} aria-labelledby="h-faq">
        <div className={`${wrap} grid gap-12 md:grid-cols-[.8fr_1.2fr]`}>
          <div className="md:sticky md:top-28 md:self-start">
            <svg aria-hidden="true" viewBox="0 0 64 64" className="mb-5 size-16 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="32" cy="32" r="26" /><path d="M24 25c0-5 4-8 8-8s8 3 8 7c0 6-8 6-8 12" /><circle cx="32" cy="46" r="1.5" fill="currentColor" />
            </svg>
            <h2 id="h-faq" className={h2}>Questions we hear often</h2>
            <p className="mt-4 text-muted">Cannot find your answer? Send us your room size or a photo and we will reply with options.</p>
            <Link className={`${btn} mt-6`} href="/contact">Ask us directly</Link>
          </div>
          <div className={`${card} px-6 py-2 md:px-8`}>
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-line py-5 last:border-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.08rem] font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/15 text-xl leading-none text-primary-ink group-open:bg-primary group-open:text-on-primary">
                    <span className="group-open:hidden">+</span><span className="hidden group-open:inline">–</span>
                  </span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}