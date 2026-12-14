# ROADMAP.md — nestorhoracio-astro

## Estado actual (2026-12-14, sesión 24)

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

## Estado anterior (2026-09-09)

**SEO del home ampliado de ciudad a país** (sesión 15, ver changelog): el copy dejó de anclarse a "Paso de los Toros" y ahora apunta a "diseñador web freelance en Uruguay". Pendiente de push al momento de escribir esto — una vez pusheado, el usuario manda a reindexar en Search Console.

## Estado anterior (2026-09-08)

**Botón "Calificame en Google" agregado al footer** (sesión 14) y **Google Analytics 4 con tracking de WhatsApp/redes sociales** (sesión 13), ambos pusheados a producción — detalle completo en el changelog.

El detalle de la etapa "sitio construido y deployado" (scaffold, diseño portado, SEO, seguridad, accesibilidad, deploy real a HostGator) vive completo en el changelog, sesiones 1 a 11 abajo — no se repite acá para no duplicar (ver "Higiene de la documentación").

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

**Actualizar el isotipo en `public/images/og/og-default.png`** (sesión 24): la imagen que se ve al compartir el sitio conserva el isotipo viejo con bisel, dentro de una placa blanca.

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

### 2026-09-09 (sesión 15) — SEO: de "Paso de los Toros" a "diseñador web freelance en Uruguay"
El usuario quiere que lo encuentren en Google como "diseñador web freelancer en Uruguay", no acotado a la ciudad de Paso de los Toros (útil para captar clientes de todo el país, no solo locales). Cambiado el copy orientado a posicionamiento, sin tocar contenido factual de terceros:
- **`src/pages/index.astro`**: `<title>` pasó de "Néstor Horacio Díaz — Desarrollo web a medida" a "Néstor Horacio Díaz — Diseñador Web Freelance en Uruguay"; meta `description` y el `<p>` del hero (compartían el mismo texto) pasaron de "Desde Paso de los Toros para toda Latinoamérica" a "Diseñador y desarrollador web freelance en Uruguay... en todo el país y Latinoamérica"; el bio de `#sobre-mi` pasó de "desarrollador web freelance desde Paso de los Toros, Uruguay" a "diseñador y desarrollador web freelance en Uruguay" (agrega "diseñador" porque el usuario también hace diseño, no solo desarrollo, y es parte de la frase que quiere captar).
- **`src/lib/seo.ts`**: `AUTHOR.jobTitle` actualizado a "Diseñador y desarrollador web freelance" (coherente con el copy de arriba, se refleja en el JSON-LD `Person` de las 3 schemas — `WebSite`/`BlogPosting`/`CreativeWork` — porque todas comparten `AUTHOR`) y agregado `address: { "@type": "PostalAddress", addressCountry: "UY" }` — país en vez de ciudad, mismo criterio del pedido.
- **No se tocó** la mención de "Paso de los Toros" en `politica-de-privacidad/index.astro` (domicilio legal del responsable de datos, no es copy de marketing — cambiarla sin que el usuario la revise de nuevo iría contra cómo se aprobó esa página en la sesión 9) ni en los `.md` de portfolio (`mimosos`, `252-plaza`, `barraca-hefesto`: ahí la ciudad es la ubicación real del *cliente*, un dato factual del caso de estudio, no del área de servicio de Néstor).
- `npm run build`: 19 páginas, sin errores. Verificado con `grep` sobre `dist/index.html`: `<title>`, meta `description` y el JSON-LD `jobTitle`/`address` muestran el copy nuevo, y "Paso de los Toros" ya no aparece en esa página.
- Pendiente: una vez pusheado, el usuario reenvía el sitemap/pide reindexación en Search Console para que Google levante el copy nuevo.

### 2026-09-08 (sesión 14) — Botón "Calificame en Google" en el footer
El usuario pidió agregar un botón de reseñas de Google Business en el footer, con el short link real (`https://g.page/r/CTAU1Frf2jTHEAI/review`).
- **`Footer.astro`**: nuevo `<a class="btn">` "Calificame en Google" entre los íconos sociales y los links de Blog/Política de Privacidad, `target="_blank"` + `rel="noopener"` igual que el resto de links externos del footer.
- **`footer.css`**: como el link vive dentro de un `<p>`, la regla genérica `.nh-footer a` (que baja `font-size`/`color`/`opacity` para los links normales) le ganaba en especificidad a `.btn` y lo aplastaba — se agregó `.nh-footer__review a.btn` (mayor especificidad) para que el botón mantenga el estilo `.btn` real (fondo teal, texto blanco, mayúsculas).
- **`Layout.astro`**: agregado un tercer caso al listener delegado de clics (mismo patrón que `whatsapp_click`/`social_click`) — cualquier link cuyo href incluya `g.page` dispara `google_review_click` con `link_url`/`page_path`, para poder medir cuánta gente hace clic en el pedido de reseña. No se pidió explícitamente, pero se agregó por ser una extensión de una línea sobre un patrón ya existente y aprobado.
- Verificado con `npm run build` (19 páginas, sin errores) y con un script de Playwright contra `astro preview`: capturas del footer en desktop y mobile (el botón se ve bien, sin pisar el toggle de dark mode ni el resto del layout) y confirmado que el clic dispara `google_review_click` con los parámetros esperados, sin errores de consola. Como el footer usa colores fijos (`--footer-bg`/`--footer-texto` no cambian en `body.dark-mode`), no hizo falta probar el botón por separado en modo oscuro.
- **Nota de higiene de documentación**: la sección "Estado anterior (2026-08-27)" (el resumen largo de la etapa "sitio construido") se sacó de este archivo — estaba duplicada con el changelog de las sesiones 6 a 11 de abajo, y el ROADMAP ya venía superando el largo sugerido en "Higiene de la documentación".

