---
title: "Cómo migro un sitio de WordPress a Astro sin perder el contenido ni las URLs"
date: 2026-12-15
category: "diseño web"
description: "Migrar de WordPress a Astro paso a paso: contenido, URLs, formularios y SEO. Con dos casos reales, Jesús es el Camino y este mismo sitio."
cover: "./migrar-wordpress-a-astro.png"
---

<p>Migrar de WordPress a Astro puede dejar un sitio más rápido y con menos cosas que mantener. Hecho a las apuradas, también puede borrar años de posicionamiento en Google. Esta es la forma en que lo hago, con dos casos reales: <strong>jesuseselcamino.uy</strong>, el sitio de una comunidad cristiana, y <strong>este mismo sitio</strong>, que estaba en WordPress con Divi.</p>

<h2>Primero: ¿conviene migrar?</h2>

<p>No siempre. En Jesús es el Camino se publica un post por semana y todos tienen la misma estructura: cambian unos pocos datos. Para eso, un WordPress completo era más de lo necesario. Si en cambio tenés una tienda con pedidos o varias personas editando a diario, probablemente te convenga quedarte en WordPress. Lo desarrollo en <a href="/wordpress-o-astro-para-agencias/">WordPress o Astro: cuál conviene</a>.</p>

<h2>1. Inventario antes de tocar nada</h2>

<p>Lista de páginas, posts, imágenes, formularios, scripts de medición y, sobre todo, URLs. También reviso qué páginas reciben visitas en Search Console. Acá aparecen las sorpresas: en mi sitio había una página de portfolio a medio escribir que no estaba enlazada desde ningún lado, y una política de privacidad publicada pero vacía.</p>

<h2>2. Sacar el contenido</h2>

<p>WordPress tiene una API REST, así que el contenido se puede extraer con un script. El detalle está en los constructores visuales: con Divi, lo que devuelve la API no es HTML limpio, viene mezclado con shortcodes y contenedores. Hay que limpiarlo, y revisar a mano lo que tiene maquetación propia.</p>

<p>En el camino también se arreglan errores viejos. En este sitio, cuatro artículos tenían las listas numeradas rotas desde WordPress: se veían 1, 1, 1, 1 en lugar de 1, 2, 3, 4.</p>

<h2>3. Mantener las URLs</h2>

<p>Es el paso que más cuida el SEO. Si una página se llamaba <code>/barraca-hefesto/</code>, se sigue llamando así, con la misma barra final. Lo que cambia de dirección o desaparece se revisa uno por uno y, si tiene un reemplazo, lleva una redirección 301.</p>

<h2>4. Decidir dónde vive lo que antes hacía un plugin</h2>

<ul>
<li><strong>Formulario de contacto:</strong> en mi sitio es un script PHP chico que envía el correo con un servicio transaccional.</li>
<li><strong>Analítica:</strong> Google Analytics 4 cargado desde el propio código, con consentimiento de cookies donde corresponde.</li>
<li><strong>SEO:</strong> títulos, descripciones, sitemap y datos estructurados generados por Astro.</li>
<li><strong>Redirecciones, HTTPS y página 404:</strong> configurados en el servidor.</li>
</ul>

<h2>5. Elegir hosting y automatizar la publicación</h2>

<p>Un sitio Astro estático se puede alojar en casi cualquier lado. Jesús es el Camino se sirve desde Cloudflare. Este sitio sigue en un hosting compartido sin Node.js: GitHub Actions lo compila y sube el resultado por FTP. No hizo falta contratar otro servidor.</p>

<h2>6. Publicar y vigilar</h2>

<p>Después de publicar reviso en producción, no solo en mi máquina: formulario, redirecciones, caché, medición y que ningún recurso esté bloqueado. Después, sitemap en Search Console, pedido de indexación de las páginas importantes y unas semanas mirando errores 404.</p>

<h2>Checklist corto</h2>

<ol>
<li>Lista completa de URLs actuales.</li>
<li>Copia de seguridad del WordPress, archivos y base de datos.</li>
<li>Contenido extraído y revisado.</li>
<li>Mismas URLs, o redirecciones 301 donde cambian.</li>
<li>Formularios probados con un envío real.</li>
<li>Títulos, descripciones, sitemap y robots.txt.</li>
<li>Medición funcionando.</li>
<li>Search Console revisado durante el primer mes.</li>
</ol>

<h2>¿Tenés un WordPress que te pesa?</h2>

<p>Más sobre el servicio: <a href="/migracion-wordpress-astro/">migración de WordPress a Astro</a>.</p>

<p><a href="/contacto/">Pasame la dirección</a> y te digo si conviene migrarlo o si alcanza con optimizarlo. Si sos una agencia y el sitio es de un cliente tuyo, también lo hago <a href="/marca-blanca/">en marca blanca</a>.</p>
