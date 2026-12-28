import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

// Imagen para compartir: JPG porque Instagram no acepta WebP
export const getOgImage = (cover: ImageMetadata) =>
  getImage({ src: cover, width: 1200, height: 630, format: "jpg", quality: 80 });
