'use client';
import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { galleryTabs, photos } from '@/lib/gallery';
import { card } from '@/lib/ui';

const interiorTabs = galleryTabs.find((tab) => tab.slug === 'interior')?.tabs ?? [];
const tabs = galleryTabs.map((tab) => ({
  ...tab,
  count: tab.slug === 'all'
    ? photos.length
    : tab.slug === 'interior'
      ? interiorTabs.reduce((total, child) => total + photos.filter((photo) => photo.cat === child.slug).length, 0)
      : photos.filter((photo) => photo.cat === tab.slug).length,
}));
const nameOf = (slug) => {
  const tab = galleryTabs.find((item) => item.slug === slug)
    ?? interiorTabs.find((item) => item.slug === slug);
  return tab?.name;
};
const arrow = 'absolute top-1/2 z-10 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl text-white backdrop-blur hover:bg-primary hover:text-on-primary';

const resolveInitial = (initial, subcat) => {
  if (initial === 'interior') {
    return {
      cat: 'interior',
      subcat: interiorTabs.some((tab) => tab.slug === subcat) ? subcat : interiorTabs[0]?.slug,
    };
  }
  if (interiorTabs.some((tab) => tab.slug === initial)) {
    return { cat: 'interior', subcat: initial };
  }
  return {
    cat: tabs.some((tab) => tab.slug === initial) ? initial : 'all',
    subcat: null,
  };
};

export default function GalleryTabs({ initial = 'all', initialSubcat = null }) {
  const [selection, setSelection] = useState(() => resolveInitial(initial, initialSubcat));
  const [open, setOpen] = useState(null);
  const { cat, subcat } = selection;
  const list = cat === 'all'
    ? photos
    : photos.filter((photo) => photo.cat === (cat === 'interior' ? subcat : cat));

  const pick = (slug) => {
    const next = resolveInitial(slug, null);
    setSelection(next);
    setOpen(null);
    window.history.replaceState(
      null,
      '',
      slug === 'all'
        ? '/gallery'
        : slug === 'interior'
          ? `/gallery?cat=interior&subcat=${next.subcat}`
          : `/gallery?cat=${slug}`,
    );
  };
  const pickInterior = (slug) => {
    setSelection({ cat: 'interior', subcat: slug });
    setOpen(null);
    window.history.replaceState(null, '', `/gallery?cat=interior&subcat=${slug}`);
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

      {cat === 'interior' && (
        <div role="tablist" aria-label="Interior categories" className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-3 pt-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
          {interiorTabs.map((tab) => (
            <button key={tab.slug} role="tab" aria-selected={subcat === tab.slug} onClick={() => pickInterior(tab.slug)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${subcat === tab.slug ? 'border-primary bg-primary/10 text-primary-ink' : 'border-line2 bg-surface hover:border-primary'}`}>
              {tab.name} <span className={subcat === tab.slug ? 'opacity-70' : 'text-muted'}>{photos.filter((photo) => photo.cat === tab.slug).length}</span>
            </button>
          ))}
        </div>
      )}

      {list.length > 0 ? (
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
      ) : (
        <div role="tabpanel" className={`${card} mt-8 p-8 text-center text-muted`}>
          Photos for this category will be added soon.
        </div>
      )}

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
