# CLAUDE.md — nestorhoracio-astro

## Qué es este proyecto

Migración de **nestorhoracio.com** (portfolio/sitio profesional de Néstor Horacio, desarrollador web freelance en Uruguay), de WordPress (Divi) a Astro. A diferencia de [jesuseselcamino-astro](../jesuseselcamino-astro) (que deployea en Cloudflare Pages), este sitio se aloja en **HostGator** (hosting compartido ya contratado por 2 años), sin WordPress.

Objetivo: velocidad de carga y SEO técnico — y de paso, es el propio caso de estudio del developer (el sitio que vende sus servicios de migración a Astro, migrado a Astro).

## Stack

- Astro (Content Collections, glob loader) — sin Tailwind, CSS con custom properties.
- `astro:assets` para imágenes.
- `@astrojs/sitemap`.
- Formulario de contacto: script PHP propio alojado en HostGator (no Web3Forms — decisión explícita del usuario, ver ROADMAP.md sesión 2026-08-17).
- Deploy: GitHub Actions → build → sube `dist/` por FTP/SFTP a HostGator. El hosting es compartido básico (sin SSH, sin Git Version Control, sin Node.js en el servidor — confirmado por el usuario), así que el build **no puede correr en HostGator**: corre en el runner de GitHub y solo se sube el output estático.

## Modo de trabajo

- Claude Code propone; NH revisa y aprueba antes de aplicar. Diffs chicos y explicados por
  sobre reescrituras grandes. Si una tarea toca muchos archivos, plantear el plan y esperar OK.
- Español rioplatense en contenido y documentación. Nombres de archivo en minúsculas, con
  guiones, sin acentos.
- Las decisiones de negocio o de cliente se preguntan, no se deducen.
- Lo que está en "No tocar sin avisar" es intencional aunque parezca un error.

### Arranque de sesión

1. Leer ROADMAP.md → Estado actual y Próximo.
2. Leer las secciones Gotchas y No tocar sin avisar de este archivo.
3. `git status` y `git log --oneline -5`.
4. Decir en una frase dónde está el proyecto y qué se propone hacer. Esperar confirmación
   antes de escribir código.

Si el ROADMAP contradice el código, **gana el código**: avisar la discrepancia y corregir el
ROADMAP en el cierre.

### Cierre de sesión

1. ROADMAP.md: actualizar Estado actual, agregar entrada fechada en Hecho
   (`### AAAA-MM-DD — Título corto`), mover lo resuelto fuera de En curso / Próximo.
2. Gotcha nuevo descubierto → agregarlo acá con su evidencia (síntoma → causa → cómo se
   confirmó → patrón correcto → fecha).
3. Cambió cómo funciona algo → actualizar la sección correspondiente del README.
4. Lo que quedó a medias va a En curso, con qué falta exactamente.
5. Proponer el mensaje de commit. No commitear sin OK.

### Higiene de la documentación

El ROADMAP es un changelog resumido, no una bitácora: el detalle de *cómo funciona* migra al
README y en el ROADMAP queda el titular. Al pasar de ~150 líneas de changelog, condensar los
meses viejos en un párrafo y conservar completo el último trimestre.

## Fuente de verdad del contenido a migrar

`nestorhoracio.com` tiene la REST API de WordPress abierta y sin bloqueos (a diferencia de jesuseselcamino.uy no hace falta User-Agent especial, aunque el script lo manda igual por las dudas). Relevado el 2026-08-17:

- **Blog**: 8 posts reales (la categoría "Uncategorized" con count 0 no aporta nada; los conteos de 6+3 que muestra `/wp-json/wp/v2/categories` no coinciden 1:1 con `/wp-json/wp/v2/posts` porque un post puede tener dos categorías — confirmar si hace falta exactitud). Categorías reales: **diseño web** (slug `diseno-web`) e **IA y Desarrollo web** (slug `ia-y-desarrollo-web`).
- **Páginas** (`/wp-json/wp/v2/pages`): Inicio, Portfolio (hub, no se usa — ver "Arquitectura real" abajo), 5 páginas de proyecto en WP (Barraca Hefesto, 252 Plaza, Santa Isabel FM, Mimosos, Jesús es el Camino), Servicios, Sobre Mí (estas dos últimas resultaron ser anclas del home, no páginas reales — ver abajo), Blog (hub), Política de Privacidad. Ya migradas todas las que correspondía migrar.

## Gotchas / hallazgos técnicos

