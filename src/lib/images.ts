import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<ImageMetadata>(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp}',
  { eager: true, import: 'default' }
);

const imageMap = new Map<string, ImageMetadata>();
for (const [key, meta] of Object.entries(modules)) {
  const publicPath = key.replace('/src/assets', '');
  imageMap.set(publicPath, meta);
}

export function img(path: string): ImageMetadata {
  const meta = imageMap.get(path);
  if (!meta) {
    throw new Error(`이미지를 찾을 수 없습니다: ${path}`);
  }
  return meta;
}
