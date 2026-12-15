# Requirements: RENÉ FOSADO MÉXICO — Experiencia digital de alta costura

## Core Value
A cinematic, living, Spanish-language (es-MX) website that makes the visitor feel they enter the private universe of a haute-couture designer, puts each real dress at center stage and turns visits into private-appointment requests via WhatsApp.

## Personas & Roles
- **Visitante** (novias, familias de quinceañeras, reinas de belleza/certámenes, clientas de gala): explores, filters, opens dress pages, sends appointment request via WhatsApp. No login.
- **Administrador** (the designer/team): single password-protected admin panel. Edits WhatsApp number, social links, contact data; (phase 2) uploads/replaces photos and videos for every dress and section.

## Features
| id | feature | persona | phase |
|---|---|---|---|
| F-1 | Cinematic full-screen hero: 5-scene opening (texture close-up → fabric moves/light reveals → full silhouette → letter-by-letter "RENÉ FOSADO MÉXICO" → "EXPLORAR COLECCIÓN" / "SOLICITAR CITA"), no loading screen, scroll allowed immediately | Visitante | 1 |
| F-2 | Transparent header that auto-switches light/dark by section contrast; full-screen mobile menu | Visitante | 1 |
| F-3 | Video system: HTML5 video autoplay/muted/loop/playsInline, no controls, poster fallback, pause off-screen, lazy load, global discreet "pausar movimiento" toggle, respects prefers-reduced-motion | Visitante | 1 |
| F-4 | GSAP/ScrollTrigger motion: fabric-fold mask transition, multilayer parallax, mask reveals, scroll-scrubbed dress angles, dress-to-dress transition, photo→fullscreen expand (FLIP) & return, kinetic typography, atmosphere background color change per dress, photo→video crossfade, horizontal pinned runway (touch-native on mobile) | Visitante | 1 |
| F-5 | La Firma section (verified text only) | Visitante | 1 |
| F-6 | Colecciones: Novias, XV años, Reinas de belleza y certámenes, Gala, Piezas especiales — each with own palette, cover, narrative | Visitante | 1 |
| F-7 | Pasarela digital fullscreen with "01 / 08" indicator, one hero moment per dress, swipe gestures on mobile | Visitante | 1 |
| F-8 | Galería editorial (asymmetric magazine layout, interleaved videos, rest spaces, discreet category filters) | Visitante | 1 |
| F-9 | Individual dress page: main/front/back/side photos, video, embroidery close-ups, details, materials, inspiration, credits, original post link, "Consultar por este diseño"; zoom without quality loss | Visitante | 1 |
| F-10 | El Atelier: process narrative (bocetos, materiales, patronaje, corte, bordado, confección, pruebas, acabados, resultado) | Visitante | 1 |
| F-11 | El Diseñador (verified bio only) | Visitante | 1 |
| F-12 | Prensa y Pasarelas archive (verified events/press only) | Visitante | 1 |
| F-13 | Citas privadas form (nombre, teléfono, correo, ciudad, tipo de evento, fecha, tipo de vestido, diseño de interés, comentarios) → opens WhatsApp with pre-written message to admin-configured number; prefilled when coming from a dress | Visitante | 1 |
| F-14 | Footer: firm name, social links, contact, nav, aviso de privacidad page | Visitante | 1 |
| F-15 | Admin panel (password login): WhatsApp number, email, city/address, Instagram/Facebook/TikTok/YouTube/other social URLs; empty values hide their links (no dead links) | Administrador | 1 |
| F-16 | Centralized editable media/content structure (one data source for all dresses, collections, sections) with elegant neutral "material pendiente" placeholders | Admin | 1 |
| F-17 | Admin media manager: upload/replace photos & videos (Emergent Object Storage) per dress & section, edit dress texts/credits, crop focal point per dress (mobile framing) | Administrador | 2 |
| F-18 | Load the designer's real photos/videos uploaded in chat into the site | Administrador | 2 |
| F-19 | SEO (meta, OG, sitemap), accessibility, keyboard nav, performance (WebP/AVIF, WebM/MP4, preload hero) | Visitante | 1 |

## Phases
- **Phase 1** → Full public cinematic site + all motion + WhatsApp appointment + admin settings, with verified texts and neutral placeholders → F-1..F-16, F-19. Docs: `phase1/requirement.md`, `phase1/journeys.md`
- **Phase 2** → Admin media manager + load real media → F-17, F-18