### 2026-09-03 (sesión 13) — Google Analytics 4 + tracking de WhatsApp y redes sociales
El usuario pidió rastrear clics de WhatsApp en todo el sitio y, de ser posible, tráfico entrante/saliente de redes sociales. Tenía la propiedad de GA4 ya creada (`NH_Digital_Space`, ID `G-78H35GJS30`) pero **el sitio nunca había tenido el tag instalado** (confirmado: no había ningún `gtag`/`googletagmanager` en `src/`, coincide con el panel de GA4 mostrando cero datos).
- **`src/layouts/Layout.astro`**: agregado el loader de `gtag.js` (`is:inline`, tiene que quedar exactamente como lo pide Google, sin que Astro lo procese) + un segundo `<script>` (sin `is:inline`, para que Astro lo externalice) con la inicialización de `dataLayer`/`gtag` y un listener de clic delegado en `document` que dispara `whatsapp_click` (cualquier link a `wa.me`) y `social_click` (Facebook/Instagram) sin importar en qué página o sección del DOM estén — cubre footer, hero, contacto, política de privacidad y los CTAs de WhatsApp embebidos como HTML crudo dentro de los `.md` del blog, todo con un solo cambio en el layout compartido.
- **`public/.htaccess`**: el CSP (`default-src 'self'`, sin `unsafe-inline`) hubiera bloqueado a GA4 directo — se agregaron `script-src`/`connect-src`/`img-src` explícitos permitiendo `googletagmanager.com` y `google-analytics.com` (+ subdominios). Hubo que repetir `'self'` en cada directiva nueva porque declarar una directiva específica hace que deje de heredar `default-src`.
- **Tráfico entrante desde redes sociales**: no necesitó código — es un informe automático de GA4 (adquisición por canal, "Organic Social") una vez que el tag está instalado.
- Verificado con `npm run build` (19 páginas, sin errores) y con un script de Playwright contra `astro preview`: `window.gtag` queda definido, un clic en el botón del hero dispara `whatsapp_click` con los parámetros esperados, un clic en el ícono de Facebook del footer dispara `social_click`, y un clic en el CTA de WhatsApp embebido en el post `salto-de-ancla` (contenido markdown, no un componente) también dispara el evento — confirma que la delegación en `document` cubre el contenido inyectado desde las collections, no solo los componentes fijos. Sin errores de consola en ningún caso. El CSP en sí no se pudo probar en local (mismo gotcha de siempre: `astro preview` no manda headers de Apache) — pendiente confirmar con `curl -I`/el panel de GA4 contra producción real tras el deploy.
- Pusheado a `main` para probar en producción (a pedido explícito del usuario). Queda pendiente confirmar en el panel de GA4 que empiezan a llegar eventos reales (`whatsapp_click`/`social_click` en Informes → Interacción → Eventos) y, si hace falta, marcarlos como eventos clave (conversión) desde el propio panel de GA4 — eso es un paso manual en la UI de Google, no en el código.

### 2026-08-22 (sesión 12) — Formulario de contacto: de `mail()` a la API de Resend
HostGator no respondió al reclamo de soporte (chat pidiendo revisar el log de Exim, ver sesión 11). El usuario decidió no esperar más y buscar una alternativa que no dependa de HostGator. Se le presentaron 3 opciones (servicio transaccional vía cURL, probar antes un ajuste gratis de alineación de Return-Path, u otro proveedor tipo Brevo/Mailgun) — eligió ir directo al servicio transaccional, con Resend como recomendación.
- **`public/contact.php`**: reemplazado el envío por `mail()` nativo por un POST vía cURL a `https://api.resend.com/emails` (JSON: `from`/`to`/`reply_to`/`subject`/`text`). Ya no hace falta la sanitización manual anti header-injection (el JSON la cubre) — se sacó ese bloque. El resto del script (honeypot, throttle de 20s, validación de campos) queda igual.
- **API key de Resend, fuera del repo**: el repo es público, así que la key no puede vivir en `contact.php`. Se agregó un paso nuevo en `.github/workflows/deploy.yml` (antes del build) que genera `public/config.php` a partir del secret de GitHub `RESEND_API_KEY` — Astro lo copia a `dist/` como un archivo más y nunca queda commiteado (agregado a `.gitignore`). Si el secret no está cargado, `config.php` sale vacío y `contact.php` falla limpio a `error=envio`.
- No se corrió `npm run build` en esta sesión porque el cambio es puramente del backend PHP (no toca nada que Astro compile) — se puede probar recién en producción real, igual que pasó con el CSP en la sesión 11 (el dev server no ejecuta PHP). Sí se probó `contact.php` en local con `php -S` y una API key falsa: el flujo completo (lectura de `config.php`, llamada cURL, redirect según el código HTTP de respuesta) funciona sin errores fatales.

