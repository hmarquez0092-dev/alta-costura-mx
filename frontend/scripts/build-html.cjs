const fs = require("node:fs");
const path = require("node:path");

const output = path.resolve(__dirname, "../build");
const index = path.join(output, "index.html");
const manifest = require("../build/asset-manifest.json");
const template = fs.readFileSync(index, "utf8");

// CRA emits a single small Tailwind stylesheet. Keep the hashed font URLs intact.
const css = fs.readFileSync(path.join(output, manifest.files["main.css"]), "utf8");
const html = template.replace(/<link [^>]*href="[^"]*\/static\/css\/main\.[^"]+\.css"[^>]*>/,
  () => `<style>${css.replace(/\/\*# sourceMappingURL=.*?\*\//g, "")}</style>`);
if (html === template) throw new Error("No se encontró el CSS de la portada.");

const content = require("../../backend/seed/content.json");
const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const snapshot = JSON.stringify(content).replaceAll("<", "\\u003c");

// Use only public copy. The preview hostname must never be the business URL.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: content.brand.name,
  description: content.firma.paragraphs.join(" "),
};
if (process.env.SITE_URL) {
  const origin = new URL(process.env.SITE_URL);
  if (origin.protocol !== "https:" || origin.hostname.endsWith(".preview.emergentagent.com")) {
    throw new Error("SITE_URL requiere el dominio HTTPS de producción.");
  }
  organization.url = origin.origin;
  organization.logo = new URL(content.brand.logoInk, origin).href;
}
const schema = JSON.stringify(organization).replaceAll("<", "\\u003c");

async function build() {
  // Bundle the same components used by CRA for Node. Do not ship the renderer.
  const bundle = path.join(__dirname, ".render.cjs");
  require("esbuild").buildSync({
    entryPoints: [path.join(__dirname, "render.jsx")],
    platform: "node", bundle: true, outfile: bundle, jsx: "automatic",
    loader: { ".js": "jsx", ".css": "empty" },
    alias: { "@": path.resolve(__dirname, "../src") },
    external: ["react", "react-dom", "react-router-dom"],
    define: { "process.env.NODE_ENV": '"production"' },
  });
  try {
    const { render } = require(bundle);
    const routes = ["/", "/aviso-de-privacidad", "/terminos", ...content.dresses.map(d => `/vestido/${d.slug}`)];
    for (const route of routes) {
      if (!/^\/(?:vestido\/)?[a-z0-9-]*$/.test(route)) throw new Error(route);
      const { markup, meta } = await render(route, content);
      if (!markup.includes("<h1") || markup.includes("<!--$!-->")) throw new Error(`HTML incompleto en ${route}`);
      const head = html
        .replace("</head>", () => route === "/" ? `<script type="application/ld+json">${schema}</script></head>` : "</head>")
        .replace(/<title>.*?<\/title>/, () => `<title>${escape(meta.title)}</title>`)
        .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(meta.description))
        .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + escape(meta.title))
        .replace(/(<meta property="og:description" content=")[^"]*/, (_, start) => start + escape(meta.ogDescription || meta.description))
        .replace(/(<meta property="og:image" content=")[^"]*/, (_, start) => start + escape(meta.image || "/og-image.jpg"))
        .replace(/<link rel="preload" as="image"[^>]*>/g, "");
      // React emits image hints in front of a fragment. Hoist those into the head.
      const hints = markup.match(/^(?:<link rel="preload"[^>]*>)+/)?.[0] || "";
      const body = markup.slice(hints.length);
      const doc = head.replace('<meta name="theme-color"', () => hints + '<meta name="theme-color"').replace('<div id="root"></div>',
        () => `<div id="root">${body}</div><script id="site-content" type="application/json" data-path="${route}">${snapshot}</script>`);
      if (!doc.includes('id="site-content"')) throw new Error("Falta el contenedor de React");
      const directory = path.join(output, route);
      fs.mkdirSync(directory, { recursive: true });
      fs.writeFileSync(path.join(directory, "index.html"), doc);
    }
    // Authenticated data must never be included in a static page.
    fs.mkdirSync(path.join(output, "admin"), { recursive: true });
    fs.writeFileSync(path.join(output, "admin/index.html"),
      html.replace("</head>", '<meta name="robots" content="noindex,nofollow"></head>')
        .replace(/<link rel="preload" as="image"[^>]*>/g, ""));
    console.log(`HTML generado para ${routes.length} rutas públicas.`);
  } finally {
    fs.rmSync(bundle, { force: true });
  }
}
build().catch(error => { console.error(error); process.exitCode = 1; });
