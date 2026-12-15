# Phase 1 — Sitio cinematográfico público + citas por WhatsApp + panel de ajustes
Version: phase-1
Goal: Deliver the complete, living public site (all 11 sections, full motion system, video system) using verified texts from overview.md Seed Data and elegant neutral "material pendiente" placeholders; appointment form opens WhatsApp to the admin-configured number; admin can set contact + social links. See `/app/memory/product/overview.md`.

## Functional requirements
- REQ-1 [always] The system shall render the hero at 100% viewport height with a 5-scene opening ending in "EXPLORAR COLECCIÓN" and "SOLICITAR CITA".
- REQ-2 [always] The system shall reveal "RENÉ FOSADO MÉXICO" letter by letter in the hero.
- REQ-3 [always] The system shall allow scrolling immediately on load without any mandatory intro or loader longer than 600 ms (interpreted).
- REQ-4 [always] The system shall render every video with autoplay, muted, loop, playsInline and no visible controls.
- REQ-5 [unwanted] If autoplay is blocked or a video fails, then the system shall show its poster image (or the neutral placeholder) instead of a black frame.
- REQ-6 [event] When a video leaves the viewport, the system shall pause it.
- REQ-7 [event] When the visitor activates the discreet "Pausar movimiento" control, the system shall pause all videos and scroll animations and change the label to "Reanudar movimiento".
- REQ-8 [state] While the OS prefers reduced motion, the system shall disable scrubbed/parallax animations.
- REQ-9 [always] The system shall keep the header transparent over visuals and switch its text color by section contrast.
- REQ-10 [event] When the mobile menu button is tapped, the system shall open a full-screen menu with all section links.
- REQ-11 [always] The system shall reveal the section after the hero with an organic fabric-fold mask driven by scroll.
- REQ-12 [always] The system shall apply multilayer parallax, mask reveals and line/word kinetic typography across sections.
- REQ-13 [always] The system shall include one scroll-scrubbed sequence revealing different angles of a dress.
- REQ-14 [always] The system shall transition the page background color toward each dress's palette as it enters.
- REQ-15 [always] The system shall crossfade a dress photo into its matching video when both exist.
- REQ-16 [always] The system shall provide a pinned horizontal runway driven by vertical scroll on desktop.
- REQ-17 [state] While on touch/mobile, the system shall present the runway as native horizontal swipe.
- REQ-18 [always] The system shall show an editorial indicator "01 / 08" … "08 / 08" in the Pasarela digital.
- REQ-19 [always] The system shall show the sections Inicio, La Firma, Colecciones, Pasarela, Galería, El Atelier, El Diseñador, Prensa y Pasarelas, Citas privadas, Pie de página.
- REQ-20 [always] The system shall present 5 collections (Novias, XV años, Reinas de belleza y certámenes, Gala, Piezas especiales) each with its own palette and cover.
- REQ-21 [event] When a gallery category filter is selected, the system shall show only that category's pieces.
- REQ-22 [event] When a dress is selected, the system shall expand its photo from its position to full screen and open the dress experience.
- REQ-23 [event] When the dress experience is closed, the system shall return the photo smoothly to its original position.
- REQ-24 [always] The dress page shall show the available fields (main, frontal, posterior, lateral, video, bordados, detalles, materiales, inspiración, créditos, publicación original) and omit fields without verified data.
- REQ-25 [event] When a detail image is tapped, the system shall open a zoom view at full resolution.
- REQ-26 [always] The system shall show only verified texts from overview.md Seed Data; no invented biography, awards, clients or materials.
- REQ-27 [always] The system shall show the 8 dresses and the press/runway archive listed in Seed Data.
- REQ-28 [always] The appointment form shall have fields Nombre, Teléfono, Correo electrónico, Ciudad, Tipo de evento, Fecha del evento, Tipo de vestido, Diseño de interés, Comentarios adicionales.
- REQ-29 [event] When "Consultar por este diseño" is clicked, the system shall scroll/open the form with "Diseño de interés" prefilled with that dress.
- REQ-30 [event] When a valid form is submitted, the system shall open `https://wa.me/<admin number>` with a pre-written Spanish message containing all filled fields.
- REQ-31 [unwanted] If Nombre or Teléfono is empty or the email is malformed, then the system shall show inline Spanish errors and not open WhatsApp.
- REQ-32 [unwanted] If no WhatsApp number is configured, then the system shall show "Canal de citas en configuración" and not open any link.
- REQ-33 [event] When the admin logs in with the correct password, the system shall show the settings panel at /admin.
- REQ-34 [unwanted] If the password is wrong, then the system shall show "Contraseña incorrecta".
- REQ-35 [event] When the admin saves WhatsApp, email, city/address and social URLs (Instagram, Facebook, TikTok, YouTube, X, otra), the system shall persist them and the public site shall use them on next load.
- REQ-36 [unwanted] If a social/contact value is empty, then the system shall hide that link everywhere.
- REQ-37 [unwanted] If a WhatsApp number contains non-digits or under 10 digits, then the system shall reject it with "Número inválido".
- REQ-38 [always] The system shall load all dresses/collections/sections media from one centralized editable data source.
- REQ-39 [always] The footer shall show firm name, configured social links, contact, navigation and link to "Aviso de privacidad" page.
- REQ-40 [always] The system shall provide meta title/description, OG tags, semantic headings, keyboard focus states and alt texts.
- REQ-41 [unwanted] If an unauthenticated request hits the settings write API, then the system shall return 401.

## Quality requirements
```
Q-1  Tag: Performance.HeroFirstPaint
     Scale: seconds to hero visual (poster) visible on 4G mobile
     Meter: Lighthouse mobile, 3 runs
     Must: 3.0  Plan: 1.8
Q-2  Tag: Motion.Smoothness
     Scale: dropped-frame jank while scrolling desktop
     Meter: human + Chrome perf trace
     Must: no visible stutter >100ms  Plan: ~60 FPS
Q-3  Tag: Visual.NoBlackFrames
     Scale: count of black/empty frames during transitions & video loops
     Meter: scroll through all sections, desktop + mobile, 2 runs
     Must: 0  Plan: 0
Q-4  Tag: Visual.Framing
     Scale: dresses with faces/trains/skirts cropped at 390px & 1440px
     Meter: screenshots
     Must: 0  Plan: 0
Q-5  Tag: Network.LazyVideo
     Scale: videos downloaded on initial load
     Meter: network panel
     Must: ≤2 (hero only)  Plan: 1
Q-6  Tag: Trust.NoDeadLinks
     Scale: buttons/links with no function
     Meter: click every link/button
     Must: 0  Plan: 0
Q-7  Tag: Mobile.Layout
     Scale: horizontal overflow / overlapping text at 390px
     Meter: screenshots per section
     Must: 0  Plan: 0
Q-8  Tag: Brand.Aesthetic
     Scale: looks like a luxury fashion campaign, not a template/e-shop
     Meter: human
     Must: no cards/e-commerce look  Plan: Awwwards-level
```