**Setup manual en Resend, guiado paso a paso por capturas de pantalla, mismo día:**
- Cuenta creada, API key generada (con permiso "Sending access", no acceso total).
- Dominio agregado como **`send.nestorhoracio.com`** (subdominio, no `nestorhoracio.com` a secas — decisión tomada porque Resend recomienda fuerte no usar el dominio raíz, para no arriesgar el SPF/MX del correo real del dominio).
- 4 registros DNS cargados en el Zone Editor de cPanel (zona `nestorhoracio.com`): TXT `resend._domainkey.send` (DKIM), CNAME `rsend.send` y CNAME `send.send` (SPF), TXT `_dmarc` (DMARC, `p=none`). Un error de tipeo en el primer CNAME (el valor de destino se pegó también en el campo Nombre) se detectó por captura y se corrigió antes de verificar.
- Verificación en Resend: DKIM y SPF quedaron **"Verified"**. Se salteó a propósito el CNAME de Tracking (`links.send`, solo analítica de clics, no aplica a un mail de texto plano) — por eso el dominio queda como **"Partially Verified"** general, no afecta el envío.
- `public/contact.php`: `from` actualizado de `noreply@nestorhoracio.com` a **`noreply@send.nestorhoracio.com`** para que coincida con el dominio verificado.
- **Hallazgo no relacionado, encontrado de paso en el Zone Editor**: dos registros TXT SPF idénticos en `nestorhoracio.com.` (duplicados) — inválido según RFC 7208, candidato fuerte a haber sido la causa real de que Gmail descartara el mail original en silencio. Pendiente de limpiar (ver "Próximo" arriba), no se tocó todavía.
- Secret `RESEND_API_KEY` confirmado cargado en GitHub, código pusheado (commit `93ecbd8`) — el workflow corrió en 18s, todos los pasos en verde (incluido "Generar config.php con la API key de Resend").
- **Prueba real en producción**: mensaje enviado desde `https://nestorhoracio.com/contacto/` llegó a la bandeja de entrada de `nesthora@gmail.com` (no a spam) en cuestión de segundos, remitente `Formulario nestorhoracio.com <noreply@send.nestorhoracio.com>`. El formulario funciona de punta a punta.
- **SPF duplicado limpiado**: el usuario confirmó visualmente que las dos filas eran idénticas y borró una desde el Zone Editor. Verificado con `nslookup -type=TXT nestorhoracio.com 8.8.8.8` (DNS público, no caché local): un solo registro SPF, ya propagado. Frente cerrado, sin pendientes activos.

### 2026-08-19 (sesión 11) — Arranca el deploy: repo GitHub + workflow de Actions
El usuario dio el OK para empezar el deploy (pospuesto desde la sesión 2). Hecho lo que no requiere credenciales de HostGator:
- Rama local renombrada `master` → `main` (convención de GitHub).
- Repo creado con `gh repo create` (público, a pedido del usuario — sirve como caso de estudio: "así migré mi propio sitio a Astro") y pusheado: `https://github.com/nestorhoracio/nestorhoracio-astro`.
- `.github/workflows/deploy.yml`: build (Node 22, `npm ci` + `npm run build`) y deploy del contenido de `dist/` por **FTPS** con `SamKirkland/FTP-Deploy-Action@v4.3.5`, disparado en push a `main` (+ `workflow_dispatch` manual). `dangerous-clean-slate` se deja en `false` a propósito — el directorio remoto de cPanel tiene carpetas propias (`cgi-bin`, `.well-known`, etc.) que no vienen de este repo y no hay que borrar. Lee host/usuario/contraseña de GitHub Secrets (`FTP_SERVER`/`FTP_USERNAME`/`FTP_PASSWORD`, todavía no cargados — son credenciales, no las genera Claude) y el directorio remoto de una Variable opcional (`FTP_SERVER_DIR`, default `./public_html/`).
- El usuario confirmó que WordPress y el hosting de HostGator contratado para Astro son la **misma cuenta** (no hay hosting viejo aparte). Esto descarta el escenario "corte de DNS" que manejaba el ROADMAP hasta ahora, pero implica que WordPress vive hoy en el mismo `public_html/` al que va a subir el workflow — hay que sacarlo de ahí **antes** del primer deploy real (backup → mover WP fuera de `public_html/` → recién ahí deployar), no después.