- **El sitio está armado con Divi, y `content.rendered` de la REST API NO trae HTML final.** Esto es la diferencia más importante con jesuseselcamino-astro (que sí traía HTML limpio). Hay dos formatos de contenido crudo, según cuándo/cómo se escribió cada pieza:
  1. **Shortcodes de Divi sin procesar**: `[et_pb_section ...][et_pb_row ...][et_pb_column ...][et_pb_text ...]<p>...</p>[/et_pb_text]...`. Las 5 páginas de portfolio y las páginas fijas de WP (Inicio, etc.) las tienen así — todas construidas con el Divi Visual Builder clásico.
  2. **HTML ya renderizado por Divi pero con toda la sopa de `<div class="et_pb_section ...">` de por medio** (sin corchetes). Lo tienen algunos posts del blog.
  3. Un tercer grupo de posts (los 3 más "técnicos", sobre Divi/CPT) están escritos en **Gutenberg puro**, HTML limpio de entrada — no necesitan limpieza.
  - `scripts/fetch-wp-content.mjs` tiene una función `cleanDivi()` que destripa los tres casos con regex (no es un parser real de shortcodes: tira los wrappers estructurales — section/row/column/text/div — y convierte `et_pb_image`/`et_pb_button` a `<img>`/`<a>`). Funciona bien para los 8 posts del blog. Las 6 páginas de portfolio (y Home) **no se migraron con el script** — se maquetaron a mano en Astro usando el contenido real (de la REST API para las páginas de proyecto, del HTML en vivo para Home — ver "Arquitectura real" abajo) como referencia, porque además tienen layout propio (columnas, imagen al lado de botón) que no tiene sentido reconstruir a partir del shortcode limpio.
  - Las comillas dentro de los atributos de shortcode a veces vienen texturizadas por WP (`&#8220;`/`&#8221;` en vez de `"`) — `cleanDivi()` las normaliza antes de parsear atributos.
