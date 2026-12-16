import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { site, waLink } from '@/lib/site';
import { wrap, btn, btnOutline, sec, card } from '@/lib/ui';

export const metadata = {
  title: 'Contact & Free Quote',
  description: 'Contact Smart Work Office Solution in Nagina, Bijnor for a free furniture quote. Visit us at Mohalla Qazi Sarai 1st, Nagina, Uttar Pradesh 246762.',
  alternates: { canonical: '/contact' },
};

export default async function Contact({ searchParams }) {
  const sp = await searchParams;
  const a = site.address;
  const wa = waLink();
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${a.street}, ${a.city}, ${a.district}, ${a.state} ${a.pin}`)}`;
  const pad = 'p-6 md:p-10';
  return (
    <>
      <PageHero title="Get a free quote" text="Tell us about your space. We reply with options and prices." crumbs={[[null, 'Contact']]} />
      <section className={sec}>
        <div className={`${wrap} grid items-start gap-10 md:grid-cols-[1.2fr_.8fr]`}>
          <div className={`${card} ${pad}`}>
            <h2 className="mb-4 font-display text-xl font-bold">Send an enquiry</h2>
            <ContactForm initial={typeof sp?.product === 'string' ? sp.product : ''} />
          </div>
          <aside className={`${card} ${pad}`}>
            <h2 className="font-display text-xl font-bold">Visit or call</h2>
            <address className="my-3 not-italic leading-relaxed text-slate-700 dark:text-slate-300">
              <b className="block font-display text-lg text-ink dark:text-white">{site.name}</b>
              {a.street}<br />{a.city}, District {a.district}<br />{a.state} {a.pin}
            </address>
            {site.phone && <p className="mt-2"><a className="font-bold" href={`tel:${site.phone}`}>{site.phone}</a></p>}
            {site.email && <p className="mt-2"><a className="font-bold" href={`mailto:${site.email}`}>{site.email}</a></p>}
            <div className="mt-6 flex flex-wrap gap-3">
              {wa && <a className={btn} href={wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}
              <a className={btnOutline} href={map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
