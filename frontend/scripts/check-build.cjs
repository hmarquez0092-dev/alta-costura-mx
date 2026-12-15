// Run after the production build. These tests inspect the response before JS.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const content = require("../../backend/seed/content.json");
const read = route => fs.readFileSync(path.join(__dirname, "../build", route, "index.html"), "utf8");
const routes = ["/", "/aviso-de-privacidad", "/terminos", ...content.dresses.map(d => "/vestido/" + d.slug)];
for (const route of routes) {
  const html = read(route);
  const head = html.split("</head>")[0];
  const body = html.split('<script id="site-content"')[0].split("<body>")[1];
  assert.match(head, /<title>[^<]+<\/title>/);
  assert.match(head, /<meta name="description" content="[^"]+"/);
  assert.doesNotMatch(head, /name="robots"[^>]+noindex|fonts\.googleapis|fonts\.gstatic|rel="stylesheet"/i);
  assert.match(body, /<h1\b/);
  assert.match(body, /href="\/terminos"[^>]*>Términos y condiciones</);
  assert(html.includes(`data-path="${route}"`), route);
  const dress = content.dresses.find(d => route === "/vestido/" + d.slug);
  if (dress) assert(body.includes(`data-testid="dress-name">${dress.name}</h1>`), route);
}
const home = read("/");
const json = home.match(/<script type="application\/ld\+json">(.+?)<\/script>/);
assert(json && json.index < home.indexOf("</head>"));
const org = JSON.parse(json[1]);
assert.equal(org["@type"], "Organization");
assert.equal(org.name, content.brand.name);
assert.equal(org.description, content.firma.paragraphs.join(" "));
const poster = home.match(/<img [^>]*hero-film\.webp[^>]*>/)?.[0] || "";
assert.match(poster, /loading="eager"/);
assert.match(poster, /fetchpriority="high"/i);
assert.doesNotMatch(home, /<source[^>]*src="[^"]*\.(webm|mp4)"/);
assert.match(read("/admin"), /name="robots" content="noindex/);
assert.doesNotMatch(read("/admin"), /id="site-content"/);
console.log(`Verificadas ${routes.length} páginas públicas y la exclusión de administración.`);