**Ejecución del corte, el mismo día (guiado paso a paso en tiempo real por capturas de pantalla del usuario):**
- Backup completo por cPanel Backup Wizard (Directorio principal + base de datos `dccddffa_wp867`) → `backup-8.19.2026_15-47-35_dccddffa.tar.gz`, guardado en `/home2/dccddffa/` en el servidor (fuera de `public_html/`, sobrevive al corte).
- Cuenta FTP dedicada creada: `deploy@nestorhoracio.com`, directorio `/home2/dccddffa/public_html`, servidor `ftp.nestorhoracio.com`, FTPS puerto 21. Los 3 secrets (`FTP_SERVER`/`FTP_USERNAME`/`FTP_PASSWORD`) cargados en GitHub.
- WordPress movido (no borrado) de `public_html/` a `public_html_wordpress_backup/` vía Administrador de archivos de cPanel, con archivos ocultos visibles para no dejar nada atrás (`.htaccess` de WP incluido). `public_html/` quedó vacía → confirmado con un 403 real en `nestorhoracio.com` (esperado, sin index).
- **Primer deploy, dos problemas encontrados y resueltos en caliente:**
  1. El primer `workflow_dispatch` cortó a mitad de subida con `Error: Timeout (control socket)` (timeout de FTPS, típico en shared hosting con muchos archivos chicos) — se resolvió solo con un reintento (`gh workflow run` de nuevo), sin cambiar nada.
  2. El reintento "tuvo éxito" pero el sitio seguía devolviendo 403 real. Causa: la cuenta FTP dedicada ya tiene su `Directorio` en `public_html` (así se configuró a propósito), así que la raíz FTP de esa cuenta YA ES `public_html` — pero el workflow tenía `server-dir: ./public_html/`, así que creó `public_html/public_html/` de más, dejando la raíz real vacía. Se corrigió `server-dir` a `./` en `.github/workflows/deploy.yml` (commit `2c77f7f`), el usuario borró la carpeta duplicada a mano, y el push del fix disparó un redeploy automático que sí quedó bien.
- **Verificación final contra el hosting real** (con `curl`, no solo visual): home y blog devuelven 200 con el contenido/título correctos, una URL inexistente devuelve 404 real, `http://` redirige a `https://`, `www.` redirige sin `www`, `/blog` (sin barra) redirige a `/blog/`, y los 5 headers de seguridad del `.htaccess` (`X-Frame-Options`, `HSTS`, `CSP`, `Referrer-Policy`, `Permissions-Policy`) están presentes. `contact.php` devolvía un 409 raro en las primeras pruebas con `curl` — resultó ser una capa anti-bot de HostGator (challenge JS que setea una cookie y recarga, invisible para un navegador real), no un bug: simulando esa cookie, `contact.php` respondió el 303 esperado. Documentado en CLAUDE.md, sección nueva "Deploy real a HostGator", para no volver a confundirse con esto.
- **`nestorhoracio.com` está en producción sirviendo el sitio Astro** desde hoy.

**Dos bugs reales encontrados ya en producción (después del deploy "exitoso") y arreglados en la misma sesión:**
- El usuario reportó que el toggle de dark mode no funcionaba y faltaban estilos. Causa: Astro/Vite embebía el `<script>` de `Header.astro` (~1.3KB) y algo de CSS chico como `<style>`/`<script>` **inline** en el HTML (las 19 páginas), y el CSP `default-src 'self'` (sin `'unsafe-inline'`) bloquea eso en cualquier navegador — invisible hasta probar en producción real, el CSP no se puede testear con el dev server. Arreglado con `vite: { build: { assetsInlineLimit: 0 } }` en `astro.config.mjs`, que fuerza todo a archivos externos.
- Al verificar el fix, se descubrió que **la caché de borde (nginx) de HostGator no se refresca sola al toque después de un deploy** — servía el HTML viejo varios minutos después. Soporta invalidación manual con el método HTTP `PURGE` por URL (confirmado que funciona, `204 No Content`). Purgadas las 19 páginas a mano esa vez; queda como algo a tener en cuenta en deploys futuros si hace falta verificar un cambio ya mismo.
- Ambos hallazgos documentados en CLAUDE.md, sección "Deploy real a HostGator".

