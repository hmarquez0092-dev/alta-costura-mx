import { useLayoutEffect, useRef } from "react";
import { gsap, scrollToId } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";

const Img = ({ m, className = "", position = "50% 30%" }) => (
  <picture>
    {m.full && <source media="(min-width: 1024px)" srcSet={`${m.src} 1x, ${m.full} 2x`} />}
    <img src={m.src} alt={m.alt} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover ${className}`} style={{ objectPosition: position }} />
  </picture>
);

// Protagonist chapter: a scroll "descent" down the staircase, light turning from ivory to warm amber.
export const Estelar = () => {
  const { content, animationsOn, openDress, setPrefill } = useSite();
  const e = content.estelar;
  const dress = content.dresses.find((d) => d.slug === e.dress);
  const M = content.media;
  const ref = useRef(null);
  const plate = useRef(null);

  useLayoutEffect(() => {
    if (!animationsOn) return undefined;
    const sec = ref.current;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    // Follow the actual scrubbed background. Crossfading foreground and background
    // simultaneously makes them indistinguishable in the middle of the transition.
    const syncContrast = () => {
      const [r, g, b] = gsap.utils.splitColor(sec.style.backgroundColor).map(channel => {
        const c = channel / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      sec.dataset.header = y > 0.179 ? "light" : "dark";
      sec.style.color = y > 0.2 ? "#0B0A09" : y > 0.179 ? "#000" : y > 0.15 ? "#fff" : "#F4EFE6";
      sec.style.setProperty("--accent", y < 0.11 ? dress.palette.accent : "currentColor");
    };
    const ctx = gsap.context(() => {
      const st = desktop
        ? { trigger: sec, pin: true, start: "top top", end: "+=260%", scrub: 0.8, refreshPriority: 3 }
        : { trigger: sec, start: "top 70%", end: "bottom bottom", scrub: 0.8 };
      const tl = gsap.timeline({
        scrollTrigger: st, onUpdate: syncContrast,
      });
      tl.fromTo(sec, { backgroundColor: "#F1E9DC" }, { backgroundColor: "#C9A06C", ease: "none", duration: 0.7 }, 0)
        .to(sec, { backgroundColor: dress.palette.bg, ease: "none", duration: 0.9 }, 0.7)
        .fromTo(".es-main", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1.3 }, 0)
        .fromTo(".es-main img", { yPercent: -10, scale: 1.16 }, { yPercent: 0, scale: 1, ease: "none", duration: 2.2 }, 0)
        .fromTo(".es-step", { opacity: 0, y: -18 }, { opacity: 1, y: 0, stagger: 0.32, duration: 0.45 }, 0.55)
        .fromTo(".es-rule", { scaleX: 0 }, { scaleX: 1, stagger: 0.32, duration: 0.45 }, 0.55)
        .fromTo(".es-detail", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8 }, 1.5)
        .fromTo(".es-lateral", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 }, 2.3)
        .to({}, { duration: 0.4 });
    }, sec);
    syncContrast();
    return () => {
      ctx.revert();
      sec.style.removeProperty("color");
      sec.style.removeProperty("--accent");
      sec.dataset.header = "dark";
    };
  }, [animationsOn, dress]);

  const consult = () => { setPrefill({ name: dress.name, at: Date.now() }); scrollToId("citas"); };

  return (
    <section ref={ref} id="pieza-estelar" data-header="dark" data-testid="section-estelar" className="relative overflow-hidden text-ivory lg:h-[100svh]" style={{ backgroundColor: dress.palette.bg }}>
      <div className="flex h-full flex-col gap-8 px-5 pb-16 pt-24 md:px-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:px-[6vw] lg:py-0">
        <button type="button" ref={plate} onClick={() => openDress(dress.slug, plate.current)} aria-label={`Abrir ${dress.name}`} data-testid="estelar-open-dress"
          className="relative mx-auto aspect-[1320/1735] h-[52svh] shrink-0 cursor-pointer lg:col-span-5 lg:mx-0 lg:h-[84svh]">
          <span className="es-main absolute inset-0 overflow-hidden"><Img m={M[e.main]} /></span>
          <span className="es-lateral absolute inset-0 overflow-hidden" style={animationsOn ? undefined : { display: "none" }}><Img m={M[e.lateral]} position="50% 25%" /></span>
        </button>
        <div className="es-ink lg:col-span-6 lg:col-start-7">
          <p className="eyebrow" style={{ color: `var(--accent, ${dress.palette.accent})` }}>{e.eyebrow}</p>
          <h2 className="display mt-4 text-5xl sm:text-6xl lg:mt-6 lg:text-[6.4rem]" data-testid="estelar-title">{dress.name}</h2>
          <p className="mt-3 font-serif text-xl italic lg:mt-5 lg:text-2xl">{dress.subtitle}</p>
          <ol className="mt-8 space-y-3 lg:mt-12 lg:space-y-4" data-testid="estelar-steps">
            {e.steps.map((s, i) => (
              <li key={s} className="es-step" style={{ marginLeft: `${i * 1.6}rem` }}>
                <span className="block font-serif text-lg leading-snug lg:text-2xl">{s}</span>
                <span className="es-rule mt-2 block h-px w-[min(26rem,70%)] origin-left bg-current opacity-25" />
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 lg:mt-12">
            <button type="button" onClick={() => openDress(dress.slug, plate.current)} className="hair-link eyebrow" data-testid="estelar-discover-btn"><span className="dash" />Descubrir la pieza</button>
            <button type="button" onClick={consult} className="hair-link eyebrow" style={{ color: `var(--accent, ${dress.palette.accent})` }} data-testid="estelar-consultar-btn">Consultar por este diseño</button>
          </div>
        </div>
      </div>
      <div className="es-detail absolute bottom-[6svh] left-[calc(6vw+84svh*0.76-5vw)] hidden aspect-[4/5] w-[10vw] overflow-hidden xl:block">
        <Img m={M[e.detail]} position="50% 20%" />
      </div>
    </section>
  );
};
