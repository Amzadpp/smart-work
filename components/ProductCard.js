import Link from 'next/link';
import Image from 'next/image';
import { photoOf } from '@/lib/photo';
import { card, h3, plinth } from '@/lib/ui';

export default function ProductCard({ p, priority = false }) {
  const photo = photoOf(p);
  return (
    <li className={`${card} overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-2xl hover:shadow-black/20`}>
      <Link href={`/products/${p.slug}`} className="block">
        <div className={photo ? '' : `${plinth} px-4 pb-1 pt-5`}>
          <Image src={photo || p.image} alt={`${p.name} by Smart Work Office Solution`} width={600} height={450} unoptimized={!photo} priority={priority}
            className={photo ? 'aspect-[4/3] w-full object-cover' : ''} />
        </div>
        <div className="px-6 pb-7 pt-5">
          <h3 className={h3}>{p.name}</h3>
          <p className="mt-1.5 text-[.96rem] text-slate-600 dark:text-slate-400">{p.short}</p>
          <span className="mt-4 inline-block border-b-2 border-gold font-bold">View details</span>
        </div>
      </Link>
    </li>
  );
}