**SEO verificado contra producción real, todo en orden**: `robots.txt`, sitemap accesible, meta description/OG/Twitter completos, canonical correcto, JSON-LD válido (`WebSite`/`BlogPosting`/`CreativeWork`) en cada tipo de página. El usuario ya tenía Google Search Console configurado de antes (con WordPress) — se reenvió el sitemap nuevo (`sitemap-index.xml`, con guion medio; el viejo de WordPress era `sitemap_index.xml`, con guion bajo, y quedó marcado "Correcto" pero es obsoleto, se puede borrar de la lista) y quedó leído correctamente tras el reenvío. **PageSpeed Insights (móvil) sobre el sitio ya en producción: Rendimiento 100, SEO 100, Prácticas recomendadas 100, Accesibilidad 93** — el resultado concreto de la migración a Astro, buen dato para el propio caso de estudio del usuario.

**El formulario de contacto no entrega mail** (probado dos veces por el usuario, `?ok=1` pero nada llega ni a spam). SPF/DKIM correctos, IP no está en Spamhaus/Barracuda, y este cPanel no tiene "Track Delivery" para ver el log de Exim — se descartó activar Titan Mail (no cambiaría nada, `contact.php` usa el Exim local, no Titan, y tocaría los MX sin necesidad). Escalado a soporte de HostGator vía chat con un mensaje redactado pidiendo que revisen la cola de correo del usuario `dccddffa` — queda esperando respuesta.

**Accesibilidad (93/100 en PageSpeed) — 3 hallazgos reales arreglados:**
- Las cards de portfolio (home) y de blog (`/blog/`) envuelven la imagen en un `<a>` propio con `alt=""` — sin texto, ese link no tiene nombre accesible para lectores de pantalla (hay un segundo link con el título como texto en la misma card, pero el de la imagen se evalúa aparte). Arreglado poniendo el título real como `alt` de cada imagen, en `index.astro` y `blog/index.astro`.
- Los títulos de card en portfolio/servicios/sobre-mí usaban `<h4>` saltando directo desde `<h2>` (sin `<h3>` intermedio) — rompe el orden jerárquico de encabezados. Cambiados a `<h3>` en `index.astro`; como `global.css` define tamaño de fuente por nivel (`h3: 1.8rem`, `h4: 1.4rem`), se agregó `font-size: 1.4rem` a los selectores correspondientes en `home.css` para que el cambio sea puramente semántico, sin alterar nada visual.
- El logo del header se servía a 500×500px pero se muestra a 44×44 (21,5 KiB de más en cada carga de página). Generadas versiones de 128×128 con `sharp` (`isotipo-full-color-sm.png`, `isotipo-black-sm.png`, ~4KB cada una) usadas en `Header.astro` (incluido el swap de dark mode por JS) y en el placeholder de `blog/index.astro`. El favicon/`apple-touch-icon` (`Layout.astro`) y el fallback de OG (`[slug].astro`) siguen apuntando a los PNG originales de 500×500 — ahí sí conviene la resolución completa.
- Al re-correr PageSpeed después de deployar el fix, mostró el reporte viejo (con los mismos 3 hallazgos y un puntaje de Prácticas recomendadas caído a 96 por 404s de assets con hash viejo) — resultó ser un reporte cacheado por Google, no un problema real: se verificó con `curl` que el HTML en producción ya referenciaba los hashes nuevos y que los archivos viejos con hash anterior habían sido limpiados correctamente del servidor por el deploy (confirma que `FTP-Deploy-Action` sí borra assets huérfanos de una build a la siguiente, aunque `dangerous-clean-slate` esté en `false` — ese flag es solo para no tocar archivos que nunca vinieron de un deploy de este repo). El usuario decidió esperar unos días antes de volver a correr PageSpeed.

Queda pendiente el borrado definitivo de WordPress (pasos 7-9 en "Próximo"), el mail del formulario, y la re-confirmación de PageSpeed — los tres pospuestos a propósito.

### 2026-08-18 (sesión 10) — Imagen OG de marca (último pendiente antes del deploy)
El usuario pidió resolver la imagen OG para dejar todo listo antes de subir el sitio en otra sesión. Generada con Playwright, no diseñada a mano en un editor:
- Se armó un HTML standalone (1200×630, fondo `#0F0F0F` como el header/footer) con la fuente Blinker y el isotipo embebidos como data URI, usando los tokens reales de `global.css` (`--color-secundario` ámbar para el eyebrow, `--color-acento` teal para el tagline) y el tagline real del hero ("Sitios web hechos para tu negocio, no para todos los negocios.").
- **Hallazgo en el camino**: los PNG de `public/images/logo/` no son transparentes — son opacos con fondo blanco cuadrado (verificado leyendo el chunk IHDR: color type 3, sin `tRNS`). Puestos a tamaño grande sobre fondo oscuro se veían como una caja blanca cruda. Se resolvió sin tocar los PNG originales: el logo va dentro de un contenedor con `border-radius` + `overflow: hidden` + sombra, que lo convierte en una placa tipo "app icon" en vez de una caja accidental.
- Renderizado con `npx playwright screenshot --viewport-size "1200,630"` sobre el HTML (Playwright ya estaba disponible vía npx, usado antes para las capturas de QA). Guardado en `public/images/og/og-default.png`.
- `Layout.astro`: el fallback de `og:image`/`twitter:image` pasó de `/images/logo/isotipo-full-color.png` a `/images/og/og-default.png`. Afecta a las páginas que no pasan su propio `image` (home, 404, hub de blog, contacto, política de privacidad) — los posts de blog y proyectos de portfolio siguen usando su propia portada.
- `npm run build`: 19 páginas, sin errores. Verificado con `grep` sobre el HTML generado que `og:image` apunta a la URL nueva.
- Con esto, el sitio queda completo en todo lo que no es deploy — lo único que falta es el deploy en sí, pospuesto a pedido del usuario.

