# PRD — René Fosado México (Phase 1)

## Original problem statement
Spanish (es-MX) cinematic haute-couture website for designer René Fosado (pageant queens, XV años, novias, gala). Awwwards-level editorial art direction (black #0B0A09 / ivory #F4EFE6 / champagne #D9C7A7, Bodoni Moda + Cormorant + Manrope). Full spec: /app/memory/product/overview.md, phase1/requirement.md, phase1/journeys.md (acceptance criteria). Only verified texts; WhatsApp appointment flow; single-password admin for contact/social settings; media in one central data source.

## Architecture
- Backend FastAPI (`/app/backend/server.py`): `GET /api/content` (central content), `GET /api/settings` (public), `PUT /api/settings` (JWT, 401 otherwise), `POST /api/admin/login`, `GET /api/admin/me`, `GET /api/sitemap.xml`, `/api/openapi.json`.
- Central content: `/app/backend/seed/content.json` → Mongo `site_content` (re-seeded automatically when `version` changes). Settings in Mongo `site_settings` (Instagram default, WhatsApp empty).
- Media derivatives: `/app/frontend/public/media/{video,poster,still,photo,brand}`; build script `/app/scripts/build_media.sh` (ffmpeg loops WebM+MP4 no audio, WebP posters). Every media entry has `dressSlug` + `source`.
- Frontend: React + Tailwind + GSAP/ScrollTrigger/Flip + Lenis. Routes `/`, `/vestido/:slug` (overlay nested over home), `/aviso-de-privacidad`, `/admin`.

## Implemented (2026-12-15)
- 5-scene hero (film clip-path close-up → light → silhouette, letter-by-letter name, CTAs), contrast-aware header, full-screen mobile menu, global "Pausar/Reanudar movimiento", reduced-motion support.
- Fabric-fold SVG curtain transition, multilayer parallax, mask reveals, kinetic words, scrubbed quote.
- La Firma, Pieza estelar (Perlas del Pacífico staircase "descent" pinned chapter), Colecciones (5 palettes, sticky cover), Estudio de movimiento (scroll-scrubbed 4 angles of Luz en movimiento), Pasarela (desktop pinned horizontal / mobile native swipe, "01 / 10", per-dress atmosphere), Galería (asymmetric, interleaved films, Flip filters), dress overlay (clip-path FLIP expand/return, zoom, dress-to-dress wipe, photo→video crossfade), Atelier, El Diseñador, Prensa y Pasarelas, Citas → wa.me, Footer, Aviso de privacidad, Admin settings.
- 10 pieces after user content updates (merged Gala roja + Miss México; Perlas del Pacífico = staircase pearl-fringe dress; new Noir Sculpté, Luz en movimiento, Arquitectura de cristal).

## Backlog
- P0: none open (pin-order + WhatsApp double-open bugs fixed after iteration_1).
- P1 (Phase 2): admin media manager (Emergent Object Storage) to upload/replace media per dress & section, edit texts/credits, focal point per dress.
- P1: real photos for remaining pieces (Noche estrellada, Gala Cosmo, Carnaval, Wonderful Teen, Novias/XV covers, designer portrait).
- P2: higher-resolution source videos; lifespan handler instead of on_event; optional AVIF variants.
