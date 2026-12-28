// Fuente RSS del blog, escrita a mano para no sumar dependencias
import type { APIRoute } from "astro";
import { getPosts } from "../lib/blog";

const xml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async ({ site }) => {
  const items = (await getPosts())
    .map((p) => {
      const url = new URL(`/${p.id}/`, site).toString();
      return `<item><title>${xml(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${xml(p.data.description)}</description></item>`;
    })
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Blog de Néstor Horacio Díaz</title><link>${new URL("/blog/", site)}</link><description>Diseño web, WordPress, Astro e Inteligencia Artificial.</description><language>es-UY</language>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
};
