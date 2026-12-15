import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";

// Scroll-scrubbed sequence: four angles of one dress, wiped in by scroll (REQ-13).
export const Angulos = () => {
  const { content, animationsOn, openDress } = useSite();
  const a = content.angulos;
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (!animationsOn) return undefined;
    const ctx = gsap.context(() => {
      const frames = gsap.utils.toArray(".ang-frame");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current, pin: true, start: "top top", end: "+=260%", scrub: 0.8, refreshPriority: 2,
          onUpdate: (st) => setActive(Math.min(frames.length - 1, Math.floor(st.progress * frames.length * 0.999))),
        },
      });
      frames.slice(1).forEach((fr, i) => {
        tl.fromTo(fr, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 }, i + 0.5)
          .fromTo(fr.querySelector("img"), { scale: 1.18 }, { scale: 1, ease: "none", duration: 1 }, i + 0.5);
      });
      tl.to({}, { duration: 0.5 });
    }, ref);
    return () => ctx.revert();
  }, [animationsOn]);

  return (
    <section ref={ref} id="estudio" data-header="dark" data-testid="section-angulos" className="relative overflow-hidden bg-[#0E1318] text-ivory lg:h-[100svh]">
      <div className="grid h-full grid-cols-12 items-center gap-x-6 px-5 py-24 md:px-10 lg:px-[6vw] lg:py-0">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow text-champagne/80">{a.eyebrow}</p>
          <h2 className="display mt-6 text-5xl sm:text-6xl lg:text-7xl">{a.title}</h2>
          {animationsOn && (
            <div className="mt-12 min-h-[7rem]">
              <p className="mono-num text-champagne/70" data-testid="angulos-indicator">{`${String(active + 1).padStart(2, "0")} / ${String(a.frames.length).padStart(2, "0")} — ${a.frames[active].label}`}</p>
              <p key={active} className="mt-4 max-w-md font-serif text-3xl italic leading-tight animate-in fade-in slide-in-from-bottom-3 duration-700">{a.frames[active].line}</p>
            </div>
          )}
          <button type="button" onClick={() => openDress(a.dress)} data-testid="angulos-open-dress" className="hair-link eyebrow mt-10 text-ivory"><span className="dash" />Ver la pieza</button>
        </div>
        {animationsOn ? (
          <div className="relative col-span-12 mx-auto mt-12 aspect-[9/16] h-[62svh] lg:col-span-4 lg:col-start-8 lg:mt-0 lg:h-[84svh]">
            {a.frames.map((f, i) => {
              const m = content.media[f.media];
              return (
                <div key={f.media} className="ang-frame absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
                  <img src={m.src} alt={m.alt} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: "50% 30%" }} />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="col-span-12 mt-12 grid grid-cols-2 gap-4 lg:col-span-6 lg:col-start-7 lg:grid-cols-4">
            {a.frames.map((f) => {
              const m = content.media[f.media];
              return (
                <figure key={f.media}>
                  <img src={m.src} alt={m.alt} loading="lazy" className="aspect-[9/16] w-full object-cover" />
                  <figcaption className="eyebrow mt-3 text-stone">{f.label}</figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
