import Link from 'next/link';
import Image from 'next/image';
import { site, products } from '@/lib/site';
import { wrap, darkGrid } from '@/lib/ui';

const link = 'hover:text-primary-light';
const head = 'mb-3.5 font-display text-[1.05rem] font-bold text-white';
export default function Footer() {
  const a = site.address;
  return (
    <footer className={`${darkGrid} border-t-[3px] border-primary pt-14 text-[.95rem] text-white/60`}>
      <div className={`${wrap} grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`}>
        <div>
          <Image
            src="/logo.webp"
            alt={`${site.name} logo`}
            width={180}
            height={56}
            className="mb-3 h-[52px] w-auto object-contain"
          />
          <p className="mb-1 italic text-gold">{site.tagline}</p>
          <p>Office and home furniture, planned to fit and delivered with set-up.</p>
        </div>
        <div>
          <h3 className={head}>Products</h3>
          <ul className="space-y-1.5">{products.map((p) => <li key={p.slug}><Link className={link} href={`/products/${p.slug}`}>{p.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className={head}>Company</h3>
          <ul className="space-y-1.5">
            <li><Link className={link} href="/gallery">Gallery</Link></li>
            <li><Link className={link} href="/about">About us</Link></li>
            <li><Link className={link} href="/products">All products</Link></li>
            <li><Link className={link} href="/contact">Contact &amp; quote</Link></li>
          </ul>
        </div>
        <div>
          <h3 className={head}>Visit us</h3>
          <address className="not-italic leading-relaxed">{a.street}<br />{a.city}, {a.district}<br />{a.state} {a.pin}</address>
          {site.phone && <p className="mt-2"><a className={link} href={`tel:${site.phone}`}>{site.phone}</a></p>}
          {site.email && <p className="mt-1"><a className={link} href={`mailto:${site.email}`}>{site.email}</a></p>}
        </div>
      </div>
      <div className={`${wrap} mt-10 flex flex-wrap justify-between gap-2 border-t border-white/10 py-5 text-[.85rem]`}>
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>GSTIN {site.gstin}</span>
      </div>
    </footer>
  );
}
