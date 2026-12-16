import Image from 'next/image';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { site } from '@/lib/site';
import { wrap, h2, h3, sec, card, tint, tile } from '@/lib/ui';

export const metadata = {
  title: 'About Us',
  description: 'Smart Work Office Solution is a GST-registered furniture business in Nagina, Bijnor, helping offices, shops and homes with planned, well-made furniture.',
  alternates: { canonical: '/about' },
};

const values = [
  ['Fit first', 'We measure and plan before we recommend anything.'],
  ['Built to last', 'Sturdy frames, tough finishes and comfortable seating for daily use.'],
  ['Honest pricing', 'Clear, itemised quotes with no surprises at delivery.'],
  ['Complete service', 'Planning, delivery and installation from one team.'],
];

export default function About() {
  return (
    <>
      <PageHero title="About Smart Work Office Solution" text="A furniture business from Nagina, Bijnor, built around one idea: work smart, grow smart." crumbs={[[null, 'About us']]} />
      <section className={sec}>
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
          <div className={`${tile} bg-night`}><Image src="/bannerlogo.webp" alt="Smart Work Office Solution logo" width={1400} height={933} /></div>
          <div className="space-y-4 text-slate-600 dark:text-slate-400">
            <h2 className={`${h2} text-ink dark:text-white`}>Furniture that fits how you work</h2>
            <p className="text-lg text-slate-700 dark:text-slate-300">We are a partnership firm based in Nagina, serving offices, shops, clinics, institutes and homes across Bijnor and Uttar Pradesh.</p>
            <p>Most people buy furniture one piece at a time and end up with a room that does not quite work. We start with your space and your team, then choose furniture that fits both, so your office looks tidy and your people stay comfortable.</p>
            <p>We are a GST-registered business (GSTIN {site.gstin}) and give itemised quotes, so you always know what you are paying for.</p>
          </div>
        </div>
      </section>
      <section className={`${sec} ${tint}`}>
        <div className={wrap}>
          <h2 className={`${h2} mb-10`}>How we work</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([t, d]) => (
              <li key={t} className={`${card} border-t-4 !border-t-gold p-6`}>
                <h3 className={`${h3} mb-1.5`}>{t}</h3>
                <p className="text-[.96rem] text-slate-600 dark:text-slate-400">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