- **Algunos posts del blog no tienen imagen destacada** (featured_media: 0) ni imágenes en el cuerpo (son artículos de solo texto: `salto-de-ancla`, `ia-asistente-profesional`, `cpt-vs-modulos-manuales`). Por eso `cover` es **opcional** en el schema de `blog` (a diferencia de jesuseselcamino-astro, donde `cover` es obligatorio en podcast/ninos). El post `95-en-pagespeed-movil` no tenía featured image pero sí 3 imágenes en el cuerpo — el script usa la primera como cover y **no** las saca del cuerpo (son contenido real, capturas de PageSpeed, no un embed a deduplicar).
- **Permalinks reales terminan en `/`** (confirmado vía REST API, ej. `/barraca-hefesto/`, `/como-protejo-y-acelero-los-sitios-web/`) → `trailingSlash: 'always'` en `astro.config.mjs`, igual que jesuseselcamino-astro.
- **4 de los 8 posts del blog tenían un bug de WordPress preexistente** (resuelto a mano el 2026-08-17, sesión 6): cada `<li>` venía envuelto en su propio `<ol>`/`<ul>` **duplicado** (`<ol><ol><li>...</li></ol></ol>`) y además **no continuo** — una lista de 4 pasos eran 4 `<ol start="1">` separados en vez de un solo `<ol>` con 4 `<li>`, así que se veía "1. ... 1. ... 1. ... 1." en vez de "1. 2. 3. 4.". No era algo que introdujo el script de limpieza, venía así del contenido original (bug de conversión de bloques de WordPress). Se arregló con un script de una sola vez (colapsar aperturas/cierres duplicados, después fusionar listas del mismo tipo separadas solo por una línea en blanco) — no quedó como parte de `fetch-wp-content.mjs` porque es específico de estos 4 posts ya migrados, no algo que vaya a repetirse.
- **Build local en Windows sin CSS según la letra de unidad** (2026-11-25). Síntoma: `npm run build` termina sin errores, pero `dist/` no tiene ningún `.css` ni `<link rel="stylesheet">`. Causa probable: la ruta de trabajo con `f:\` en minúscula. Cómo se confirmó: mismo código, compilado desde `f:\` salió sin CSS y desde `F:\` generó los 5 archivos. Patrón correcto: compilar desde `F:\...` (`Set-Location "F:\..."`) y, antes de probar `dist/`, comprobar que exista `dist/_astro/*.css`. El deploy compila en GitHub Actions, no en esta máquina.
- **Hosting sin SSH/Git/Node** (confirmado por el usuario el 2026-08-17): el deploy tiene que ser GitHub Actions + FTP, no hay alternativa server-side.

## Arquitectura real del sitio (relevado 2026-08-17, vía HTML en vivo, no REST API)

**Home (`/`) es un one-pager real**, no hay páginas separadas para Portfolio/Servicios/Sobre Mí:
- Hero (oscuro, rediseño del 2026-12-28): foto redonda chica con el nombre + H1 "Diseño web y tiendas online desde Uruguay" + tagline + párrafo + botones + enlaces a `#tiendas-online` y `/marca-blanca/`, con los proyectos rotando en una ventana de navegador (`Stage.astro`, con pausa). Ya no lleva la fila de tecnologías.
- Orden de secciones desde el 2026-12-28: `#portfolio`, `#diseno-web`, `#tiendas-online`, `#como-trabajo`, `#preguntas-frecuentes`, `#sobre-mi`, "Últimos artículos" y `#consulta` (armador de consulta por WhatsApp, `Consulta.astro`).
- `#como-trabajo` (4 pasos) y `#preguntas-frecuentes`: agregadas el 2026-12-25, van entre Servicios y Sobre Mí, sin `faqSchema` a propósito.
- `#tiendas-online` (agregada 2026-12-26): énfasis en WooCommerce, entre Servicios y "Cómo trabajo", con enlace en el hero. No tiene ítem en el menú. Muestra la tienda demo (`tienda.nestorhoracio.com`, captura en `src/assets/tienda-demo.jpg`). Sin precios ni casos de clientes: no hay tienda real de cliente para mostrar. Si el demo pasara a cobrar de verdad o perdiera el aviso de pagos de prueba, hay que revisar este bloque.
- `#portfolio` ("Mi trabajo"): grid de cards (screenshot + título + bajada corta), cada una linkeando a su página de detalle (`/barraca-hefesto/`, `/mimosos/`, `/jesus-es-el-camino/`, `/atalaias-rou/`, `/digital-key/` — permalinks planos, sin prefijo). **252 Plaza y Santa Isabel FM se sacaron del portfolio el 2026-11-22** (proyectos no aprobados, decisión del usuario) — existían en el WP original pero no se vuelven a agregar. **Atalaias Rou no está en el sitio WP original** — se agregó a pedido del usuario (sesión 3, ver ROADMAP.md), es un proyecto real en `f:/proyecto astro abril 2026/atalaias-rou` con deploy temporal en Netlify. El resto de la collection `portfolio` sí viene 1:1 del sitio real.
- `#diseno-web` ("Lo que puedo hacer por tu negocio" — el link de nav dice "Servicios" pero el copy real dice otra cosa): 5 bloques de servicio (incluye tiendas online con WooCommerce; `tienda.nestorhoracio.com` es la tienda demo: desde el 2026-12-26 se enlaza en `#tiendas-online`, siempre presentada como demo con pagos de prueba; no va al portfolio de proyectos reales) + "¿Por qué trabajar conmigo?".
- `#sobre-mi` ("Sobre MI"): foto (`src/assets/nestor-horacio.webp`, desde 2026-12-26) + bio, sin subsecciones (se sacaron el 2026-12-28). La misma foto va en el hero y en `/marca-blanca/`.
- Footer: social follow (Facebook/Instagram/WhatsApp), link a Blog, copyright.

**IMPORTANTE — la página WP `/portfolio/` NO se usa.** El nav real linkea "Portfolio" a `#portfolio` (ancla en el home), no a `/portfolio/`. La página `/portfolio/` existe en WordPress pero tiene contenido de borrador/staging sin relación (casos de estudio genéricos de "Climatización", "Inmobiliaria" — parece ser un sales page a medio escribir, no publicado ni linkeado desde ningún lado). **No migrar esa página** — no hace falta un hub de portfolio, las 5 cards viven en el home.

**Política de Privacidad está vacía en el sitio real** (confirmado tanto por REST API como por el HTML en vivo — no hay contenido entre el nav y el footer). Hay que escribirla de cero — no inventar el texto legal sin que el usuario lo revise/apruebe.

Permalinks reales confirmados: blog y portfolio son **planos**, sin prefijo (`/mi-post/`, `/mi-proyecto/`), salvo el hub `/blog/`. Mismo patrón que jesuseselcamino-astro: un solo `src/pages/[slug].astro` sirviendo ambas collections.

## Diseño

Relevado el 2026-08-17 a partir de capturas de pantalla (desktop + mobile devtools) y de `functions.php`/`style.css`/`dark-mode.js`/`menu-scroll.js` del child theme real (el usuario los bajó de cPanel a la raíz del proyecto, se leyeron y se descartaron — no quedan en el repo). Todo lo de acá ya está portado y construido; queda como referencia de dónde salió cada decisión de diseño.

- **Tipografía**: Blinker (Google Font, self-hosted, pesos 400/600) — en `public/fonts/` + `@font-face` en `global.css`, con preload del peso regular en `Layout.astro` (igual que hacía el theme original).
- **Logo**: isotipo circular NH. Dos variantes según modo, en `public/images/logo/`: `isotipo-full-color.png` (claro) e `isotipo-black.png` (oscuro), ambos 500×500, y las versiones `isotipo-full-color-sm.png`/`isotipo-black-sm.png` (132×132) para usos chicos en pantalla. Desde el 2026-12-14 (sesión 24) los 4 son el isotipo nuevo: sin bisel, RGBA y transparente fuera del círculo (el halo llega hasta el borde del lienzo) — **el logo del Header (44×44) y el placeholder de `blog/index.astro` (64×64) usan las versiones `-sm`**; el fallback de OG (`[slug].astro`) y la imagen de `Person` (`seo.ts`) siguen con los originales de 500×500 a propósito; el favicon y el `apple-touch-icon` son `favicon-48.png`, `favicon-192.png` y `apple-touch-icon.png` (desde el 2026-12-28) (ahí sí conviene la resolución completa). No usar los PNG grandes para nada que se muestre chico en pantalla — PageSpeed lo marca como desperdicio de KB.
- **Header** (`Header.astro` + `header.css`): fixed, altura 60px (50px en mobile ≤980px), fondo `#0F0F0F` siempre (no cambia con dark mode). Nav flotante en forma de píldora, texto uppercase, hover/activo en `--color-secundario` (ámbar). En mobile colapsa a hamburguesa con menú desplegable del mismo fondo oscuro.
- **Home es one-page**: confirmado por el propio usuario en un post del blog ("Has creado una hermosa página web One-Page con Divi"). El CSS/JS original usaba `#infoproductos` como id de la sección "Mi trabajo"; el sitio real ya lo había renombrado a `#portfolio` (el nav en vivo lo confirma) — la implementación usa `#portfolio`, no `#infoproductos`. El scroll-spy (lógica portada de `menu-scroll.js` al script inline de `Header.astro`) mide `offsetTop` de cada sección contra `scroll + headerHeight + 50px` y agrega la clase `is-active` al link del nav correspondiente.
- **Dark mode**: toggle circular fijo abajo a la derecha (ícono de luna SVG, `#F2D22E`), 25px de los bordes. Lógica (portada de `dark-mode.js` al script inline de `Header.astro`): respeta `prefers-color-scheme` si no hay preferencia guardada, guarda en `localStorage` (`darkMode: "enabled"/"disabled"`), aplica clase `dark-mode` en `<body>`, y **además cambia el `src` del logo** (swap entre las dos variantes de arriba).
- **Botones**: clase `.btn` en `global.css` (antes `.et_pb_button`/`.nh-btn`) + `.btn--outline` (variante agregada en sesión 4, no existía en el original). El CTA de las tarjetas de servicio del home (campo opcional `cta`) es un enlace de texto (`.service-item__cta`). Sobre fondos oscuros o teal se usan `.btn--amber` y `.btn--light`. Texto "Leer más" (no "Read more") en cualquier CTA de tipo "seguir leyendo" — era un filtro de Divi (`et_read_more_button_text`), acá es solo una convención de copy, no hay filtro que replicar.
- **Cards del blog** (`PostCard.astro` + `post-card.css`, usadas en el blog, el home y relacionados): flex centrado, 3 columnas → 2 (≤980px) → 1 (≤700px), portada 3:2, destacada a lo ancho desde 801px. Los posts sin portada muestran `.post-card__placeholder` (isotipo sobre degradé, agregado en sesión 4).
- **Footer** (`Footer.astro` + `footer.css`): fondo `#0F0F0F` siempre, texto `#CCCCCC` @ 0.85 opacidad, iconos sociales centrados. Links reales: Facebook `facebook.com/nhdigitalspace`, Instagram `instagram.com/nh_digital_space`, WhatsApp `wa.me/59899474094`, con `aria-label` en español en cada uno directo en el markup (en WP era un filtro PHP sobre el output de Divi). Debajo de los íconos sociales hay un botón `.btn` ("Calificame en Google", agregado 2026-09-08) que linkea al short link de reseñas de Google Business (`https://g.page/r/CTAU1Frf2jTHEAI/review`) — como vive dentro de un `<p>` del footer, hizo falta una regla extra en `footer.css` (`.nh-footer__review a.btn`) con mayor especificidad para que no lo pise el estilo genérico `.nh-footer a` (que baja `font-size`/`color`/`opacity` para los links normales del footer).
- **Secciones alternadas**: en el home se marcan a mano con `.section--alt` (fondo `--bg-superficie`) y `.section--teal` (tiendas), en `home.css`.
- **Relieve 3D** (2026-12-28): la clase `.relieve` (`global.css`) da borde en degradé, canto sólido y sombra a las tarjetas de trabajos, de artículos, de `/marca-blanca/` y a la foto de "Sobre mí". El degradé del borde gira despacio (`--borde-angulo`, 16 s; desde 2027-01-02). La inclinación hacia el puntero la pone `motion.ts` y necesita también `data-spot`. Borde, fondo, sombra y `transform` de esos elementos se cambian en `.relieve`, no en cada tarjeta.
- **Animaciones**: `src/lib/motion.ts` + CSS, sin librerías ni atributos `style` en el HTML (CSP); respetan "reducir movimiento".

## Formulario de contacto y Política de Privacidad

- `public/contact.php` — el único código server-side del sitio. Astro copia todo `public/` tal cual a `dist/`, así que esto viaja con el build y HostGator lo ejecuta directo (no pasa por Astro/Node en ningún momento). Recibe el POST de `/contacto/`, valida (honeypot + campos requeridos + `filter_var` email) y redirige de vuelta a `/contacto/?ok=1` o `?error=...` — la página Astro (`src/pages/contacto/index.astro`) lee ese query param con un `<script>` inline para mostrar el mensaje, no hace falta JS de fetch/AJAX, funciona con un POST normal.
- **Antispam (2026-12-28).** `contact.php` revisa en este orden: `Origin`/`Referer` de `nestorhoracio.com` (o `www.`), honeypot, throttle (la cookie se guarda recién al enviar), campo `segundos` (≥ 3, lo completa el script de la página), Turnstile contra `siteverify` sin mandar la IP, campos obligatorios, acortadores (finge `ok=1` sin enviar; con bordes de dominio para no marcar `test.com` por `t.co`), más de 2 enlaces (`error=enlaces`), largos 80/120/3000 (`error=largo`) y email. Si Cloudflare no responde o falta la secreta, se rechaza (`error=verificacion`).
  - La clave de sitio va en `src/pages/contacto/index.astro`. La secreta es el secret `TURNSTILE_SECRET` de GitHub; `deploy.yml` genera `public/config-turnstile.php` (en `.gitignore`) y corta el deploy si está vacía.
  - El widget se carga solo en `/contacto/` (`render=explicit`, sigue el modo oscuro). La CSP lo permite en `script-src` y `frame-src`.
  - Probar en local: compilar con `PUBLIC_TURNSTILE_SITEKEY=1x00000000000000000000AA`, servir una **copia** de `dist/` con `php -S`, poner ahí la secreta de prueba `1x0000000000000000000000000000000AA` y cambiar la URL de Resend por un simulador. PHP en Windows necesita `-d curl.cainfo=...`. Los envíos con curl tienen que mandar `Origin: https://nestorhoracio.com`.
- **`$destinatario` en `contact.php` ya tiene el email real** (`nesthora@gmail.com`, confirmado por el usuario — ver ROADMAP.md sesión 8). Ya no es un placeholder.
- **El envío usa la API de Resend, no `mail()` nativo de PHP** (cambiado el 2026-08-22, ver ROADMAP.md). `mail()` reportaba éxito pero el correo nunca llegaba a Gmail (ni a spam) con SPF/DKIM correctos — reputación de la IP compartida de HostGator, no arreglable por config, y soporte de HostGator no respondió al reclamo. `contact.php` arma el JSON y hace un POST por cURL a `https://api.resend.com/emails` con la API key leída de `public/config.php`. **`public/config.php` no está en el repo** (repo público, `.gitignore`) — lo genera un paso nuevo en `.github/workflows/deploy.yml` a partir del secret de GitHub `RESEND_API_KEY`, antes del build, así que Astro lo copia a `dist/` como un archivo más. Si `RESEND_API_KEY` no está cargado como secret todavía, el archivo sale vacío y `contact.php` redirige a `error=envio` en vez de intentar `mail()` de nuevo.
- **El dominio verificado en Resend es el subdominio `send.nestorhoracio.com`, no `nestorhoracio.com` a secas** — Resend recomienda fuerte no usar el dominio raíz para no arriesgar el SPF/MX que ya usa el correo real del dominio. Por eso el remitente (`from`) en `contact.php` es `noreply@send.nestorhoracio.com`, no `noreply@nestorhoracio.com`. Registros DNS agregados en el Zone Editor de cPanel (zona `nestorhoracio.com`), todos verificados: `resend._domainkey.send` (TXT, DKIM), `rsend.send` y `send.send` (CNAME, para SPF), `_dmarc` (TXT, `v=DMARC1; p=none;`, a nivel raíz). Se salteó a propósito el CNAME de Tracking (`links.send`, solo sirve para analítica de clics, no la necesita un formulario de texto plano) — por eso el dominio en Resend queda como "Partially Verified" en vez de "Verified", es esperado y no afecta el envío.
- Política de Privacidad (`src/pages/politica-de-privacidad/index.astro`): redactada de cero por Claude a pedido explícito del usuario (la del sitio real estaba vacía, ver arriba). Refleja únicamente lo que el sitio realmente hace hoy — formulario de contacto vía email (enviado con Resend desde el servidor de HostGator), cookie técnica `nh_last_submit` del formulario (1 h, antifloodeo), Cloudflare Turnstile en `/contacto/` (desde el 2026-12-28), preferencia de dark mode en `localStorage` y Google Analytics 4 (con cookies, sin publicidad; desde la sesión 19 pide consentimiento previo en UE/EEE/Reino Unido/Suiza, ver "Analytics"; actualizada el 2026-11-25 tras descubrir que seguía diciendo "sin analítica", y el 2026-12-25 con los enlaces de afiliado) — y cita la Ley N.º 18.331 de Uruguay. El usuario la leyó y la aprobó el 2026-08-18 (ver ROADMAP.md, sesión 9). **Sigue sin ser asesoramiento legal formal** — si en algún momento se agrega Analytics, un CMS, o cualquier otra recolección de datos, esta página hay que actualizarla (y probablemente pedir otra revisión).

## Hosting y dominios (afiliados)

- `/hosting-y-dominios/` (`src/pages/hosting-y-dominios/index.astro`, estilos de `marca-blanca.css`). Los proveedores se cargan en el arreglo `providers` de esa página: un objeto `{ name, text, href }` por proveedor. Hoy HostingMontevideo (afiliado `aff=441`) y Netuy (`aff=484`).
- El aviso de enlaces de afiliado y `rel="sponsored noopener"` se mantienen. Sin precios ni promesas sobre el proveedor.
- `rel="sponsored"` es además lo que dispara `hosting_click` (ver "Analytics"): todo enlace de afiliado tiene que llevarlo.
- El menú tiene 8 ítems y a 800px entra con poco margen: si se agrega otro, medir de nuevo (`header.css`).

## SEO

- `src/lib/seo.ts`: helpers de JSON-LD (`websiteSchema`, `articleSchema`, `creativeWorkSchema`) con un `AUTHOR` (Person) compartido. `Layout.astro` acepta `image`/`type`/`jsonLd` opcionales — cuando no se pasa `image`, cae a `public/images/og/og-default.png` (banner de marca 1200×630, ver más abajo) como default de `og:image`/`twitter:image`. Home usa `WebSite`, posts del blog usan `BlogPosting`, portfolio usa `CreativeWork`.
- `public/robots.txt` + `public/.htaccess` (ver más abajo) + `src/pages/404.astro` (Astro lo compila a `dist/404.html`, no `/404/index.html` — por eso el `.htaccess` apunta a `/404.html`).
- **Imagen OG de marca** (`public/images/og/og-default.png`, 1200×630): pieza aparte, no es una captura del sitio. Rehecha el 2026-12-28 (fondo oscuro, H1 del home e isotipo sin placa blanca).

## Analytics (Google Analytics 4)

- **Consentimiento (agregado 2026-11-25, sesión 19): Consent Mode v2 en modo básico, banner solo en zona con consentimiento.** Toda la lógica vive en `src/lib/consent.ts` (se carga desde un único `<script>` en `Layout.astro`); el banner es `src/components/ConsentBanner.astro` + `src/styles/consent.css`, y el botón "Preferencias de cookies" está en `Footer.astro` (oculto salvo en zona con consentimiento).
  - **Zona con consentimiento** = zona horaria del navegador que empiece con `Europe/` o esté en la lista `CONSENT_ZONES` (Canarias, Ceuta, Azores, Madeira, Chipre, Islandia, Svalbard/Jan Mayen, Feroe, ultramar francés, alias CET/EET/WET/MET). Incluye UE, EEE, Reino Unido y Suiza. **Si la zona no se puede leer, se trata como zona con consentimiento.** No se usa IP ni ningún servicio externo. Limitación: un visitante con zona horaria falsa/VPN no se detecta (aceptado).
  - En zona con consentimiento y sin elección guardada, **no se carga `gtag.js`** ni se crea `dataLayer` ni cookies. Al aceptar se inyecta `gtag.js`; al rechazar no pasa nada. Fuera de la zona, GA4 carga directo como antes.
  - Elección en `localStorage` clave `nhConsent` = `{v:1, analytics:"granted"|"denied", ts}`, vigencia 12 meses; subir `STORAGE_VERSION` fuerza a todos a elegir de nuevo. Todo acceso a `localStorage` va con `try/catch`. Un rechazo guardado se respeta aunque la zona horaria cambie.
  - Revocar (aceptado → rechazado) hace `consent update`, `ga-disable-G-78H35GJS30`, borra las cookies `_ga` y `_ga_78H35GJS30` (**sin** el `G-`; en host, `.host` y `.nestorhoracio.com`) y recarga la página.
  - Consent Mode v2: `ad_storage`/`ad_user_data`/`ad_personalization` siempre `denied` (el sitio no usa publicidad); `analytics_storage` `granted` cuando GA está activo. **Con `ad_storage` en `denied` GA4 manda parte de los hits a `https://www.google.com/g/collect`** (además de `www.google-analytics.com/g/collect`) — por eso se agregó ese endpoint al `connect-src` del CSP; sin eso la CSP los bloquea en silencio.
  - El listener de clics (`whatsapp_click`/`social_click`/`google_review_click`) evalúa el consentimiento **en cada clic** (así se mide tras aceptar sin recargar y no se encola nada antes de aceptar).
  - Pruebas: se hicieron con Playwright (Chromium) contra `dist/` servido con la misma CSP que `.htaccess` (script de una sola vez, no versionado). Lo que **no** se puede probar localmente es que GA4 reciba los hits de `www.google.com/g/collect` — hay que mirarlo en Tiempo real/DebugView después del deploy si se vuelve a tocar esto (el 2026-11-25 el usuario lo dio por comprobado con Claude AI).
  - **`Header.astro` (dark mode) también accede a `localStorage` con `try/catch`** (corregido el 2026-11-25): antes, con `localStorage` bloqueado, un `SecurityError` cortaba el script del Header (el toggle no alternaba). Todo acceso nuevo a `localStorage` del sitio tiene que ir protegido igual.
- `src/layouts/Layout.astro` carga GA4 (`gtag.js`, ID de medición `G-78H35GJS30`, propiedad `NH_Digital_Space`) en todas las páginas (desde `consent.ts`, ver arriba). El pageview automático de `gtag('config', ...)` ya cubre el conteo general de visitas y **la clasificación de tráfico entrante desde redes sociales es automática** (GA4 la arma solo a partir del referrer, se ve en Informes → Adquisición → Adquisición de tráfico, canal "Organic Social") — no hace falta código extra para eso.
- **Eventos custom de clic saliente**, delegados en `document` (un solo listener, cubre cualquier `<a>` del DOM sin importar dónde esté, incluidos los CTAs de WhatsApp que vienen como HTML crudo dentro de los `.md` del blog — ver Gotchas):
  - `whatsapp_click` — cualquier link a `wa.me`/`api.whatsapp.com` (footer, hero, contacto, política de privacidad, CTAs de los posts). Parámetros: `link_url`, `link_text`, `page_path`.
  - `social_click` — links a `facebook.com`/`instagram.com` (hoy solo existen en `Footer.astro`, pero el listener es genérico). Parámetros: `network` (`facebook`/`instagram`), `link_url`, `page_path`.
  - `google_review_click` (agregado 2026-09-08) — el botón "Calificame en Google" del footer, cualquier link cuyo href incluya `g.page` (short link de reseñas de Google Business). Parámetros: `link_url`, `page_path`. Mismo patrón que los dos eventos de arriba, agregado junto con el botón para poder medir cuánta gente hace clic en el pedido de reseña.
  - `hosting_click` (agregado 2026-12-25) — cualquier link con `rel="sponsored"` (enlaces de afiliado). Parámetros: `link_url`, `link_text`, `page_path`.
- **El `<script>` de `Layout.astro` NO lleva `is:inline` a propósito** (desde la sesión 19 ya no hay loader remoto en el HTML: `gtag.js` lo inyecta `consent.ts`). Así Astro lo externaliza a un archivo `_astro/Layout.astro_astro_type_script_index_0_lang.*.js` — si llevara `is:inline` quedaría como código embebido en el HTML y el CSP (`script-src` sin `'unsafe-inline'`) lo bloquearía en cualquier navegador, mismo problema que ya pasó con `Header.astro` (ver "Deploy real a HostGator" abajo). `gtag.js` inyectado dinámicamente desde `googletagmanager.com` lo permite el `script-src` existente.
- El CSP de `public/.htaccess` tiene `script-src`/`connect-src`/`img-src` explícitos ahora (antes todo cayía en `default-src 'self'`) para permitir `https://www.googletagmanager.com` y `https://www.google-analytics.com` (+ subdominios `*.google-analytics.com`/`*.analytics.google.com` para los distintos endpoints de `/g/collect`, y desde la sesión 19 `https://www.google.com/g/collect` en `connect-src`, ver "Consentimiento"). **Ojo si se agrega cualquier directiva nueva de CSP** (`script-src`, `connect-src`, etc.): en cuanto una directiva se declara explícita, deja de heredar `'self'` de `default-src` — hay que repetirlo a mano en cada directiva nueva, si no rompe en silencio los recursos propios del sitio (no se puede probar con `astro preview`, que no manda headers de Apache — solo se confirma con `curl -I` contra producción real, igual que el resto del CSP).
- El ID de medición GA4 (`G-78H35GJS30`) es un identificador público por diseño (viaja en el HTML de cualquier sitio con GA4, no es secreto) — a diferencia de `RESEND_API_KEY`, va hardcodeado directo en `Layout.astro`, no por un secret de GitHub Actions.
- **Salidas hacia redes sociales desde el sitio**: cubierto por `social_click` de arriba. **Para saber cuántas visitas llegan _desde_ redes sociales**, no hace falta nada de código — es el informe de adquisición de GA4 (canal "Organic Social" agrupa automáticamente el tráfico con referrer de Facebook/Instagram/WhatsApp/etc). Si en algún momento se quiere trazabilidad más fina por publicación específica, la única vía es agregar parámetros UTM a mano a los links que se posteen en cada red (`?utm_source=facebook&utm_medium=social&utm_campaign=...`) — eso no es código, es una decisión de cómo se comparten los links, coordinar con el usuario si lo pide.

## `.htaccess` (Apache / HostGator)

`public/.htaccess` es el único punto de configuración de servidor de todo el sitio (se copia tal cual a `dist/.htaccess` — confirmado que Astro SÍ copia archivos que empiezan con punto). Hace: forzar HTTPS, forzar `nestorhoracio.com` sin `www` (coherente con `site` en `astro.config.mjs`), agregar `/` final cuando falta (coherente con `trailingSlash: 'always'`), `ErrorDocument 404 /404.html`, cache largo para assets con hash en `/_astro/`. **Probado contra el HostGator real el 2026-08-19 (sesión 11, primer deploy) y funciona**: HTTPS forzado, redirect sin `www`, trailing slash, 404 real, y los headers de seguridad (`X-Frame-Options`, `HSTS`, `CSP`, `Permissions-Policy`) — todo confirmado con `curl -I` contra el dominio real.

## Deploy real a HostGator — hallazgos del primer deploy (sesión 11, 2026-08-19)

- **La cuenta FTP dedicada para el deploy (`deploy@nestorhoracio.com`) tiene su "Directorio" en cPanel apuntando a `public_html`** (así se armó a propósito, para no darle acceso a nada más de la cuenta). Esto significa que la **raíz FTP de esa cuenta YA ES `public_html`** — el `server-dir` del workflow (`.github/workflows/deploy.yml`) tiene que ser `./` (no `./public_html/`), si no se crea una subcarpeta `public_html/public_html/` de más y el sitio real queda vacío (pasó en el primer intento, causó un 403 real en producción hasta que se detectó y corrigió). Si en algún momento se recrea la cuenta FTP con un directorio distinto, hay que revisar este valor también.
- **HostGator sirve el HTML/assets estáticos a través de una capa nginx delante de Apache** (headers `Server: nginx` + `X-Server-Cache`/`X-Proxy-Cache` en las respuestas de páginas), pero **el PHP (`contact.php`) lo sirve Apache directo** (`Server: Apache`, sin esos headers de caché). Útil para no confundirse si algo "no se actualiza" — puede ser esta capa de caché estática, no necesariamente el deploy.
- **HostGator tiene una capa anti-bot que devuelve 409 con un `<script>` que setea una cookie y hace reload** (`document.cookie = "humans_XXXXX=1"; document.location.reload(true)`) ante requests que no parecen un navegador real (ej. `curl` sin cookies). Un navegador real la pasa sola, sin que el usuario note nada — **no es un bug de `contact.php`**, si en el futuro alguien prueba el form con `curl`/un script y ve un 409 con ese HTML, es esto, no el código.
- El primer intento de deploy (antes del fix de `server-dir`) tuvo además un timeout de FTP a mitad de subida (`Error: Timeout (control socket)`, típico de FTPS en shared hosting con muchos archivos chicos) — se resolvió solo reintentando (`gh workflow run` de nuevo), no hizo falta ningún cambio. Si vuelve a pasar, reintentar antes de asumir que es un problema de configuración.
- **La capa nginx de HostGator tiene caché de página completa (HTML incluido) que NO se refresca automáticamente apenas termina un deploy** — después de subir contenido nuevo, `curl -I` puede seguir mostrando el `Last-Modified` de la versión anterior durante un rato (se vio directamente: el CSP fix tardó en reflejarse). Sí soporta invalidación manual con el método HTTP `PURGE` por URL (`curl -X PURGE https://nestorhoracio.com/ruta/` → `204 No Content`, confirmado que funciona) — conviene purgar las URLs tocadas después de cada deploy si hace falta verificar el cambio ya mismo, en vez de asumir que "no se aplicó".
- **`PURGE` no funcionó sobre una imagen** (2026-11-25). Síntoma: `curl -X PURGE https://nestorhoracio.com/images/og/og-default.png` devolvió `501`, no `204`. Causa probable (inferida): esa URL la atiende Apache, que no implementa `PURGE`. Cómo se confirmó: el `GET` siguiente respondió `Server: Apache`, sin headers de caché de nginx, y ya traía el archivo nuevo (mismo SHA-256 que el local). Patrón correcto: para esta imagen, comparar primero el hash de producción con el local; no dar la purga por hecha sin mirar el código de respuesta.
- **Astro/Vite embebía `<script>`/`<style>` chicos directo en el HTML (inline) en vez de como archivo externo** (pasó con el script de `Header.astro`, ~1.3KB, duplicado inline en las 19 páginas). El CSP `default-src 'self'` (sin `'unsafe-inline'`) bloquea eso en cualquier navegador — causó que el toggle de dark mode no funcionara y que algunos estilos no se aplicaran, recién visible una vez en producción real (el CSP no se puede probar con el dev server de Astro). Arreglado con `vite: { build: { assetsInlineLimit: 0 } }` en `astro.config.mjs` (sesión 11) — fuerza que todo eso salga externo. Si en el futuro vuelve a aparecer un `<style>` o `<script>` inline en el HTML generado (`grep -c '<style>\|<script type="module">'` sobre `dist/*.html`), es esto.
- **`FTP-Deploy-Action` SÍ borra del servidor los archivos con hash viejo que ya no están en el `dist/` actual**, aunque `dangerous-clean-slate` esté en `false` — ese flag solo protege archivos que nunca vinieron de un deploy de este repo (`cgi-bin`, `.well-known`, etc.), no los assets con hash de builds anteriores. Confirmado en la sesión 11: después de cada deploy, los `.css`/`.js` de la build anterior devuelven 404 real. Si algo parece "romperse" después de un deploy con errores de consola tipo `Failed to load resource (404)` sobre un archivo `/_astro/algo.HASH.js`, probablemente es la **caché de nginx sirviendo el `index.html` viejo** (que referencia el hash viejo) mientras los assets ya se actualizaron — no un bug del deploy. Purgar la URL con `PURGE` (ver abajo) antes de asumir que algo salió mal.
- **PageSpeed Insights puede devolver un reporte cacheado** si se corre poco después de un deploy — no siempre hace un crawl 100% fresco. Si el puntaje/hallazgos no reflejan un fix recién deployado, confirmar primero con `curl` contra el sitio real antes de asumir que el fix no funcionó.

## No tocar sin avisar

- El User-Agent del script de fetch (aunque nestorhoracio.com no lo necesite, por si en el futuro el sitio agrega Cloudflare/WAF).
- El schema de `blog` en `src/content.config.ts`: `cover` es opcional a propósito (ver Gotchas).
- `server-dir: './'` en `.github/workflows/deploy.yml` — ver "Deploy real a HostGator" arriba, no volver a poner `./public_html/`.
- Los títulos de card/ítem en `index.astro` (portfolio, servicios, sobre-mí) son `<h3>`, no `<h4>` — cada sección arranca en `<h2>`, así que el siguiente nivel tiene que ser `<h3>` para no saltar un nivel (PageSpeed/Lighthouse lo marca como error de accesibilidad). Si se agrega una sub-sub-sección alguna vez, recién ahí usar `<h4>`.
- `public/config-turnstile.php` tampoco se commitea (secreta de Turnstile, ver "Formulario de contacto").
- `public/config.php` no se commitea (`.gitignore`) — lo genera `.github/workflows/deploy.yml` a partir del secret `RESEND_API_KEY` en cada deploy. No hardcodear la API key de Resend en `contact.php` ni en ningún archivo versionado — el repo es público.
- El remitente de `contact.php` es `noreply@send.nestorhoracio.com` (el subdominio verificado en Resend), no `noreply@nestorhoracio.com` — si se cambia el dominio verificado en Resend, hay que actualizar el `from` en `contact.php` para que coincida, si no el envío falla.

## Comandos útiles

```bash
npm run dev            # http://localhost:4321
npm run build
npm run preview
npm run fetch:wp        # re-extrae el blog desde nestorhoracio.com (pisa src/content/blog/)
```
