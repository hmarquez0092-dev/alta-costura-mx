export function pageMeta(pathname, content) {
  const brand = content.brand.name;
  const path = pathname.replace(/\/+$/, "");
  if (path === "/aviso-de-privacidad") return {
    title: `Aviso de privacidad — ${brand}`,
    description: "Datos que se solicitan, cómo se usan, transferencias y derechos ARCO.",
  };
  if (path === "/terminos") return {
    title: `Términos y condiciones — ${brand}`,
    description: "Citas privadas, contratación de prendas a medida, plazos, cancelaciones y reembolsos.",
  };
  if (path === "/admin") return { title: `Ajustes — ${brand}`, description: "Panel de administración" };
  const dress = content.dresses.find(d => path === `/vestido/${d.slug}`);
  if (dress) return {
    title: `${dress.name} — ${brand}`,
    description: dress.subtitle || dress.summary,
    image: content.media[dress.media.main]?.src,
  };
  return {
    title: `${brand} — Alta costura`,
    description: "René Fosado México: vestidos de gala y de ceremonia a medida para novias, quinceañeras y reinas de belleza. Citas privadas.",
    ogDescription: "Vestidos de gala y de ceremonia a medida para novias, quinceañeras y reinas de belleza.",
  };
}
