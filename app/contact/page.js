import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { site, waLink } from '@/lib/site';
import { wrap, btn, btnOutline, sec, card } from '@/lib/ui';

export const metadata = {
  title: 'Contact & Free Quote',
  description: 'Contact Smart Work Office Solution in Dilshad Colony, East Delhi for a free quote. Visit SABIR RAZA KHAN at J-38/S-4, Block-J, Near SBI ATM, Dilshad Colony, Jhilmil, Delhi 110095.',
  alternates: { canonical: '/contact' },
};

export default async function Contact({ searchParams }) {
  const sp = await searchParams;
  const a = site.address;
  const wa = waLink();
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${a.recipient}, ${a.street}, ${a.city}, PO ${a.postOffice}, ${a.district}, ${a.state} ${a.pin}`)}`;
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
            <address className="my-3 not-italic leading-relaxed text-soft">
              <b className="block font-display text-lg text-fg">{site.name}</b>
              {a.recipient}<br />
              {a.street}<br />
              {a.city}, PO: {a.postOffice}<br />
              District {a.district}<br />
              {a.state} - {a.pin}
            </address>
            {site.phone && <p className="mt-2"><a className="font-bold text-primary-ink" href={`tel:${site.phone}`}>{site.phone}</a></p>}
            {site.email && <p className="mt-2"><a className="font-bold text-primary-ink" href={`mailto:${site.email}`}>{site.email}</a></p>}
            <div className="mt-6 flex flex-wrap gap-3">
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 font-bold text-white shadow-lg shadow-green-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#20bd5a]"
                >
                  {/* WhatsApp SVG icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20.52 3.48A11.78 11.78 0 0 0 12.13 0C5.55 0 .2 5.35.2 11.93c0 2.1.55 4.16 1.6 5.97L.1 24l6.25-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.93-5.35 11.93-11.93a11.85 11.85 0 0 0-3.54-8.42ZM12.13 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.43-9.88 9.88-9.88a9.8 9.8 0 0 1 6.99 2.9 9.8 9.8 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88Z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              )}
              <a className={btnOutline} href={map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
