# ROADMAP.md — nestorhoracio-astro

## Estado actual (2027-01-02, sesión 38) — aplicado en local, sin commit

**Salto del buscador del blog corregido y borde con movimiento en las tarjetas** (ver changelog). Falta commit, deploy, purgar `/blog/` y volver a medir con PageSpeed.

## Estado anterior (2026-12-28, sesión 37) — aprobado por NH y publicado

**Portada más clara, foto en el hero y capturas en celular en los 5 casos** (ver changelog).

## Estado anterior (2026-12-28, sesión 34)

**Formulario de contacto protegido contra spam** (Turnstile, origen, tiempo mínimo, filtro de enlaces y largos; ver changelog). Probado en local con las claves de prueba. Pendiente: que NH mande un envío real desde producción.

## Estado anterior (2026-12-28, sesión 33) — aprobado por NH y publicado

**Rediseño visual, `/marca-blanca/` ampliada y SEO técnico.** NH lo revisó en local y lo aprobó; publicado el 28/12.

- Portada: hero oscuro con los proyectos reales rotando en una ventana de navegador (`Stage.astro`, con pausa), grilla de trabajos 2 + 3, tarjetas de servicios, bloque teal de tiendas, línea de pasos, preguntas desplegables y cierre con CTA. Botón flotante de WhatsApp.
- Animaciones en `src/lib/motion.ts` y CSS, sin librerías ni estilos inline; respetan "reducir movimiento".
- Interiores: `PageHero.astro` con migas de pan. `/marca-blanca/` suma "Cuándo te sirve", "Qué recibes", trabajos con captura y dos preguntas.
- SEO: `Person`, catálogo de servicios, `ItemList` y `BreadcrumbList` en JSON-LD; metadatos OG completos; 404 con `noindex`; títulos con sufijo "| NH" solo si no se cortan; favicons chicos; imagen OG nueva; compresión en `.htaccess`.
- `public/images/hero/hero-fondo.webp` quedó sin uso (se puede borrar).

**Segunda vuelta (28/12).** Blog nuevo: artículo destacado, buscador y filtro por categoría, tiempo de lectura, RSS (`/rss.xml`, hecho a mano) y JSON-LD `Blog`. En el artículo: índice con h2/h3 (se arma en el navegador), compartir, ficha del autor y relacionados con portada. En el inicio: "Últimos artículos" y armador de consulta por WhatsApp (`Consulta.astro`, reemplaza el cierre fijo). Componentes compartidos `PostCard` y `CtaFinal`; luz que sigue al puntero en tarjetas (`data-spot`) e inclinación de la ventana del hero.

## Estado anterior (2026-12-26, sesión 32)

**Home más personal y con más peso en tiendas online**: foto de Néstor en "Sobre mí" y sección `#tiendas-online` (ver changelog). Probado en local antes de publicar.

## Estado anterior (2026-12-25, sesión 31)

**Página `/hosting-y-dominios/` con enlace de afiliado de HostingMontevideo**, ítem "Hosting" en el menú y evento `hosting_click` (ver changelog). Probada en local. La Política de Privacidad ya menciona los enlaces de afiliado (texto aprobado). El enlace de Netuy se sumó el 28/12 (sesión 34).

## Estado anterior (2026-12-25, sesión 30)

**Cambios en el home, commit y push aprobados.** H1 nuevo, "Agencias" en el menú y secciones "Cómo trabajo" y "Preguntas frecuentes" (ver changelog). Probados en local antes de publicar.

## Estado anterior (2026-12-23, sesión 29)

**Casos enlazados (semana 3 del plan de posicionamiento).** Barraca Hefesto, Mimosos y Jesús es el Camino enlazan al artículo o servicio relacionado, y todos los casos cierran con "Otros trabajos". Los subtítulos de los casos pasaron de `h4` a `h3` para no saltear niveles.

## Estado anterior (2026-12-19, sesión 28)

**Página `/migracion-wordpress-astro/` publicada** (commit `2e8cd14`, deploy OK): voz de "tú", un solo caso real más este sitio, enlazada desde `/marca-blanca/` y desde el artículo `migrar-wordpress-a-astro`. El sitemap ahora lleva `lastmod` solo en los artículos del blog, con la fecha real del frontmatter. Es la semana 2 del plan de posicionamiento.

## Estado anterior (2026-12-16, sesión 27)

**Fondo nuevo en el hero del home**: capturas del portfolio por CSS en desktop y solo un resplandor en tablet y celular (commit `4671cfd`, verificado en producción).

