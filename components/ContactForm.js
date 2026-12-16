'use client';
import { useState } from 'react';
import { site, products } from '@/lib/site';
import { btn } from '@/lib/ui';

const field = 'w-full rounded-xl border-[1.5px] border-slate-300 bg-slate-50 px-4 py-3 text-ink outline-none focus:border-gold focus:ring-4 focus:ring-gold/25 dark:border-white/20 dark:bg-night dark:text-slate-100';
const label = 'grid gap-1.5 text-[.95rem] font-semibold';

export default function ContactForm({ initial = '' }) {
  const [note, setNote] = useState('');
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Hello ${site.name},\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nLooking for: ${f.get('product')}\nDetails: ${f.get('message')}`;
    if (site.phone) {
      window.open(`https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      setNote('Opening WhatsApp with your enquiry.');
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Furniture enquiry')}&body=${encodeURIComponent(msg)}`;
    } else {
      setNote('Enquiry is not connected yet. Add a phone or email in lib/site.js.');
    }
  }
  return (
    <form className="grid gap-4" onSubmit={submit}>
      <label className={label}>Your name<input className={field} name="name" required autoComplete="name" /></label>
      <label className={label}>Phone number<input className={field} name="phone" type="tel" required autoComplete="tel" /></label>
      <label className={label}>What do you need?
        <select className={field} name="product" defaultValue={initial}>
          <option value="">Not sure yet</option>
          {products.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
          <option value="Complete office fit-out">Complete office fit-out</option>
        </select>
      </label>
      <label className={label}>Room size and details<textarea className={field} name="message" rows="4" placeholder="Example: 12 x 15 ft cabin, 1 table, 2 visitor chairs" /></label>
      <button className={`${btn} justify-self-start`} type="submit">Send enquiry</button>
      {note && <p role="status" className="font-semibold text-gold-deep dark:text-gold">{note}</p>}
    </form>
  );
}
