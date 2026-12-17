import Link from 'next/link';
import { wrap, h1, darkGrid } from '@/lib/ui';
export default function PageHero({ title, text, crumbs = [] }) {
  return (
    <section className={`${darkGrid} border-b-[3px] border-primary py-12 text-white md:py-[4.5rem]`}>
      <div className={wrap}>
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/50">
          <Link href="/" className="hover:text-primary-light">Home</Link>
          {crumbs.map(([h, l]) => <span key={l}> / {h ? <Link href={h} className="hover:text-primary-light">{l}</Link> : l}</span>)}
        </nav>
        <h1 className={`${h1} !text-[clamp(2.2rem,4.6vw,3.6rem)]`}>{title}</h1>
        {text && <p className="mt-4 max-w-[52ch] text-lg text-white/70">{text}</p>}
      </div>
    </section>
  );
}