## Estado anterior (2026-12-15, sesión 26)

**Blog: 4 artículos nuevos (12 en total) y portadas de marca en todos.** Las cards del índice ahora generan la portada en 3:2 (antes se recortaba a los lados). Indexación a pedir en Search Console.

## Estado anterior (2026-12-15, sesión 25)

**Página `/marca-blanca/` para agencias y correcciones de SEO técnico** (ver changelog). Es la semana 1 del plan de posicionamiento; sigue `/migracion-wordpress-astro/` y convertir Hefesto, Mimosos y JEC en casos de estudio.

## Estado anterior (2026-12-14, sesión 24)

**Isotipo nuevo publicado** en modo claro y oscuro (commit `0a12e13`, deploy OK, verificado en producción). `og-default.png` sigue con el isotipo viejo (ver Próximo).

## Estado anterior (2026-12-10, sesión 23)

**Contraste del botón "Ver mi trabajo" corregido en modo oscuro** (ver changelog). Probado en local antes de publicar.

## Estado anterior (2026-11-28, sesión 22)

**Número de WhatsApp cambiado a 099 474 094** (`wa.me/59899474094`) en todo el sitio; el anterior ya no se usa (ver changelog).

## Estado anterior (2026-11-25, sesión 21)

**La imagen OG (`og-default.png`) ya tiene el tagline con tiendas online** (ver changelog). Publicada (commit `72d1bc0`, deploy OK) y verificada en producción: mismo SHA-256 que el archivo local. El `PURGE` de la imagen respondió 501 y no hizo falta (ver CLAUDE.md → "Deploy real a HostGator").

## Estado anterior (2026-11-25, sesión 20)

**Servicio de tiendas online con WooCommerce agregado al home**, commit y push aprobados por el usuario (ver changelog). Tras el deploy: revisar el home en producción (`PURGE` si la caché muestra la versión vieja) y pedir reindexación en Search Console por el título nuevo. Las tres frases que podían no ser ciertas para una tienda ya se cambiaron por decisión del usuario.

**El consentimiento de analítica ya está publicado** (sesión 19, commits `ad16962` y `059d325`): Consent Mode v2 en modo básico con banner solo para UE/EEE/Reino Unido/Suiza, más el fix de `localStorage` en el dark mode del Header. La Política de Privacidad (sesión 18) declara GA4, Resend y la cookie técnica del formulario. La verificación en producción está cerrada: CSP confirmado con `curl -I`, y GA4 y banner comprobados según informó el usuario (con Claude AI).

## Estado anterior (2026-11-22, sesión 17)

**Portfolio con 5 proyectos**: Barraca Hefesto, Mimosos, Jesús es el Camino, Atalaias Rou y Digital Key. 252 Plaza y Santa Isabel FM se sacaron (sesión 17) y el hero dice "5 proyectos reales". Sus URLs viejas redirigen (301) a `/#portfolio`. Detalle en el changelog.

## Estado anterior (2026-11-22, sesión 16)

Digital Key agregado como 7.º proyecto del portfolio.

## Etapas anteriores

Agosto y septiembre (sesiones 1 a 15): ver el resumen al final del changelog.

## Decisiones tomadas

### Sesión de arranque (2026-08-17)

- **Hosting**: HostGator (ya contratado, 2 años), no Cloudflare Pages. Plan compartido básico: **sin SSH, sin Git Version Control, sin Node.js** (confirmado por el usuario revisando su cPanel).
- **Deploy**: GitHub Actions compila (`npm run build`) y sube `dist/` por FTP/SFTP a HostGator. Pendiente: crear el repo en GitHub, crear una cuenta FTP dedicada en cPanel (no usar la cuenta principal), armar el workflow y guardar las credenciales como secrets.
- **Formulario de contacto**: script PHP propio en HostGator (no Web3Forms). Pendiente de construir — necesita honeypot + validación server-side como mínimo.
- **Blog a futuro**: sin CMS, sin panel de edición. Publicar = agregar un `.md` a `src/content/blog/` + build + deploy. Decisión explícita del usuario, revisar si en algún momento pide agregar Decap CMS u otra cosa.
- **URLs/redirects/404 en Apache**: pendiente de armar `.htaccess` (no hay `_redirects`/`_headers` como en Cloudflare).
- **SSL**: pendiente confirmar que AutoSSL de cPanel esté activo para el dominio.
- **Orden de trabajo** (agregado 2026-08-17, sesión 2): el deploy se hace al final, cuando el usuario dé el OK — prioridad es dejar el sitio completo primero.

