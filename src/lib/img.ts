import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/img/**/*.jpg', { eager: true });

/** Resolve a path like "photos/2-3.jpg" to Astro image metadata (build fails loudly on typos). */
export function img(path: string): ImageMetadata {
  const hit = files[`/src/assets/img/${path}`];
  if (!hit) throw new Error(`Missing image: ${path}`);
  return hit.default;
}

export const isTall = (path: string) => {
  const m = img(path);
  return m.height > m.width * 1.05;
};