### 2026-08-18 (sesión 9) — Política de Privacidad aprobada por el usuario
El usuario leyó el texto de `politica-de-privacidad/index.astro` (redactado por Claude en la sesión 2, ver changelog) y confirmó estar 100% de acuerdo. No hubo cambios de contenido — queda aprobado tal cual está. Sigue sin ser asesoramiento legal formal (nadie con matrícula lo revisó), pero ya no es un borrador pendiente: si en algún momento se agrega Analytics, un CMS u otra recolección de datos, hay que volver a actualizarla y probablemente pedir otra revisión.

### 2026-08-18 (sesión 8) — Email real en contact.php e imágenes locales
El usuario confirmó el email destinatario y pidió cerrar los dos pendientes que había dejado la auditoría de la sesión 7:
- **`public/contact.php`**: `$destinatario` pasó de placeholder a `nesthora@gmail.com` (email confirmado por el usuario). Sacado el comentario "OJO antes de subir..." que ya no aplica.
- **Imágenes hotlinkeadas de `95-en-pagespeed-movil.md`**: bajadas las 3 (`pagespeedmovil-1024x439.png`, `pagespeedordenador-1024x492.png`, `gtmetrix-1024x375.jpg`) a `public/images/blog/` y reescrito el post para referenciarlas en local en vez de `https://nestorhoracio.com/wp-content/uploads/...`. Se simplificó el `srcset`/`sizes` responsive que traía de WordPress (no valía la pena replicarlo para 3 capturas de pantalla dentro del cuerpo) y se les agregó `alt` descriptivo (antes venía vacío).
- `npm run build`: 19 páginas, sin errores. Verificado que las 3 imágenes quedan en `dist/images/blog/` y que el HTML generado ya no referencia el dominio de WordPress.

### 2026-08-18 (sesión 7) — Auditoría SEO/seguridad y endurecimiento de headers
El usuario pidió, a partir de CLAUDE.md/ROADMAP.md/README.md, un diagnóstico de si SEO y seguridad de datos ya estaban afinados. Veredicto: SEO ya estaba sólido (JSON-LD, canonical, sitemap, robots.txt, permalinks alineados, 404); seguridad tenía la base bien (honeypot, validación server-side, anti header-injection, HTTPS forzado) pero le faltaba endurecimiento de headers HTTP y fricción anti-abuso en el form. El usuario pidió cerrar esos gaps:
- **`public/.htaccess`**: agregados `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security` (sin `preload` hasta confirmar HTTPS estable en HostGator real), `Permissions-Policy` y una `Content-Security-Policy` (`default-src 'self'`, ajustada porque no hay recursos externos ni scripts inline reales — el único `<script>` inline es el JSON-LD, que el HTML spec no trata como script ejecutable, así que CSP no lo bloquea; los `<script>` de `Header.astro`/`contacto/index.astro` los bundlea Astro como archivos externos).
- **`src/pages/404.astro`**: sacado el único `style=""` inline que había en `src/` (pasado a un `<style>` scoped) para que `style-src` no necesite `'unsafe-inline'`.
- **`public/contact.php`**: throttle de 20s por cookie (`nh_last_submit`) contra doble-envío/spam básico — no reemplaza un CAPTCHA, un bot sin cookies lo esquiva.
- **`src/pages/contacto/index.astro`**: nuevo mensaje de feedback para `error=espera`.
- **Hallazgo nuevo, no relacionado con el pedido**: 3 imágenes de `95-en-pagespeed-movil.md` siguen hotlinkeadas al WordPress real (`nestorhoracio.com/wp-content/uploads/...`) — van a romperse el día del corte de DNS. Anotado como pendiente arriba, no resuelto en esta sesión.
- `npm run build`: sigue en 19 páginas, sin errores. No se pudo probar el efecto real de los headers de Apache en local (el dev server de Astro no interpreta `.htaccess`) — queda para confirmar con `curl -I` una vez deployado.