### Sesiones posteriores

- **Atalaias Rou agregado como 6to proyecto de portfolio** (2026-08-17, sesión 3): no está en el sitio WP original, pero el usuario pidió sumarlo. Descripción y stack sacados de su propio README real (no inventados), captura tomada en vivo de su deploy temporal en Netlify.
- **No se agregaron testimonios de clientes en el hero** (2026-08-17, sesión 4): no había testimonios reales disponibles y no correspondía inventarlos — se usó como prueba social una fila de stats verificables (6 proyectos reales / 2 stacks / 100% código a medida).
- **CSP estricta, `default-src 'self'` sin `'unsafe-inline'`** (2026-08-18, sesión 7): el JSON-LD inline no lo bloquea (el spec no lo trata como script ejecutable), pero forzó sacar el único `style=""` inline que había en `src/` — y más adelante (sesión 11) forzó `assetsInlineLimit: 0` en Vite cuando Astro empezó a inlinear `<script>`/`<style>` chicos por su cuenta.
- **Repo de GitHub público** (2026-08-19, sesión 11): a pedido del usuario — sirve como caso de estudio ("así migré mi propio sitio a Astro").
- **WordPress se mueve, no se borra, antes del corte** (2026-08-19, sesión 11): backup completo primero (cPanel Backup Wizard) → mover a `public_html_wordpress_backup/` → recién ahí deployar. Borrado definitivo pospuesto a propósito (ver Próximo).
- **Resend en vez de seguir con `mail()` nativo** (2026-08-22, sesión 12): HostGator no respondió al reclamo de soporte sobre el log de Exim. Se evaluaron 3 alternativas (ajuste gratis de alineación de Return-Path, otro proveedor tipo Brevo/Mailgun, o un servicio transaccional vía cURL) — se eligió ir directo a un servicio transaccional, con Resend como recomendación. Se descartó además activar Titan Mail: no habría cambiado nada (`contact.php` usa el Exim local, no Titan) y hubiera tocado los MX sin necesidad.
- **Dominio de envío: subdominio `send.nestorhoracio.com`, no `nestorhoracio.com` a secas** (2026-08-22, sesión 12): Resend recomienda fuerte no usar el dominio raíz, para no arriesgar el SPF/MX que ya usa el correo real del dominio.

## Próximo (en orden sugerido)

**Plan de posicionamiento (desde la sesión 28):** semana 3 hecha el 23/12 (casos enlazados); sigue la semana 4 (local y reseñas) y, desde enero, 2 artículos por mes. Hacia el 22/12, revisar en Search Console si entraron a Google `/marca-blanca/`, `/migracion-wordpress-astro/`, `/blog/` y los 4 artículos nuevos de la sesión 26.

**Pendiente activo #1: cerrar lo del servicio de tiendas online (sesión 20).** Sin constancia de que ya esté hecho:
1. Revisar el home en producción, incluido el botón "Consultame por WhatsApp" de la tarjeta de tiendas (`PURGE` si la caché muestra la versión vieja).
2. Pedir la reindexación en Search Console por el título nuevo (lo hace el usuario).

**El frente del mail del formulario está cerrado.** Resumen del 2026-08-22 (sesión 12):
- Formulario de contacto migrado de `mail()` nativo a la API de Resend — confirmado funcionando en producción real (mensaje de prueba desde `/contacto/` llegó a la bandeja de entrada de `nesthora@gmail.com`, no a spam).
- SPF duplicado en `nestorhoracio.com.` (hallazgo de paso en el Zone Editor, candidato a causa real de que Gmail descartara el mail original) — limpiado y confirmado por consulta DNS directa (`nslookup` contra 8.8.8.8): un solo registro SPF, ya propagado.

Ver el changelog de la sesión 12 abajo para el detalle completo. No queda ningún pendiente activo en este frente.

**No activar Titan Mail** — sigue sin tener sentido, ya no se usa ni siquiera el Exim local del hosting.

**Pendiente activo #2: re-confirmar el puntaje de Accesibilidad en PageSpeed.** Los 3 hallazgos reales ya están arreglados y en producción (ver changelog sesión 11) — falta solo volver a correr PageSpeed Insights para confirmar que subió de 93. El usuario decidió esperar unos días antes de reintentar (la primera vez después del fix, PSI devolvió un reporte viejo cacheado).

