import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSite } from "@/context/SiteContext";
import { Footer } from "@/components/site/Footer";

export function LegalPage({ id, title, sections }) {
  const { content, settings } = useSite();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  if (!content) return <div className="min-h-screen bg-ivory" />;
  return (
    <div className="bg-ivory text-ink" data-testid={`${id}-page`}>
      <header className="flex items-center justify-between px-5 py-5 md:px-10 lg:px-14">
        <Link to="/" aria-label="Volver al inicio" data-testid={`${id}-home-link`}><img src={content.brand.monoInk} alt="René Fosado México" className="h-7 w-9 object-contain" /></Link>
        <Link to="/" className="eyebrow hair-link" data-testid={`${id}-back-link`}>Volver al inicio</Link>
      </header>
      <main className="grid grid-cols-12 gap-x-6 px-5 pb-40 pt-24 md:px-10 lg:px-[6vw] lg:pt-36">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow text-ink/65">Legal</p>
          <h1 className="display mt-8 text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
        </div>
        <div className="col-span-12 mt-16 space-y-12 lg:col-span-6 lg:col-start-7 lg:mt-4">
          {sections.map(([t, p]) => (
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
