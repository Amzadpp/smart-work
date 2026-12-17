'use client';
import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { products } from '@/lib/site';
import { photos } from '@/lib/gallery';
import { card } from '@/lib/ui';

const tabs = [{ slug: 'all', name: 'All', count: photos.length }, ...products.map((p) => ({ slug: p.slug, name: p.name, count: p.count }))];
const nameOf = (slug) => products.find((p) => p.slug === slug)?.name;
const arrow = 'absolute top-1/2 z-10 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl text-white backdrop-blur hover:bg-primary hover:text-on-primary';

export default function GalleryTabs({ initial = 'all' }) {
  const [cat, setCat] = useState(tabs.some((t) => t.slug === initial) ? initial : 'all');
  const [open, setOpen] = useState(null);
  const list = cat === 'all' ? photos : photos.filter((p) => p.cat === cat);

  const pick = (slug) => {
    setCat(slug);
    window.history.replaceState(null, '', slug === 'all' ? '/gallery' : `/gallery?cat=${slug}`);
  };
  const step = useCallback((d) => setOpen((i) => (i === null ? null : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, step]);

  const cur = open !== null ? list[open] : null;
  return (
    <div>
      <div role="tablist" aria-label="Gallery categories" className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-3 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {tabs.map((t) => (
          <button key={t.slug} role="tab" aria-selected={cat === t.slug} onClick={() => pick(t.slug)}
            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-5 py-2.5 text-[.95rem] font-semibold transition ${cat === t.slug ? 'border-transparent bg-primary text-on-primary shadow-lg shadow-primary/30' : 'border-line2 bg-surface hover:border-primary'}`}>
            {t.name} <span className={cat === t.slug ? 'opacity-70' : 'text-muted'}>{t.count}</span>
          </button>
        ))}
      </div>

      <ul role="tabpanel" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p, i) => (
          <li key={p.src}>
            <button onClick={() => setOpen(i)} aria-label={`Open ${p.title}`} className={`${card} group block w-full cursor-pointer overflow-hidden text-left transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-black/15`}>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={p.src} alt={`${p.title} by Smart Work Office Solution`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-primary-ink">{nameOf(p.cat)}</p>
                <h3 className="mt-1 font-display text-base font-bold leading-snug">{p.title}</h3>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {cur && (
        <div role="dialog" aria-modal="true" aria-label={cur.title} onClick={() => setOpen(null)} className="fixed inset-0 z-50 grid place-items-center bg-night/95 p-4">
          <button aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-white/10 px-4 py-2 font-semibold text-white backdrop-blur hover:bg-primary hover:text-on-primary">Close</button>
          <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className={`${arrow} left-3`}>‹</button>
          <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className={`${arrow} right-3`}>›</button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-full text-center">
            <Image src={cur.src} alt={cur.title} width={cur.w} height={cur.h} sizes="90vw" className="mx-auto h-auto max-h-[80vh] w-auto max-w-full rounded-xl object-contain" />
            <figcaption className="mt-4 text-white"><b className="font-display">{cur.title}</b> <span className="text-white/60">· {nameOf(cur.cat)} · {open + 1}/{list.length}</span></figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
