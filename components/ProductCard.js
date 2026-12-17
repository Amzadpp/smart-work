import Link from 'next/link';
import Image from 'next/image';
import { card, h3 } from '@/lib/ui';

export default function ProductCard({ p, priority = false }) {
  return (
    <li className={`${card} group overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-2xl hover:shadow-black/20`}>
      <Link href={`/products/${p.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src={p.image} alt={`${p.name} by Smart Work Office Solution`} fill priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute left-3 top-3 rounded-full bg-night/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{p.count} designs</span>
        </div>
        <div className="px-6 pb-7 pt-5">
          <h3 className={h3}>{p.name}</h3>
          <p className="mt-1.5 text-[.96rem] text-muted">{p.short}</p>
          <span className="mt-4 inline-block border-b-2 border-primary font-bold">View details</span>
        </div>
      </Link>
    </li>
  );
}
