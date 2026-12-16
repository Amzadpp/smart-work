import Link from 'next/link';
import { waLink } from '@/lib/site';
import { wrap, h2 } from '@/lib/ui';

export default function CtaBand({ title = 'Planning an office or a refit?', text = 'Tell us your room size and requirement. We will reply with options and an itemised quote.' }) {
  const wa = waLink();
  return (
    <section className="relative bg-linear-to-br from-gold-light via-gold-mid to-gold-deep py-12 text-[#14110a] md:py-16">
      <div aria-hidden className="absolute inset-0 bg-[image:url(/images/bg-grid.svg)] bg-[size:240px] opacity-80 mix-blend-multiply" />
      <div className={`${wrap} relative flex flex-wrap items-center justify-between gap-x-12 gap-y-6`}>
        <div>
          <h2 className={h2}>{title}</h2>
          <p className="mt-2 max-w-[50ch]">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <Link href="/contact" className="inline-block rounded-full bg-night px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5">Get a free quote</Link>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border-2 border-[#14110a] px-7 py-3.5 font-bold transition hover:bg-[#14110a] hover:text-white">WhatsApp us</a>}
        </div>
      </div>
    </section>
  );
}
