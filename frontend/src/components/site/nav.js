export const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "la-firma", label: "La Firma" },
  { id: "colecciones", label: "Colecciones" },
  { id: "pasarela", label: "Pasarela" },
  { id: "galeria", label: "Galería" },
  { id: "atelier", label: "El Atelier" },
  { id: "disenador", label: "El Diseñador" },
  { id: "prensa", label: "Prensa y Pasarelas" },
  { id: "citas", label: "Citas privadas" },
];

export const SOCIALS = [
  ["instagram", "Instagram"],
  ["facebook", "Facebook"],
  ["tiktok", "TikTok"],
  ["youtube", "YouTube"],
  ["x", "X"],
];

export const socialLinks = (s) => {
  const list = SOCIALS.filter(([k]) => s[k]).map(([k, label]) => ({ key: k, label, url: s[k] }));
  if (s.other_url) list.push({ key: "other", label: s.other_name || "Otra red", url: s.other_url });
  return list;
};
