import { useEffect, useRef } from "react";
import { gsap, lockScroll, unlockScroll, scrollToId } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";
import { NAV } from "@/components/site/nav";

export const MobileMenu = ({ open, onClose }) => {
  const { content, animationsOn } = useSite();
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    lockScroll();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    if (animationsOn) {
      gsap.fromTo(ref.current, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" });
      gsap.fromTo(ref.current.querySelectorAll(".mm-item"), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.05, delay: 0.35 });
    }
    ref.current.querySelector("button")?.focus();
    return () => { window.removeEventListener("keydown", onKey); unlockScroll(); };
  }, [open, animationsOn, onClose]);

  if (!open) return null;
  const go = (id) => {
    onClose();
    requestAnimationFrame(() => scrollToId(id, true));
  };

  return (
    <div ref={ref} id="menu-completo" role="dialog" aria-modal="true" aria-label="Menú" data-testid="mobile-menu" data-lenis-prevent className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink text-ivory">
      <div className="flex items-center justify-between px-5 py-5 md:px-10">
        <img src={content.brand.monoIvory} alt="René Fosado México" className="h-7 w-9 object-contain" />
        <button type="button" onClick={onClose} data-testid="mobile-menu-close" className="eyebrow hair-link">Cerrar</button>
      </div>
      <nav aria-label="Secciones" className="flex flex-1 flex-col justify-center gap-1 px-6 pb-16 md:px-16">
        {NAV.map((n, i) => (
          <span key={n.id} className="kw block">
            <button type="button" onClick={() => go(n.id)} data-testid={`mobile-nav-${n.id}`} className="mm-item kw-i group flex items-baseline gap-5 py-1 text-left">
              <span className="mono-num text-champagne/60">{String(i + 1).padStart(2, "0")}</span>
              <span className="display text-[2.1rem] transition-colors duration-500 group-hover:text-champagne sm:text-5xl">{n.label}</span>
            </button>
          </span>
        ))}
      </nav>
    </div>
  );
};
