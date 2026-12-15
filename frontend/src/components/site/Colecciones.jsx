import { useEffect, useRef, useState } from "react";
import { gsap, scrollToId } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";
import { useSectionMotion } from "@/hooks/useMotion";
import { Words } from "@/components/site/Kinetic";
import { MediaPlate } from "@/components/site/MediaPlate";

const Cover = ({ c, className }) => (
  <MediaPlate mediaKey={c.cover} name={c.name} label="Portada de colección" tone={c.palette} position="50% 25%" className={className} />
);

export const Colecciones = () => {
  const { content, setGalleryFilter, animationsOn } = useSite();
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const cols = content.collections;
  const count = (slug) => content.dresses.filter((d) => d.collection === slug).length;

  useSectionMotion(ref, (root) => {
    root.querySelectorAll(".col-row").forEach((row, i) => {
      gsap.timeline({ scrollTrigger: { trigger: row, start: "top 55%", end: "bottom 55%", onToggle: (st) => st.isActive && setActive(i) } });
    });
  });

  useEffect(() => {
    gsap.to(ref.current, { backgroundColor: cols[active].palette.bg, duration: animationsOn ? 1.4 : 0, ease: "power2.out" });
  }, [active, cols, animationsOn]);

  const explore = (slug) => {
    setGalleryFilter(slug);
    scrollToId("galeria");
  };

  return (
    <section ref={ref} id="colecciones" data-header="dark" data-testid="section-colecciones" className="relative bg-ink text-ivory">
      <div className="grid grid-cols-12 gap-x-6 px-5 py-32 md:px-10 lg:px-[6vw] lg:py-48">
        <div className="col-span-12 mb-20 lg:col-span-7">
          <p className="eyebrow text-champagne/80" data-reveal="fade">II — Colecciones</p>
          <Words as="h2" text="Colecciones" className="display mt-8 block text-6xl sm:text-7xl lg:text-[7.5rem]" />
        </div>
        <ol className="col-span-12 lg:col-span-7">
          {cols.map((c, i) => (
            <li key={c.slug} className="col-row border-t border-ivory/15 py-10 last:border-b lg:py-14" onMouseEnter={() => setActive(i)}>
              <button type="button" onClick={() => explore(c.slug)} onFocus={() => setActive(i)} data-testid={`collection-${c.slug}`} className="group grid w-full grid-cols-[3rem_1fr] items-baseline gap-x-4 text-left lg:grid-cols-[5rem_1fr_auto]">
                <span className="mono-num" style={{ color: c.palette.accent }}>{c.numeral}</span>
                <span>
                  <span className={`display block text-4xl transition-[color,transform] duration-700 ease-couture sm:text-5xl lg:text-6xl ${active === i ? "translate-x-3" : ""}`} style={{ color: active === i ? c.palette.accent : undefined }}>{c.name}</span>
                  <span className="mt-4 block font-serif text-xl italic text-stone">{c.line}</span>
                </span>
                <span className="eyebrow col-start-2 mt-6 text-stone/70 lg:col-start-3 lg:mt-0">
                  {count(c.slug) ? `${String(count(c.slug)).padStart(2, "0")} ${count(c.slug) === 1 ? "pieza" : "piezas"}` : "En preparación"} — Ver en galería
                </span>
              </button>
              <Cover c={c} className="mt-8 aspect-[4/5] w-[78%] lg:hidden" />
            </li>
          ))}
        </ol>
        <div className="relative col-span-4 col-start-9 hidden lg:block">
          <div className="sticky top-[14vh] aspect-[3/4] w-full">
            {cols.map((c, i) => (
              <div key={c.slug} className="absolute inset-0 transition-[clip-path,opacity] duration-[1200ms] ease-couture" style={{ clipPath: active === i ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)", opacity: active === i ? 1 : 0.4 }}>
                <Cover c={c} className="h-full w-full" />
              </div>
            ))}
            <p className="eyebrow absolute -bottom-10 left-0 text-stone/70">{cols[active].numeral} — {cols[active].name}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