El deploy en sí ya está hecho y verificado (sesión 11, ver changelog) — pasos 1-6 del plan original, completados. Queda el cierre del lado de WordPress:

7. **Dejar pasar unos días** con el sitio nuevo estable antes del paso final (arrancado 2026-08-19 — no borrar WordPress antes de, digamos, fines de agosto 2026, salvo que el usuario decida acelerar).
8. Borrado definitivo de WordPress: la carpeta `public_html_wordpress_backup/` (donde quedaron los archivos movidos, ver changelog sesión 11), la base de datos `dccddffa_wp867` y su usuario de MySQL, y desinstalar la app desde Softaculous/Installatron en cPanel si se instaló por ahí (para que cPanel no la siga listando). El backup completo (`backup-8.19.2026_15-47-35_dccddffa.tar.gz`) queda en `/home2/dccddffa/` en el servidor — considerar bajar una copia local también antes de este paso.
9. Nota para ese momento: `scripts/fetch-wp-content.mjs`/`npm run fetch:wp` dejan de servir en cuanto WordPress se borra (usan la REST API en vivo) — no rompe nada porque los 8 posts ya están migrados a `.md`, pero conviene anotarlo como código histórico (o borrarlo) en ese momento, no antes.

## Changelog

### 2027-01-02 (sesión 38) — CLS del blog y borde en movimiento

- `/blog/`: el buscador ya no sale con `hidden`; su lugar queda reservado desde el primer pintado y solo se oculta sin JavaScript (`@media (scripting: none)`). CLS local a 375×812 con el script demorado: 0,109 → 0.
- `.relieve`: el degradé del borde gira despacio (16 s por vuelta, `@property --borde-angulo`); queda quieto con "reducir movimiento". Sin medir en PageSpeed.

### 2026-12-28 (sesión 37) — Portada más clara, foto en el hero y capturas en celular

- Inicio: textos en lenguaje de cliente; foto en el hero y enlace a `/marca-blanca/`; se sacan la fila de tecnologías, las etiquetas de las tarjetas, las 3 subsecciones de "Sobre mí" y 2 preguntas frecuentes.
- `/marca-blanca/`: foto junto a la presentación; se saca "Qué recibes".
- Casos: campo opcional `mobile` en `portfolio` con la captura en celular; captura nueva de Jesús es el Camino.

### 2026-12-28 (sesión 36) — Imagen para compartir en JPG y en el feed

- La imagen `og:image` de artículos y proyectos sale en JPG (Instagram no acepta WebP), desde `src/lib/og.ts`. La portada visible sigue en WebP.
- Cada ítem de `rss.xml` lleva `<enclosure>` con ese JPG; el peso lo completa el paso `peso-en-rss` de `astro.config.mjs` al final del build (en `npm run dev` queda en 0).

### 2026-12-28 (sesión 35) — Relieve 3D en tarjetas y foto

- Clase `.relieve`: borde en degradé (el de la foto), canto y sombra; al pasar el puntero se levanta y se inclina. NH lo vio en local antes de publicar.

### 2026-12-28 (sesión 34) — Netuy en hosting y dominios, y contraste en el blog

- Netuy (`aff=484`) como segundo proveedor afiliado en `/hosting-y-dominios/`; aviso y `rel="sponsored noopener"` sin cambios. Vista de celular (375px) probada en local, en claro y oscuro.
- Antes, el mismo día: el contador de los filtros de `/blog/` deja de ser semitransparente en el botón activo (contraste, commit `b0dd506`).

### 2026-12-28 (sesión 34) — Antispam en el formulario
- `contact.php`: control de origen, Turnstile, 3 segundos mínimos, acortadores (éxito fingido), máximo 2 enlaces y largos máximos.
- `/contacto/`: widget, mensajes de error con WhatsApp y `<noscript>`. CSP y `deploy.yml` actualizados; Política de Privacidad menciona Turnstile.

### 2026-12-28 (sesión 33) — Rediseño de inicio y blog, marca blanca y SEO técnico

- Portada y blog rediseñados con el manual de marca, `/marca-blanca/` ampliada y SEO técnico (detalle en Estado actual).
- Build local desde `F:` con CSS generado y sin `<style>` ni scripts inline en `dist/`.

### 2026-12-26 (sesión 32) — Foto en "Sobre mí" y sección de tiendas online

