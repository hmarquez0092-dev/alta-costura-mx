// Run against the deployed origin. A meta "index" cannot override a noindex header.
const url = new URL(process.argv[2]);
const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
if (!response.ok) throw new Error(`HTTP ${response.status} — ${response.url}`);
const target = new URL(response.url);
const html = await response.text();
if (!/<html\b/i.test(html)) throw new Error("La respuesta no es HTML.");
const directives = [response.headers.get("x-robots-tag") || ""];
for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
  if (/\bname=["']?(robots|googlebot)\b/i.test(tag)) directives.push(tag);
}
const blocked = directives.some(value => /\b(noindex|none)\b/i.test(value));
console.log(target.origin, directives.join(" ") || "Sin directivas de exclusión");
const preview = target.hostname.endsWith(".preview.emergentagent.com");
if (preview !== blocked) {
  throw new Error(preview ? "Falta noindex en la vista previa." : "Revisa noindex en el servidor o CDN de producción.");
}
