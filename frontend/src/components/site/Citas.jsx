import { useEffect, useRef, useState } from "react";
import { whatsappLead } from "@/lib/analytics";
import { useSite } from "@/context/SiteContext";
import { useSectionMotion } from "@/hooks/useMotion";
import { Words } from "@/components/site/Kinetic";
import { buildMessage, validateForm, waUrl } from "@/lib/whatsapp";

const EMPTY = { nombre: "", telefono: "", correo: "", ciudad: "", evento: "", fecha: "", vestido: "", diseno: "", comentarios: "" };

const Field = ({ id, label, error, children, wide }) => (
  <div className={wide ? "md:col-span-2" : ""}>
    <label htmlFor={`cita-${id}`} className="eyebrow block text-stone/80">{label}</label>
    {children}
    {error && <p id={`cita-${id}-error`} role="alert" className="mt-2 text-sm text-[#E08B7B]" data-testid={`form-error-${id}`}>{error}</p>}
  </div>
);

export const Citas = () => {
  const { content, settings, prefill } = useSite();
  const c = content.citas;
  const ref = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  useSectionMotion(ref);

  useEffect(() => { if (prefill) setForm((f) => ({ ...f, diseno: prefill.name })); }, [prefill]);

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })); };
  const input = (k, props = {}) => (
    <input id={`cita-${k}`} value={form[k]} onChange={set(k)} className="field" data-testid={`form-cita-${k}`} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `cita-${k}-error` : undefined} {...props} />
  );
  const select = (k, options, placeholder) => (
    <select id={`cita-${k}`} value={form[k]} onChange={set(k)} className="field" data-testid={`form-cita-${k}`}>
      <option value="">{placeholder}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );

  const submit = (e) => {
    e.preventDefault();
    const er = validateForm(form);
    setErrors(er);
    if (Object.keys(er).length) { setStatus(null); return; }
    if (!settings.whatsapp) { setStatus({ type: "pending" }); return; }
    const url = waUrl(settings.whatsapp, buildMessage(form));
    setStatus({ type: "sent", url });
    const win = window.open(url, "_blank");
    whatsappLead();
    if (win) win.opener = null;
  };

  return (
    <section ref={ref} id="citas" data-header="dark" data-testid="section-citas" className="relative bg-[#121110] text-ivory">
      <div className="grid grid-cols-12 gap-x-6 px-5 py-32 md:px-10 lg:px-[6vw] lg:py-48">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow text-champagne/80" data-reveal="fade">{c.eyebrow}</p>
          <Words as="h2" text={c.title} className="display mt-8 block text-6xl sm:text-7xl lg:text-[7rem]" />
          <p className="mt-8 max-w-sm font-serif text-2xl italic text-stone" data-reveal="fade">{c.line}</p>
          <div className="mt-14 space-y-3 text-sm text-stone">
            {settings.address && <p data-testid="citas-address">{settings.address}</p>}
            {settings.email && <a href={`mailto:${settings.email}`} className="hair-link" data-testid="citas-email">{settings.email}</a>}
          </div>
        </div>
        <form onSubmit={submit} noValidate className="col-span-12 mt-20 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:mt-4" data-testid="citas-form" aria-label="Solicitud de cita privada">
          <Field id="nombre" label="Nombre *" error={errors.nombre}>{input("nombre", { autoComplete: "name", placeholder: "Nombre completo" })}</Field>
          <Field id="telefono" label="Teléfono *" error={errors.telefono}>{input("telefono", { type: "tel", autoComplete: "tel", placeholder: "10 dígitos" })}</Field>
          <Field id="correo" label="Correo electrónico" error={errors.correo}>{input("correo", { type: "email", autoComplete: "email", placeholder: "nombre@correo.com" })}</Field>
          <Field id="ciudad" label="Ciudad">{input("ciudad", { autoComplete: "address-level2" })}</Field>
          <Field id="evento" label="Tipo de evento">{select("evento", c.eventTypes, "Selecciona")}</Field>
          <Field id="fecha" label="Fecha del evento">{input("fecha", { type: "date" })}</Field>
          <Field id="vestido" label="Tipo de vestido">{select("vestido", c.dressTypes, "Selecciona")}</Field>
          <Field id="diseno" label="Diseño de interés">{select("diseno", content.dresses.map((d) => d.name), "Aún no lo sé")}</Field>
          <Field id="comentarios" label="Comentarios adicionales" wide>
            <textarea id="cita-comentarios" rows={3} value={form.comentarios} onChange={set("comentarios")} className="field resize-none" data-testid="form-cita-comentarios" />
          </Field>
          <div className="flex flex-col items-start gap-6 md:col-span-2">
            <button type="submit" data-testid="form-cita-submit-btn" className="hair-link eyebrow text-champagne"><span className="dash" />Enviar solicitud por WhatsApp</button>
            <div aria-live="polite" className="min-h-[1.5rem] text-sm">
              {status?.type === "pending" && <p className="text-champagne" data-testid="citas-status-pending">Canal de citas en configuración</p>}
              {status?.type === "sent" && (
                <p className="text-stone" data-testid="citas-status-sent">Abriendo WhatsApp… Si no se abrió, <a href={status.url} target="_blank" rel="noopener noreferrer" className="underline" data-testid="citas-wa-link">continúa aquí</a>.</p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