- Foto en `src/assets/nestor-horacio.webp` (servida con `astro:assets`, recorte 4:5) y bio reescrita en primera persona.
- Sección nueva `#tiendas-online` después de Servicios, con CTA por WhatsApp, y botón "Tiendas online" en el hero. La tarjeta de WooCommerce de Servicios se mantiene. Sin ítem nuevo en el menú y sin enlazar `tienda.nestorhoracio.com` (cambiado el mismo día, ver abajo).
- Después, por decisión de NH: la sección muestra la tienda demo con captura y enlace, aclarando que los productos son de ejemplo y los pagos de prueba.

### 2026-12-25 (sesión 31) — Hosting y dominios

- Nueva `/hosting-y-dominios/`: proveedores en el arreglo `providers` de la página, aviso de afiliado arriba de los enlaces, `rel="sponsored noopener"`, sin precios.
- "Hosting" en el menú y "Hosting y dominios" en el footer.
- Evento GA4 `hosting_click` en `consent.ts`.
- Política de Privacidad: apartado "Enlaces de afiliado" y fecha al 25/12.
- `header.css`: con 8 ítems, a 800px el menú se partía en dos filas y ocultaba el logo, y en celular se recortaba "Contacto". Menos aire entre 800 y 980px y menú móvil de hasta 520px con desplazamiento. Verificado a 375, 800, 980 y 1200px en claro y oscuro.

### 2026-12-25 — H1, menú "Agencias", "Cómo trabajo" y preguntas frecuentes en el home

- H1: "Diseño web y tiendas online desde Uruguay"; el nombre pasa a texto chico arriba. `title` y `description` sin cambios.
- Menú (desktop y celular): "Agencias" → `/marca-blanca/`, antes de "Contacto".
- Secciones nuevas después de Servicios: "Cómo trabajo" (4 pasos) y "Preguntas frecuentes" (5). Sin `faqSchema` en el home por decisión del usuario (Google ya no muestra ese resultado enriquecido); las páginas que lo tienen no se tocaron.
- Ajustes de `header.css`: la píldora del nav entra en el header de 50px (800–980px) y el menú de celular ya no recorta el último ítem (`max-height` 460px; si se agrega otro, revisarlo).

### 2026-12-19 — Orden de GitHub y del ROADMAP

- Dos repos de clientes pasaron a privado. Siguen públicos este sitio y los proyectos que se muestran como casos. Sin cambios de código.
- `ROADMAP.md` estaba guardado con finales de línea CRLF y el repo lo versiona en LF: el diff marcaba el archivo entero. Quedó en LF; si el editor lo vuelve a guardar en CRLF, el diff va a volver a verse enorme.

### 2026-12-18 (sesión 28) — Página de migración y lastmod

- Nueva `src/pages/migracion-wordpress-astro/index.astro`, con enlaces desde `/marca-blanca/` y desde `migrar-wordpress-a-astro.md`.
- `astro.config.mjs`: `lastmod` en el sitemap solo para los artículos del blog.
- Search Console: indexación pedida para la página nueva y quitado el `sitemap_index.xml` viejo (queda solo `sitemap-index.xml`).

### 2026-12-16 — Fondo del hero

- `public/images/hero/hero-fondo.webp` (26 KB) y `.hero::before` en `home.css`. Sin cambios en el HTML. Por debajo de 980px no se carga la imagen.

### 2026-12-15 (sesión 25) — Página de marca blanca y SEO técnico

- Nueva `/marca-blanca/` (texto aprobado por NH), con JSON-LD `Service` y `FAQPage` y enlace en el footer.
- Posts y casos terminan con enlaces internos (posts relacionados, servicios, contacto, marca blanca).
- `seoTitle` opcional en la collection `portfolio` para el `<title>` de cada caso.
- Reescritas 4 metadescripciones que venían cortadas desde WordPress.
- `ProfessionalService` en el home; portada de posts y casos con `loading="eager"` y `fetchpriority="high"`.
- "Ver sitio en vivo" de Hefesto y Mimosos apunta a sus dominios `.com.uy`.

### 2026-12-14 (sesión 24) — Isotipo nuevo
- Reemplazados los 4 PNG de `public/images/logo/` (claro y oscuro, 500×500 y 132×132) por la versión sin bisel y con fondo transparente. Sin cambios de código.
- Encabezado probado en vista previa (escritorio y móvil, claro y oscuro): halo entero, sin recorte ni deformación.
- Deploy OK y SHA-256 de los 4 archivos en producción igual al local. Los PNG se cachean 1 mes (`.htaccess`): un navegador que ya visitó el sitio puede mostrar el anterior hasta refrescar.
- El `apple-touch-icon` ahora es transparente; no se probó en iOS.