### 2026-08-17 (sesión 6) — SEO, .htaccess, 404, y fix real del bug de listas
El usuario dio el visto bueno a lo visual ("para mi visión ya estaría pronto") y pidió seguir con otra cosa — se avanzó con los pendientes técnicos que quedaban antes del deploy:
- **Bug de listas del blog, arreglado de verdad** (no solo diagnosticado): eran 4 posts, no 3 como decía CLAUDE.md, y el problema real no era solo la duplicación de wrapper sino que además cada paso de una secuencia quedaba como una lista de 1 solo ítem (`<ol start="1">` repetido en vez de un `<ol>` con varios `<li>`) — se veía "1. ... 1. ... 1." en vez de "1. 2. 3.". Arreglado con un script de una sola vez: colapsar duplicados + fusionar listas del mismo tipo separadas solo por una línea en blanco. Verificado con Playwright leyendo la cantidad real de `<li>` por `<ol>`/`<ul>` en el DOM, no solo mirando la captura.
- **SEO**: `src/lib/seo.ts` con helpers de JSON-LD (`WebSite` en el home, `BlogPosting` en los posts, `CreativeWork` en el portfolio, todos con `Person` compartido). `Layout.astro` ahora acepta `image`/`type`/`jsonLd`; los posts y proyectos pasan su propia portada como `og:image`/`twitter:image` real (vía `getImage`, no solo el isotipo genérico). Agregado `public/robots.txt` con referencia al sitemap y `apple-touch-icon`.
- **`src/pages/404.astro`**: página propia, con el mismo Layout/Header/Footer que el resto.
- **`public/.htaccess`**: fuerza HTTPS, fuerza `nestorhoracio.com` sin `www`, agrega `/` final cuando falta, `ErrorDocument 404 /404.html`, cache largo para `/_astro/`. No probado contra HostGator real todavía (recién se puede confirmar en el deploy).
- `npm run build`: 19 páginas (sumó la 404). Verificado con un script de Playwright que visita las 7 rutas principales y lee la consola: sin errores en ninguna.

### 2026-08-17 (sesión 5) — Fix de orden del nav (scroll-spy)
- El usuario notó que el menú "se salía mal" al hacer scroll y diagnosticó bien la causa: `Blog` (una página real, sin ancla) estaba metido en el medio de los 3 links de ancla (Portfolio/Servicios/Sobre Mí), así que el resaltado del scroll-spy "saltaba" un item muerto en el medio del recorrido visual.
- Reordenado `links` en `Header.astro`: Inicio → Portfolio → Servicios → Sobre Mí → Blog → Contacto (las anclas quedan contiguas, las páginas reales al final).
- Verificado con un script de Playwright que hace scroll a varias posiciones y lee las clases `is-active`: ahora resalta en secuencia limpia (Portfolio → Servicios → Sobre Mí), sin saltos.

### 2026-08-17 (sesión 4) — Mejoras de conversión/UX pedidas por el usuario
El usuario revisó el sitio y pidió mi opinión sobre qué mejorar antes de seguir con lo técnico. Propuse 4 puntos, dio el visto bueno para los 4:
- **CTA en el hero**: agregado botón "Hablemos por WhatsApp" (link real, mismo número que el footer: `wa.me/59898472684`) + botón secundario "Ver mi trabajo" (ancla a `#portfolio`). Nueva clase `.btn--outline` en `global.css`.
- **Prueba social**: agregada una fila de 3 stats bajo el CTA del hero (6 proyectos reales / 2 stacks / 100% código a medida). Deliberadamente **no** se agregaron testimonios ni citas de clientes — no hay testimonios reales disponibles y no correspondía inventarlos; los stats elegidos son datos verificables desde el propio sitio.
- **Placeholder de portada del blog**: los 3 posts sin imagen ahora muestran el isotipo de marca centrado sobre un degradé (en vez del rectángulo de color liso anterior). Clase `.post-card__placeholder` en `blog.css`.
- **Nav apretado en 800-1000px**: se revisó con capturas en 800/850/900/1000px — en realidad encaja bien en todo ese rango, no hacía falta ningún cambio (se descarta como falso positivo).
- `npm run build`: sigue en 18 páginas, sin errores. Verificado visualmente en claro y oscuro, sin errores de consola.

### 2026-08-17 (sesión 3) — Nuevo proyecto de portfolio: Atalaias Rou
- El usuario pidió agregar un 6to proyecto que no está en el sitio original: **Atalaias Rou** (`f:/proyecto astro abril 2026/atalaias-rou`), sitio de un ministerio evangélico (Atalaias Rou / IMTF Uruguay y Brasil) con portal de 20 radios en vivo + subsitios institucionales UY/BR. Deploy temporal en `https://atalaiasrou.netlify.app/` hasta pasar al dominio definitivo.
- Descripción y stack sacados del README.md real del proyecto (no inventados). Captura de portada tomada en vivo del deploy de Netlify con Playwright (con autorización explícita del usuario para sacar captura y descripción).
- Agregado `src/content/portfolio/atalaias-rou.md` (`order: 6`, mismo patrón que los otros 5) — aparece solo en el grid del home, no requirió tocar ningún componente.
- `npm run build`: 18 páginas. Verificado visualmente: la card nueva encaja bien en el grid (3×2) y la página de detalle se ve consistente con el resto.

