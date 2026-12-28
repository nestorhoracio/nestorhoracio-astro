import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

export const getPosts = async (): Promise<Post[]> =>
  (await getCollection("blog")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

// Lectura a 200 palabras por minuto, sin contar etiquetas HTML
export const readingMinutes = (post: Post) =>
  Math.max(1, Math.round((post.body ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200));

// timeZone UTC: la fecha del frontmatter no trae hora y en Uruguay caería un día antes
export const fechaLarga = (date: Date) =>
  new Intl.DateTimeFormat("es-UY", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);

export const categoria = (nombre: string) => nombre.charAt(0).toUpperCase() + nombre.slice(1);
