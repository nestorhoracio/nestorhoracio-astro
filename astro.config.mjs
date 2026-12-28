// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';

// El JPG del feed recién existe al terminar el build: ahí se anota su peso
/** @type {import('astro').AstroIntegration} */
const pesoEnRss = {
  name: 'peso-en-rss',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const feed = new URL('rss.xml', dir);
      const xml = readFileSync(feed, 'utf-8').replace(
        /url="https:\/\/nestorhoracio\.com\/([^"]+)" type="image\/jpeg" length="0"/g,
        (m, ruta) => m.replace('length="0"', `length="${statSync(new URL(ruta, dir)).size}"`),
      );
      writeFileSync(feed, xml);
    },
  },
};

// https://astro.build/config
export default defineConfig({
  // Los permalinks reales de WP (verificados vía REST API) terminan en "/"
  // (ej. /barraca-hefesto/, /como-protejo-y-acelero-los-sitios-web/) — para
  // no romper URLs indexadas al migrar. Ver CLAUDE.md.
  site: 'https://nestorhoracio.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // lastmod solo donde la fecha es real: los artículos del blog usan la
      // fecha de su frontmatter. El resto no lleva lastmod (una fecha de build
      // igual para todo haría que Google lo ignore).
      serialize(item) {
        const m = item.url.match(/^https:\/\/nestorhoracio\.com\/([^/]+)\/$/);
        if (m) {
          const f = `./src/content/blog/${m[1]}.md`;
          if (existsSync(f)) {
            const d = readFileSync(f, 'utf-8').match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
            if (d) item.lastmod = new Date(d[1]).toISOString();
          }
        }
        return item;
      },
    }),
    pesoEnRss,
  ],
  // assetsInlineLimit: 0 fuerza que Astro/Vite externalicen scripts y CSS
  // chicos en vez de embeberlos como <style>/<script> inline en el HTML.
  // El CSP de public/.htaccess es "default-src 'self'" (sin 'unsafe-inline'),
  // así que cualquier <style>/<script> inline queda bloqueado por el
  // navegador -- pasó de verdad en producción (Header.astro se embebía
  // inline en las 19 páginas). Ver CLAUDE.md.
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