### 2026-08-17 (sesión 2) — Commit inicial + formulario de contacto + Política de Privacidad
- Primer commit del repo (todo lo de la sesión 1: scaffold, contenido, diseño, home/blog/portfolio).
- El usuario revisó el sitio corriendo local y le pareció "más lindo que el original". Pidió mover el deploy al final (quiere verlo terminado antes de subirlo) y seguir con formulario de contacto + Política de Privacidad.
- `public/contact.php`: honeypot, validación server-side, sanitización anti header-injection, `mail()` nativo (sin dependencias). `$destinatario` queda como placeholder a propósito — no se asumió el email del usuario sin confirmar que sea el correcto para recibir mensajes del formulario.
- `src/pages/contacto/index.astro`: formulario + feedback de éxito/error vía query param (sin JS de fetch, POST normal a `/contact.php`). Agregado "Contacto" al nav del Header.
- `src/pages/politica-de-privacidad/index.astro`: redactada de cero (la real está vacía en WordPress) — refleja solo lo que el sitio hace de verdad (formulario por email, `localStorage` para dark mode, sin cookies/analítica), cita Ley N.º 18.331 (Uruguay). Linkeada desde el footer.
- `npm run build`: 17 páginas, sin errores. Verificado visualmente con Playwright: contacto (vacío y en estado `?ok=1`) y política de privacidad.

### 2026-08-17 — Arranque del proyecto
- Relevado jesuseselcamino-astro como referencia de patrón (Content Collections, script de fetch vía REST API, CLAUDE.md/ROADMAP.md).
- Relevado nestorhoracio.com vía REST API: 8 posts de blog (categorías diseño web / IA y Desarrollo web), 9 páginas (Inicio, Portfolio + 5 proyectos, Servicios, Sobre Mí, Blog, Política de Privacidad).
- Descubierto que el sitio usa Divi y la REST API no devuelve HTML final — esto no pasaba en jesuseselcamino-astro. Ver CLAUDE.md para el detalle completo.
- Definidas con el usuario las 3 decisiones técnicas pendientes: deploy (GitHub Actions + FTP, tras confirmar que el hosting no tiene SSH/Git/Node), formulario de contacto (PHP propio) y publicación de posts futuros (solo por código).
- Scaffold del proyecto + `content.config.ts` (collection `blog`) + `scripts/fetch-wp-content.mjs` con limpieza de Divi por regex.
- Migrados los 8 posts del blog, revisados a mano.
- El usuario pasó capturas de pantalla (home, página de portfolio, blog, mobile devtools) y bajó de cPanel el child theme real (`functions.php`, `style.css`, `dark-mode.js`, `menu-scroll.js`, fuente Blinker) a la raíz del proyecto. Se leyeron, se portaron los tokens de diseño a `src/styles/global.css`, se documentó el resto (header/footer/cards/dark-mode/scroll-spy/aria-labels) en CLAUDE.md sección "Diseño", se movió la fuente a `public/fonts/`, y se descartaron los archivos originales (ya no están en el repo). Aclarado además que los íconos flotantes de WhatsApp/Spotify de las capturas eran de la barra lateral de Opera, no del sitio.
- Encontrado que la REST API no sirve para Home ni para `/portfolio/`: ambas dependen del Custom Body del Theme Builder de Divi, que no se expone ahí (la REST API devolvía contenido de prueba/placeholder, no lo real). Se resolvió bajando el HTML en vivo (no la REST API) y convirtiéndolo a texto legible con un script propio. Encontrado de paso que `/portfolio/` **no está linkeada desde ningún lado** (el nav real usa `#portfolio`, un ancla en el home) — no se migra esa página, era contenido de borrador sin relación. Política de Privacidad confirmada vacía en el sitio real.
- Bajados los assets reales: 5 capturas de proyecto (`src/content/portfolio/`) y los 2 logos (`public/images/logo/`).
- Creada la collection `portfolio` (5 entradas, contenido real transcripto a mano) y construido todo el front: `Layout.astro`, `Header.astro` (dark mode + scroll-spy + menú mobile), `Footer.astro`, `index.astro` (home one-pager con el copy real: hero, 5 cards de portfolio, 4 servicios + "¿Por qué trabajar conmigo?", bio + 3 sub-secciones), `blog/index.astro` (hub) y `[slug].astro` (plantilla compartida por blog y portfolio, permalinks planos).
- `npm run build` genera las 15 páginas sin errores. Verificado visualmente con Playwright (`npx playwright screenshot`, y un script propio para click + consola): home, post de blog, detalle de portfolio, hub de blog, dark mode y menú mobile — todo renderiza correctamente, sin errores de consola.
