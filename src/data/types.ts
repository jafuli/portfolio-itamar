import type { ImageMetadata } from 'astro';

/** An image with required alt text, for slots outside the content collections. */
export interface Figure {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}