### 2026-12-10 (sesión 23) — Contraste del botón "Ver mi trabajo" en modo oscuro
- `.btn--outline` usaba `--color-primario` (`#1F7268`) también sobre el fondo oscuro. En `global.css` se agregaron dos reglas bajo `body.dark-mode`: texto y borde en `--color-acento` (`#9CDDCF`); en hover, fondo `--color-acento` y texto `#1A1A1A`.
- Build local desde `F:` con CSS generado. Home probado en claro y oscuro, en reposo y con hover; el modo claro no cambia.
- En 4 posts del blog se quitó un "HD1" sobrante al final del mensaje precargado de WhatsApp.
- `Claude outputs/` (archivos sueltos ajenos al sitio) agregado a `.gitignore`.

### 2026-11-28 (sesión 22) — Número de WhatsApp nuevo: 099 474 094
- Reemplazados todos los enlaces `wa.me` de `src/` (footer, home, contacto, Política de Privacidad y los CTA de 4 posts) y la referencia en `CLAUDE.md`. El número anterior ya no se usa, por decisión del usuario. Las entradas viejas del changelog conservan el número de ese momento.
- Build local desde `F:` verificado: ningún enlace al número anterior en el HTML/JS generado.

### 2026-11-25 (sesión 21) — Imagen OG con el tagline de tiendas online
- **`public/images/og/og-default.png`** reemplazada por el usuario: el subtítulo pasa a "Sitios web y tiendas online hechos para tu negocio, no para todos los negocios." Sigue en 1200×630 y con el mismo nombre, así que no hubo cambios de código. Con esto deja de valer la nota de la sesión 20 sobre el tagline anterior.

