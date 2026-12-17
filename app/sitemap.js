import { site, products } from '@/lib/site';
export default function sitemap() {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/products`, lastModified: now, priority: 0.9 },
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}`, lastModified: now, priority: 0.8 })),
    { url: `${site.url}/gallery`, lastModified: now, priority: 0.8 },
    { url: `${site.url}/about`, lastModified: now, priority: 0.5 },
    { url: `${site.url}/contact`, lastModified: now, priority: 0.7 },
  ];
}
