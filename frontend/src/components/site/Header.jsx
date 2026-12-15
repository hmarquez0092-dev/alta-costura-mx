import { lazy, Suspense, useEffect, useState } from "react";
import { useSite } from "@/context/SiteContext";
import { scrollToId } from "@/lib/motion";
import { NAV } from "@/components/site/nav";

const MobileMenu = lazy(() => import("@/components/site/MobileMenu").then(m => ({ default: m.MobileMenu })));

const DESKTOP = NAV.filter((n) => !["inicio", "citas"].includes(n.id));

// Reads the section under the header line and flips ink/ivory accordingly.
const useHeaderTone = () => {
  const [tone, setTone] = useState("dark");
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const els = document.elementsFromPoint(window.innerWidth / 2, 34);
      const sec = els.map((el) => el.closest("[data-header]")).find((el) => el && !el.closest("header"));
      if (sec) setTone(sec.dataset.header);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return tone;
};

export const Header = () => {
  const { content } = useSite();
  const tone = useHeaderTone();
  const [open, setOpen] = useState(false);
  const light = tone === "light";
  const go = (id) => scrollToId(id);

  return (
    <>
      <header
        data-testid="site-header"
        data-tone={tone}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ease-couture ${light ? "text-ink" : "text-ivory"}`}
      >
        <div className="flex items-center justify-between px-5 py-5 md:px-10 lg:px-14">
          <button type="button" onClick={() => go("inicio")} data-testid="nav-brand-logo" aria-label="René Fosado México — inicio" className="flex items-center gap-4">
            <span className="relative block h-7 w-9">
              <img src={content.brand.monoIvory} alt="" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${light ? "opacity-0" : "opacity-100"}`} />
              <img src={content.brand.monoInk} alt="" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${light ? "opacity-100" : "opacity-0"}`} />
            </span>
            <span className="eyebrow hidden sm:block">René Fosado <span className="opacity-50">México</span></span>
          </button>
          <nav aria-label="Principal" className="hidden items-center gap-8 xl:flex">
            {DESKTOP.map((n) => (
              <button key={n.id} type="button" onClick={() => go(n.id)} data-testid={`nav-link-${n.id}`} className="hair-link eyebrow !tracking-[0.26em] opacity-80 transition-opacity hover:opacity-100">
                {n.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => go("citas")} data-testid="nav-link-citas" className="hair-link eyebrow hidden md:inline-flex">
              Citas privadas
            </button>
            <button type="button" onClick={() => setOpen(true)} data-testid="mobile-menu-button" aria-expanded={open} aria-controls="menu-completo" className="eyebrow flex items-center gap-3 xl:hidden">
              Menú
              <span className="flex w-6 flex-col gap-[5px]"><span className="h-px w-full bg-current" /><span className="h-px w-2/3 self-end bg-current" /></span>
            </button>
          </div>
        </div>
      </header>
      {open && <Suspense fallback={null}><MobileMenu open onClose={() => setOpen(false)} /></Suspense>}
    </>
  );
};
