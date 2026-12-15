import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSite } from "@/context/SiteContext";
import { Footer } from "@/components/site/Footer";

const SECTIONS = [
  ["Responsable", "René Fosado México es responsable del tratamiento de los datos personales que usted comparte a través de este sitio."],
  ["Datos que se solicitan", "Nombre, teléfono, correo electrónico, ciudad, tipo y fecha del evento, tipo de vestido, diseño de interés y comentarios, únicamente cuando usted los escribe en el formulario de citas privadas."],
  ["Cómo se usan", "El formulario no almacena sus datos en este sitio: al enviarlo, se redacta un mensaje que usted mismo envía por WhatsApp. Los datos se utilizan sólo para atender su solicitud de cita y dar seguimiento a su consulta."],
  ["Transferencias", "Sus datos no se venden ni se comparten con terceros para fines distintos a la atención de su solicitud. El envío del mensaje está sujeto también a las políticas de privacidad de WhatsApp."],
  ["Derechos ARCO", "Usted puede solicitar el acceso, rectificación, cancelación u oposición al tratamiento de sus datos, así como revocar su consentimiento, a través de los medios de contacto publicados en este sitio."],
  ["Cambios a este aviso", "Cualquier modificación a este aviso de privacidad se publicará en esta misma página."],
];

export default function Privacy() {
  const { content, settings } = useSite();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Aviso de privacidad — René Fosado México";
  }, []);
  if (!content) return <div className="min-h-screen bg-ivory" />;
  return (
    <div className="bg-ivory text-ink" data-testid="privacy-page">
      <header className="flex items-center justify-between px-5 py-5 md:px-10 lg:px-14">
        <Link to="/" aria-label="Volver al inicio" data-testid="privacy-home-link"><img src={content.brand.monoInk} alt="René Fosado México" className="h-7 w-9 object-contain" /></Link>
        <Link to="/" className="eyebrow hair-link" data-testid="privacy-back-link">Volver al inicio</Link>
      </header>
      <main className="grid grid-cols-12 gap-x-6 px-5 pb-40 pt-24 md:px-10 lg:px-[6vw] lg:pt-36">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow text-ink/50">Legal</p>
          <h1 className="display mt-8 text-5xl sm:text-6xl lg:text-7xl">Aviso de privacidad</h1>
        </div>
        <div className="col-span-12 mt-16 space-y-12 lg:col-span-6 lg:col-start-7 lg:mt-4">
          {SECTIONS.map(([t, p]) => (
            <section key={t} className="border-t border-ink/15 pt-6">
              <h2 className="eyebrow mb-4 text-ink/60">{t}</h2>
              <p className="font-serif text-xl leading-relaxed text-ink/85">{p}</p>
            </section>
          ))}
          {settings.email && <p className="text-sm text-ink/70">Contacto: <a className="underline" href={`mailto:${settings.email}`}>{settings.email}</a></p>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
