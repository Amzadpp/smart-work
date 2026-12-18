import PageHero from '@/components/PageHero';
import GalleryTabs from '@/components/GalleryTabs';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { site } from '@/lib/site';
import { photos } from '@/lib/gallery';
import { wrap, sec } from '@/lib/ui';

export const metadata = {
  title: 'Gallery',
  description: 'Browse modular kitchens, TV units, wardrobes, wooden partitions, aluminium and glass work, iron and steel work and hospital surgical parts by Smart Work Office Solution.',
  alternates: { canonical: '/gallery' },
};

export default async function Gallery({ searchParams }) {
  const sp = await searchParams;
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ImageGallery', name: `${site.name} gallery`, url: `${site.url}/gallery`,
        image: photos.map((p) => ({ '@type': 'ImageObject', contentUrl: `${site.url}${p.src}`, name: p.title })) }} />
      <PageHero title="Our work" text="Choose a category to see designs. Tap any photo to view it larger." crumbs={[[null, 'Gallery']]} />
      <section className={sec}>
        <div className={wrap}>
          <GalleryTabs
            initial={typeof sp?.cat === 'string' ? sp.cat : 'all'}
            initialSubcat={typeof sp?.subcat === 'string' ? sp.subcat : null}
          />
        </div>
      </section>
      <CtaBand title="Liked a design?" text="Send us the photo and your room size. We will quote it made to fit." />
    </>
  );
}
