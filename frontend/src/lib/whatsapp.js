export const FORM_FIELDS = [
  ["nombre", "Nombre"],
  ["telefono", "Teléfono"],
  ["correo", "Correo electrónico"],
  ["ciudad", "Ciudad"],
  ["evento", "Tipo de evento"],
  ["fecha", "Fecha del evento"],
  ["vestido", "Tipo de vestido"],
  ["diseno", "Diseño de interés"],
  ["comentarios", "Comentarios adicionales"],
];

const formatDate = (iso) => {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
};

export const buildMessage = (form) => {
  const lines = FORM_FIELDS.filter(([k]) => (form[k] || "").trim()).map(
    ([k, label]) => `${label}: ${k === "fecha" ? formatDate(form[k]) : form[k].trim()}`
  );
  return ["Hola, René Fosado México. Me gustaría solicitar una cita privada.", "", ...lines].join("\n");
};

export const waUrl = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export const validateForm = (form) => {
  const e = {};
  if (!form.nombre.trim()) e.nombre = "Escribe tu nombre.";
  const digits = form.telefono.replace(/\D/g, "");
  if (!form.telefono.trim()) e.telefono = "Escribe un teléfono de contacto.";
  else if (digits.length < 10 || /[^\d\s+()-]/.test(form.telefono)) e.telefono = "Escribe un teléfono válido de al menos 10 dígitos.";
  if (form.correo.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.correo.trim())) e.correo = "El correo electrónico no es válido.";
  return e;
};
