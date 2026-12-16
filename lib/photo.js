import fs from 'fs';
import path from 'path';
// Agar public/images/photos/<slug>.jpg maujood hai to wahi photo dikhegi, warna illustration.
export function photoOf(p) {
  const f = `/images/photos/${p.slug}.jpg`;
  return fs.existsSync(path.join(process.cwd(), 'public', f)) ? f : null;
}
