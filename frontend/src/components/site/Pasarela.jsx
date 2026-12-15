import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";
import { useMedia } from "@/hooks/useMotion";
import { FilmVideo } from "@/components/site/FilmVideo";
import { DressPlate } from "@/components/site/DressPlate";

const pad = (n) => String(n).padStart(2, "0");

const Panel = ({ dress, i, collection }) => (
  <article className="rw-panel flex w-screen shrink-0 snap-center flex-col justify-center px-6 pb-28 pt-24 lg:w-[72vw] lg:flex-row lg:items-center lg:gap-[5vw] lg:px-[4vw] lg:pb-0 lg:pt-0" data-testid={`runway-panel-${dress.slug}`}>
    <div className="order-2 mt-8 lg:order-1 lg:mt-0 lg:w-[38%]">
      <p className="mono-num" style={{ color: `color-mix(in srgb, ${dress.palette.accent} 76%, #F4EFE6)` }}>{pad(i + 1)} — {collection}</p>
      <h3 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">{dress.name}</h3>
      <p className="mt-5 max-w-sm font-serif text-xl italic text-ivory/70">{dress.summary}</p>
    </div>
    <div className="order-1 mx-auto h-[56svh] w-auto lg:order-2 lg:mx-0 lg:h-[76svh]">
      <div className="rw-plate aspect-[3/4] h-full overflow-hidden">
        <DressPlate dress={dress} index={pad(i + 1)} className="h-full" testid={`runway-card-${pad(i + 1)}`} />
      </div>
    </div>
  </article>
);

export const Pasarela = () => {
  const { content, animationsOn } = useSite();
  const desktop = useMedia("(min-width: 1024px)");
  const pinned = desktop && animationsOn;
  const p = content.pasarela;
  const dresses = content.dresses;
  const colName = (slug) => content.collections.find((c) => c.slug === slug)?.name;
  const sec = useRef(null);
  const track = useRef(null);
  const [idx, setIdx] = useState(0);

  useLayoutEffect(() => {
    if (!pinned) return undefined;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".rw-panel", track.current);
      const dist = () => track.current.scrollWidth - window.innerWidth;
      let last = -1;
      const tween = gsap.to(track.current, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: sec.current, pin: true, scrub: 0.8, start: "top top", end: () => `+=${dist()}`, invalidateOnRefresh: true, refreshPriority: 1,
          onUpdate: (st) => {
            const x = st.progress * dist() + window.innerWidth * 0.55;
            let k = 0;
            panels.forEach((pn, j) => { if (pn.offsetLeft <= x) k = j; });
            if (k !== last) { last = k; setIdx(Math.max(0, k - 1)); }
          },
        },
      });
      panels.forEach((pn) => {
        const plate = pn.querySelector(".rw-plate");
        if (!plate) return;
        gsap.fromTo(plate, { xPercent: 10, scale: 0.92 }, { xPercent: -10, scale: 1, ease: "none", scrollTrigger: { trigger: pn, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    }, sec);
    return () => ctx.revert();
  }, [pinned]);

  useEffect(() => {
    gsap.to(sec.current, { backgroundColor: dresses[idx].palette.bg, duration: animationsOn ? 1.2 : 0, ease: "power2.out" });
  }, [idx, dresses, animationsOn]);

  const onSwipe = (e) => {
    if (pinned) return;
    const el = e.currentTarget;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((c, j) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (d < dist) { dist = d; best = j; }
    });
    setIdx(Math.min(dresses.length - 1, Math.max(0, best - 1)));
  };

  return (
    <section ref={sec} id="pasarela" data-header="dark" data-testid="section-pasarela" className="relative overflow-hidden bg-ink text-ivory lg:h-[100svh]">
      <div ref={track} onScroll={onSwipe} onScrollEnd={onSwipe} data-testid="runway-track" className={`no-scrollbar flex h-full ${pinned ? "w-max" : "snap-x snap-mandatory overflow-x-auto overscroll-x-contain"}`}>
        <div className="rw-panel flex w-screen shrink-0 snap-center flex-col justify-center gap-10 px-6 py-24 lg:w-[78vw] lg:flex-row lg:items-center lg:justify-start lg:gap-[6vw] lg:px-[6vw] lg:py-0">
          <div>
            <p className="eyebrow text-champagne/80">{p.eyebrow}</p>
            <h2 className="display mt-8 text-6xl sm:text-7xl lg:text-[8rem]">{p.title}</h2>
            <p className="mt-6 font-serif text-2xl italic text-stone">{p.line}</p>
            <p className="eyebrow mt-10 text-stone/85">{desktop ? "Continúa con el scroll" : "Desliza para recorrer"}</p>
          </div>
          <figure className="mx-auto aspect-[9/16] h-[48svh] lg:mx-0 lg:h-[70svh]">
            <FilmVideo media={content.media[p.film]} position="50% 35%" className="h-full w-full" testid="pasarela-video" />
            <figcaption className="eyebrow mt-3 text-stone/85">{p.caption}</figcaption>
          </figure>
        </div>
        {dresses.map((d, i) => <Panel key={d.slug} dress={d} i={i} collection={colName(d.collection)} />)}
        {pinned && <div className="w-[14vw] shrink-0" />}
      </div>
      <div className="pointer-events-none absolute bottom-16 left-5 right-5 flex items-end justify-between md:left-10 md:right-10 lg:bottom-20 lg:left-[6vw] lg:right-[6vw]">
        <p className="display text-3xl lg:text-4xl" data-testid="runway-indicator" aria-live="polite">
          {pad(idx + 1)} <span className="text-ivory/60">/ {pad(dresses.length)}</span>
        </p>
        <span className="mb-3 hidden h-px w-[30vw] bg-ivory/15 md:block">
          <span className="block h-full bg-champagne transition-[width] duration-700 ease-couture" style={{ width: `${((idx + 1) / dresses.length) * 100}%` }} />
        </span>
        <p className="eyebrow mb-2 max-w-[45%] truncate text-right text-ivory/60">{dresses[idx].name}</p>
      </div>
    </section>
  );
};