### 2026-11-25 (sesión 20) — Servicio de tiendas online con WooCommerce
- **`index.astro`:** quinto servicio (segundo en el orden) con enlace "Consultame por WhatsApp" y mensaje precargado (campo opcional `cta`). Tiendas mencionadas en el párrafo del hero, la meta description (ahora distinta del párrafo, más corta) y la bio de "Sobre mí". A pedido del usuario, los títulos también las mencionan: `<title>` pasa a "Diseñador Web Freelance en Uruguay y Tiendas Online | NH" (conserva entera la frase buscada de la sesión 15) y el h2 del hero a "Sitios web y tiendas online hechos para tu negocio, no para todos los negocios." La imagen OG (`og-default.png`) conserva el tagline anterior.
- **`home.css`:** la grilla de servicios pasa a flex centrado: 3 + 2 (más de 980px), 2 + 2 + 1 (701 a 980px) y 1 columna.
- **Frases ajustadas** (decisión del usuario, porque podían no ser ciertas para una tienda WooCommerce): se quitó la estadística "100% código a medida, sin plantillas" (quedan 2); "No trabajo con plantillas… desde cero" pasó a "No trabajo con recetas. Cada proyecto arranca pensando en el cliente…"; en el primer servicio se quitó "sin plantillas genéricas" (quedó "sin soluciones de copia y pega"). Reemplaza lo decidido en las sesiones 4 y 16 sobre esa estadística. Los textos de portfolio sobre proyectos puntuales no se tocaron.
- **Ajuste posterior** (pedido del usuario, commit `4178610`): el enlace "Consultame por WhatsApp" de la tarjeta de tiendas pasó a ser un botón con la clase `.btn` existente; se borró `.service-item__cta` de `home.css`. Build OK (18 páginas); no se revisó visualmente en el navegador.
- Sin precios, clientes ni cifras nuevas. `tienda.nestorhoracio.com` es solo de prueba: no va al portfolio ni se enlaza.
- **Pruebas** (Playwright contra `dist/` con la CSP de `.htaccess`, sin salida a la red): el enlace dispara `whatsapp_click` con el mensaje correcto en `America/Montevideo`; en `Europe/Madrid`, ningún evento antes de aceptar y uno después. Grilla medida a 1280, 850 y 375px en claro y oscuro, sin scroll horizontal.
- **Hallazgo:** compilando en Windows desde `f:\` (minúscula) el build terminó sin errores pero sin CSS; desde `F:\` salió bien (ver CLAUDE.md → Gotchas).

### 2026-11-25 (sesión 19) — Consentimiento de analítica (Consent Mode v2 básico, solo zona con consentimiento)
Motivo: el usuario va a prospectar agencias de España, así que GA4 con cookies no puede cargarse sin consentimiento previo para visitantes de la UE.
- **Nuevo `src/lib/consent.ts`**: detecta la zona por la zona horaria del navegador (`Europe/*` + lista de zonas ultraperiféricas/EEE/UK/Suiza; ilegible = zona con consentimiento), guarda la elección en `localStorage` (`nhConsent`, 12 meses, todo con `try/catch`), carga `gtag.js` solo si corresponde y revoca borrando `_ga` y `_ga_78H35GJS30` (incl. `.nestorhoracio.com`). El listener de clics evalúa el consentimiento en cada evento.
- **Nuevos** `ConsentBanner.astro` + `consent.css` (Aceptar/Rechazar con el mismo peso); **`Footer.astro`/`footer.css`**: botón "Preferencias de cookies" (solo zona con consentimiento); **`Layout.astro`**: se saca el loader `is:inline` de `gtag.js` y queda un único `<script>` externo.
- **CSP (`public/.htaccess`): se agregó `https://www.google.com/g/collect` a `connect-src`.** Hallazgo de las pruebas: con `ad_storage` en `denied` GA4 manda hits a ese endpoint y la CSP anterior los bloqueaba (habría perdido datos en silencio). Es un cambio respecto de lo que se había planteado ("CSP sin cambios").
- **Política de Privacidad**: nombra la zona completa (UE, EEE, Reino Unido y Suiza), cómo se detecta, las cookies `_ga`/`_ga_78H35GJS30` (hasta 2 años), la elección en `localStorage` por 12 meses y cómo cambiarla.
- **Pruebas** (Playwright/Chromium contra `dist/` servido con la CSP real; ver CLAUDE.md → Analytics): 62/62 OK — 24 zonas horarias, flujo completo en `Europe/Madrid`, `Africa/Ceuta`, `Atlantic/Canary`, `Asia/Nicosia`, caducidad, datos corruptos, `localStorage` bloqueado, zona ilegible y comportamiento fuera de la zona.
- **Pendiente tras el deploy:** confirmar en GA4 (Tiempo real / DebugView) que llegan los hits desde un visitante de Uruguay y que `curl -I` muestra la CSP nueva (`PURGE` de las URLs si hace falta). Si no llegaran, la alternativa es no declarar `ad_*` en `denied` fuera de la zona.
- **Corregido aparte (mismo día):** `Header.astro` usaba `localStorage` sin `try/catch` (dark mode): con `localStorage` bloqueado lanzaba `SecurityError` y el toggle no alternaba. Ahora lee y escribe con `try/catch` (si falla, la preferencia vale solo para esa página). Probado con Playwright antes (falla) y después (pasa), y el flujo normal (alternar, persistir, logo oscuro) sigue igual.

### 2026-11-25 (sesión 18) — Política de Privacidad: se declara la analítica
La política (aprobada el 2026-08-18) decía "sin analítica ni cookies de seguimiento", pero GA4 está cargado desde la sesión 13.
- **`politica-de-privacidad/index.astro`:** fecha a 25/11/2026; nuevo ítem "Analítica" (GA4, cookies, sin publicidad); "Con quién comparto" ahora nombra a Google y a Resend; se quitaron las negaciones de analítica/cookies/terceros; se conserva formulario, `localStorage` y Ley 18.331.
- **Corrección de hecho (no estaba en el pedido):** el formulario no llega "solo por HostGator" — `contact.php` usa la API de Resend desde la sesión 12; además setea la cookie técnica `nh_last_submit`. Ambas quedaron declaradas.
- **Verificado en el repo:** sin Google Ads/remarketing/consent mode; el CSP solo permite googletagmanager y google-analytics. `form_start`/`form_submit` son de la medición mejorada de GA4, no del código.
- **Sin banner de consentimiento** (decisión del usuario). Opciones evaluadas para UE: bloquear GA4 hasta aceptar, Consent Mode v2 con `region` limitada a UE, o analítica sin cookies. Revisar si el tráfico UE en GA4 es relevante.
- `npm run build`: 18 páginas, sin errores.

### 2026-11-22 (sesión 17) — Se sacan 252 Plaza y Santa Isabel FM del portfolio
Decisión del usuario: no fueron aprobados por los clientes, y hoy hay más proyectos reales al 100%.
- **Borrados** `252-plaza.{md,jpg}` y `santa-isabel-fm.{md,jpg}` de `src/content/portfolio/` — desaparecen solas del home, de `/252-plaza/` y `/santa-isabel-fm/` y del sitemap.
- **`index.astro`:** hero de "7" a "5 proyectos reales".
- **Blog:** `astro-sitios-cargan-menos-2-segundos` ahora cita solo Barraca Hefesto y Mimosos; `inteligencia-artificial-en-sitios-web` perdió la frase del asistente de 252 Plaza.
- **CLAUDE.md:** actualizado el listado de cards del home y anotada la baja.
- **Redirect 301** (a pedido del usuario): `/252-plaza/` y `/santa-isabel-fm/` redirigen a `https://nestorhoracio.com/#portfolio` desde `public/.htaccess` (regla antes del slash final, flag `NE` para no escapar el `#`). Verificado contra producción el 2026-11-22 con `curl -I` (sin User-Agent ni cookie inventados: con esos Apache devolvió 406): ambas URLs responden `301` con `Location: https://nestorhoracio.com/#portfolio`, y el home sigue en `200`.

### 2026-11-22 (sesión 16) — Digital Key como 7.º proyecto del portfolio
- **`src/content/portfolio/digital-key.md`** (`order: 7`) + portada `digital-key.jpg` (184 KB, el build la pasa a WebP). Sitio WordPress con tema propio (dkey-theme), Hotmart, MailerLite, Brevo y Rank Math. Contenido solo con datos verificados en el AVANCES del proyecto; sin montos, accesos, nombre completo ni dirección del cliente.
- **PageSpeed móvil (22/11/2026, medido por el usuario):** Rendimiento 99, Accesibilidad 100, Prácticas recomendadas 100, SEO 100 — publicado en el bloque "SEO y velocidad".
- **`index.astro`:** hero de "6" a "7 proyectos reales". "2 stacks" y "100% código a medida" se dejaron igual por decisión del usuario (Digital Key cuenta como WordPress; el tema es propio).
- **Privacidad:** el cliente pidió un sitio sin patrocinio — no se agregó ningún crédito ni enlace a nestorhoracio.com en digitalkey.academy, y ese sitio no se tocó.
- `npm run build`: 20 páginas, sin errores. Verificado en `dist/`: JSON-LD `CreativeWork`, `og:image`, entrada en el sitemap, card con `<h3>`.

### Agosto y septiembre de 2026 (sesiones 1 a 15) — resumen

El detalle completo está en el historial de git de este archivo.

- **Construcción (17/08):** relevamiento del WordPress con Divi, migración de 8 posts y del portfolio, diseño portado, home one-page, blog, contacto, Política de Privacidad redactada de cero (aprobada el 18/08), JSON-LD, `.htaccess`, 404 y arreglo de las listas rotas en 4 posts. Atalaias Rou se sumó al portfolio. El nav se reordenó para que las anclas queden contiguas.
- **Antes del deploy (18/08):** headers de seguridad y CSP, throttle de 20 s en `contact.php`, imágenes del post de PageSpeed pasadas a local e imagen OG de marca.
- **Deploy (19/08):** repo público `nestorhoracio/nestorhoracio-astro` y GitHub Actions por FTPS (puerto 21, `ftp.nestorhoracio.com`, cuenta `deploy@nestorhoracio.com`, secrets `FTP_SERVER`/`FTP_USERNAME`/`FTP_PASSWORD`, variable opcional `FTP_SERVER_DIR`). Backup de WordPress en `/home2/dccddffa/` y WordPress movido fuera de `public_html/`. Los problemas del primer deploy (`server-dir`, CSP contra scripts inline, caché nginx, anti-bot) están en CLAUDE.md.
- **Después del deploy:** sitemap nuevo (`sitemap-index.xml`) reenviado en Search Console; el viejo `sitemap_index.xml` es obsoleto y se puede borrar de la lista. PageSpeed móvil: Rendimiento 100, SEO 100, Prácticas recomendadas 100, Accesibilidad 93 (hallazgos arreglados, falta volver a medir).
- **Formulario (22/08):** `mail()` no entregaba; se pasó a la API de Resend (key con permiso "Sending access") y se borró un registro SPF duplicado. Probado en producción.
- **GA4 y reseñas (03 y 08/09):** `G-78H35GJS30` con eventos `whatsapp_click`, `social_click` y `google_review_click`, y botón "Calificame en Google" en el footer.
- **SEO (09/09):** copy orientado a "diseñador web freelance en Uruguay". "Paso de los Toros" se conserva a propósito en la Política de Privacidad (domicilio legal) y en los casos de portfolio (ubicación del cliente).
