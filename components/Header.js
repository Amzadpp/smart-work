'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import { wrap, btn } from '@/lib/ui';

const links = [['/', 'Home'], ['/products', 'Products'], ['/about', 'About us'], ['/contact', 'Contact']];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h) => (h === '/' ? path === '/' : path.startsWith(h));
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 shadow-[0_1px_0_rgba(232,174,42,.35)] backdrop-blur-md dark:border-white/10 dark:bg-night/90">
      <div className={`${wrap} flex h-[74px] items-center justify-between`}>
        <Link href="/" aria-label="Smart Work Office Solution home" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <Image
            src="/logo.webp"
            alt="Smart Work Office Solution"
            width={180}
            height={56}
            priority
            className="h-[52px] w-auto object-contain"
          />
        </Link>
        <nav
          id="nav"
          aria-label="Main"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-[74px] flex-col items-start gap-4 border-b border-slate-200 bg-white p-6 md:static md:ml-auto md:mr-5 md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 dark:border-white/10 dark:bg-night md:dark:bg-transparent`}
        >
          {links.map(([h, l]) => (
            <Link key={h} href={h} aria-current={active(h) ? 'page' : undefined} onClick={() => setOpen(false)}
              className="border-b-2 border-transparent py-1 text-[.96rem] font-semibold hover:border-gold aria-[current=page]:border-gold">{l}</Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className={`${btn} !px-5 !py-2 text-sm`}>Get a quote</Link>
        </nav>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <button aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}
            className="rounded-full bg-gold px-4 py-2 font-semibold text-[#111] md:hidden">{open ? 'Close' : 'Menu'}</button>
        </div>
      </div>
    </header>
  );
}