## UI/UX Rules
- Spanish (México) everywhere. Palette: negro profundo #0B0A09, marfil #F4EFE6, champaña #D9C7A7 + per-dress tones (rojo fuego, azul noche, perla). Minimal gold, no artificial gradients, no shadows, no commercial cards, no big buttons, no unnecessary icons, no conventional carousels as primary resource, no bounce/particles.
- Editorial high-fashion serif display (e.g. Cormorant / Bodoni Moda / Playfair Display SC) + refined sans (e.g. Jost/Manrope) small caps tracking. Asymmetric compositions, monumental verticals, intentional negative space.
- Videos never show controls/progress/YouTube/IG embeds. Vertical videos never stretched on landscape → split editorial composition.
- Never crop faces, trains, skirts (per-dress object-position focal point).
- No invented info: only the verified text in Seed Data. No black screens during transitions.

## Integrations
- WhatsApp click-to-chat (`https://wa.me/<number>?text=...`), number from admin panel. No API key.
- Emergent Object Storage (phase 2) for media uploads.
- Admin auth: single admin password (JWT), credentials in /app/memory/test_credentials.md.
- GSAP + ScrollTrigger (free), Lenis smooth scroll optional.

## Edge Cases
- Autoplay blocked / reduced motion / "pausar movimiento" → show poster image, stop motion.
- WhatsApp number not configured → form shows "Canal de citas en configuración" and doesn't open a broken link.
- Social URL empty → icon/link hidden.
- Media missing → neutral "material pendiente" placeholder, never a black frame.

## Seed Data (verified, user-provided — do not invent beyond this)
Bio: René Fosado es un diseñador mexicano especializado en vestidos de gala y de ceremonia. Su firma, René Fosado México, crea piezas a medida para novias, quinceañeras y reinas de belleza. Pedrería que dibuja el escote, da volumen a los hombros o se suelta en flecos. Luis René Fosado Méndez, ingeniero químico de formación, generación 2015–2019 del Instituto de Estudios Superiores en Ingeniería. En Tlaxcala combina diseño de vestuario con la dirección estatal de Miss Petite; impulsa proyectos sociales de las participantes. Quote: «Una corona en la cabeza solamente es fierro sin una misión».

Dresses (8):
1. Perlas del Pacífico — Miss World, Hyderabad, India, mayo 2025 (World Designer Award, publ. 21 may 2025, Top Model, 72.ª edición, Trident Hyderabad), Maryely Leal; minivestido de malla transparente manga larga, perlas a mano siguiendo la cintura, hileras en falda.
2. Gala roja — Eduarda Braum, Miss Supranational 2025, sesión en Monterrey; pedrería del escote a la cintura en punta, falda con abertura lateral; publicada en revista Miss Estado de México abril 2026 p.79.
3. Noche estrellada — XV años, marzo 2026, bocetos + vestido; corpiño negro, destellos en escote dispersos a cintura, falda de gran volumen.
4. El movimiento del fuego — Gisell Guevara, representante de Chihuahua, agosto 2026; rojo, aplicaciones desde cintura, enmarcan escote, se abren sobre hombros, motivo en puños.
5. Miss México — Cassandra García Olea (Morelos), 30 nov 2025, Santiago, Nuevo León, ronda de preguntas de las cinco finalistas; esa noche coronada Miss México.
6. Carnaval de Huauchinango — febrero 2026, Sierra Norte de Puebla, desfile.
7. Gala Cosmo — septiembre 2026, Querétaro, representante del Estado de México, Miss México.
8. Wonderful Teen International — noviembre 2026, El Salvador, Mónica Navarro (México), traje de noche gran final.
Plus: Miss Petite México, Tlaxcala, octubre 2026 — vestuario apertura traje de baño y representantes de Tlaxcala en entrevista con jurado.
Press: Revista Miss Estado de México, edición especial abril 2026, créditos de vestuario pp. 62–63, foto p.79. Periódico Enfoque, 24 sep 2026 (crónica ViveTlaxcala), declaraciones sobre Miss Petite México.
UPDATE (user-confirmed): Video A = new piece "Noir Sculpté" (black, from PDFs); Video B = new piece "Luz en movimiento" (silver halter); Video C = El movimiento del fuego (Gisell Guevara); Video D = Eduarda Braum red dress, ALSO worn by Cassandra García Olea at Miss México → dresses 2 and 5 merged. New piece "Arquitectura de cristal" (silver asymmetric, photo). Pasarela indicator uses real count (NN / NN).
No material fields (materials, techniques) beyond what's stated; unknown fields show nothing (not invented).
