---
title: "Jesús es el Camino"
seoTitle: "Migración de WordPress a Astro para el sitio de una iglesia"
summary: "Sitio de iglesia con podcast semanal, pasado de WordPress a Astro sin perder sus direcciones."
liveUrl: "https://jesuseselcamino.uy/"
stack: "Astro · Content Collections · Cloudflare Pages · Web3Forms · Google Analytics 4 · YouVersion Platform"
order: 5
cover: "./jesus-es-el-camino.jpg"
mobile: "./jesus-es-el-camino-celular.jpg"
---

<p>Sitio web completo para una iglesia evangélica de Paso de los Toros, Uruguay. Lo llevé en dos etapas: primero de Divi a WordPress con tema propio, y después de WordPress a Astro, que es como funciona hoy.</p>

<h2>El proyecto</h2>

<p>La iglesia tenía un sitio con años de contenido acumulado: páginas, galería y un episodio de podcast nuevo cada semana. Los posts semanales tenían siempre la misma estructura y solo cambiaban unos pocos datos, así que un WordPress completo era más de lo necesario. El objetivo fue abaratar el hosting y el mantenimiento sin cortar esa publicación semanal.</p>

<h2>La solución</h2>

<h3>Migración a Astro con las mismas URLs</h3>
<p>Extraje el contenido por la API REST de WordPress y rearmé el sitio en Astro, conservando las direcciones de las páginas y de los episodios para cuidar lo que ya estaba en Google.</p>

<h3>Una sola plantilla para el podcast</h3>
<p>Cada episodio es un archivo con sus enlaces de Spotify, YouTube o Facebook, el resumen y la portada. La plantilla arma el resto, incluido el texto de los pasajes bíblicos citados, que se trae desde YouVersion.</p>

<h3>SEO y medición</h3>
<p>Títulos y descripciones por página, sitemap, datos estructurados de iglesia y de episodio, y Google Analytics 4 que se carga solo si la persona acepta las cookies.</p>

<h3>Publicación automática</h3>
<p>El sitio se aloja en Cloudflare Pages y se publica solo con cada cambio en el repositorio, sin servidor ni plugins que actualizar.</p>

<h3>El resultado</h3>
<p>En PageSpeed el rendimiento en móvil pasó de 76, cuando estaba en WordPress, a 98 en Astro (100 en escritorio), con 100 en prácticas recomendadas y en SEO. Medición del 15 de diciembre de 2026.</p>

<h2>La etapa anterior en WordPress</h2>

<p>Antes de pasar a Astro, saqué el sitio de Divi: construí un tema FSE a medida, 12 bloques Gutenberg propios y un plugin que migró 58 posts al formato nativo de WordPress. Cómo fue el paso siguiente lo cuento en <a href="/migrar-wordpress-a-astro/">cómo migro un sitio de WordPress a Astro</a>.</p>

<h2>Para seguir</h2>

<p>El paso a paso está en <a href="/migrar-wordpress-a-astro/">cómo migro un sitio de WordPress a Astro</a>. Si querés hacer lo mismo con el tuyo, mirá el servicio de <a href="/migracion-wordpress-astro/">migración de WordPress a Astro</a>.</p>
