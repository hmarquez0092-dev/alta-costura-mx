import { Link, useLocation, useNavigate } from "react-router-dom";
import { whatsappLead } from "@/lib/analytics";
import { useSite } from "@/context/SiteContext";
import { scrollToId } from "@/lib/motion";
import { NAV, socialLinks } from "@/components/site/nav";

export const Footer = () => {
  const { content, settings } = useSite();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const socials = socialLinks(settings);
  const go = (id) => (pathname === "/" ? scrollToId(id) : navigate(`/#${id}`));

  return (
    <footer data-header="dark" data-testid="site-footer" className="relative bg-ink text-ivory">
      <div className="grid grid-cols-12 gap-x-6 gap-y-16 px-5 pb-24 pt-32 md:px-10 lg:px-[6vw]">
        <div className="col-span-12 lg:col-span-5">
          <img loading="lazy" decoding="async" width="1083" height="730" src={content.brand.logoIvory} alt="René Fosado México" className="w-56 lg:w-72" data-testid="footer-logo" />
          <p className="mt-10 font-serif text-2xl italic text-stone">Alta costura · México</p>
        </div>
        <nav aria-label="Pie de página" className="col-span-6 lg:col-span-2 lg:col-start-7">
          <p className="eyebrow mb-6 text-champagne/70">Secciones</p>
          <ul className="space-y-3">
            {NAV.map((n) => (
              <li key={n.id}><button type="button" onClick={() => go(n.id)} className="hair-link text-sm text-ivory/80" data-testid={`footer-nav-${n.id}`}>{n.label}</button></li>
            ))}
          </ul>
        </nav>
        <div className="col-span-6 lg:col-span-3 lg:col-start-10">
          <p className="eyebrow mb-6 text-champagne/70">Contacto</p>
          <ul className="space-y-3 text-sm text-ivory/80">
            {settings.address && <li data-testid="footer-address">{settings.address}</li>}
            {settings.email && <li><a href={`mailto:${settings.email}`} className="hair-link" data-testid="footer-email">{settings.email}</a></li>}
            {settings.whatsapp && <li><a onClick={whatsappLead} href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hair-link" data-testid="footer-whatsapp">WhatsApp</a></li>}
            <li><button type="button" onClick={() => go("citas")} className="hair-link" data-testid="footer-citas">Solicitar cita privada</button></li>
          </ul>
          {socials.length > 0 && (
            <>
              <p className="eyebrow mb-6 mt-12 text-champagne/70">Redes</p>
              <ul className="space-y-3 text-sm text-ivory/80">
                {socials.map((s) => (
                  <li key={s.key}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hair-link" data-testid={`footer-social-${s.key}`}>{s.label}</a></li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-4 border-t border-ivory/10 px-5 py-8 text-xs text-stone/70 md:flex-row md:items-center md:justify-between md:px-10 lg:px-[6vw]">
        <p>© {new Date().getFullYear()} René Fosado México</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/aviso-de-privacidad" className="hair-link" data-testid="footer-privacy-link">Aviso de privacidad</Link>
          <Link to="/terminos" className="hair-link" data-testid="footer-terms-link">Términos y condiciones</Link>
        </div>
      </div>
    </footer>
  );
};
