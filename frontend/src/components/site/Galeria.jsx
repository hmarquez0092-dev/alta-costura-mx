import { useLayoutEffect, useMemo, useRef } from "react";
import { Flip } from "gsap/Flip";
import { ScrollTrigger, gsap } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";
import { useSectionMotion } from "@/hooks/useMotion";
import { Words } from "@/components/site/Kinetic";
import { FilmVideo } from "@/components/site/FilmVideo";
import { DressPlate } from "@/components/site/DressPlate";

gsap.registerPlugin(Flip);

const LAYOUT = [
  "col-span-6 lg:col-span-5 lg:col-start-1",
  "col-span-4 col-start-3 lg:col-span-3 lg:col-start-7 lg:mt-56",
  "col-span-5 lg:col-span-3 lg:col-start-10 lg:mt-16",
  "col-span-6 lg:col-span-4 lg:col-start-2 lg:mt-24",
  "col-span-5 col-start-2 lg:col-span-5 lg:col-start-7 lg:mt-40",
  "col-span-4 lg:col-span-3 lg:col-start-1 lg:mt-10",
  "col-span-6 lg:col-span-4 lg:col-start-5 lg:mt-48",
  "col-span-5 col-start-2 lg:col-span-3 lg:col-start-10 lg:mt-20",
];

const DressItem = ({ dress, n, collection }) => (
  <figure>
    <div className="aspect-[3/4] w-full overflow-hidden" data-reveal="mask">
      <DressPlate dress={dress} theme="light" film={false} className="h-full" testid={`dress-card-${dress.slug}`} />
    </div>
    <figcaption className="mt-4 flex items-baseline justify-between gap-4">
      <span className="font-serif text-2xl leading-tight">{dress.name}</span>
      <span className="mono-num shrink-0 text-ink/65">{String(n).padStart(2, "0")}</span>
    </figcaption>
    <p className="eyebrow mt-2 text-ink/65">{collection}</p>
  </figure>
);

const FilmItem = ({ media, dress, onOpen }) => (
  <figure>
    <button type="button" onClick={onOpen} aria-label={`Ver ${dress?.name}`} className="block aspect-[9/16] w-full overflow-hidden" data-reveal="mask" data-testid={`gallery-film-${media.dressSlug}`}>
      <FilmVideo media={media} position="50% 35%" className="h-full w-full" />
    </button>
    <figcaption className="eyebrow mt-3 text-ink/65">En movimiento — {dress?.name}</figcaption>
  </figure>
);

export const Galeria = () => {
  const { content, galleryFilter, setGalleryFilter, animationsOn, openDress } = useSite();
  const ref = useRef(null);
  const grid = useRef(null);
  const flipState = useRef(null);
  const g = content.galeria;
  const bySlug = useMemo(() => Object.fromEntries(content.dresses.map((d) => [d.slug, d])), [content]);
  const colName = (slug) => content.collections.find((c) => c.slug === slug)?.name;
  const order = content.dresses.map((d) => d.slug);

  const items = galleryFilter === "todos"
    ? g.sequence
    : g.sequence.filter((it) => it.type === "dress" && bySlug[it.slug].collection === galleryFilter);

  useSectionMotion(ref, null, [galleryFilter]);

  const choose = (slug) => {
    if (animationsOn) flipState.current = Flip.getState(grid.current.querySelectorAll("[data-flip-item]"));
    setGalleryFilter(slug);
  };

  useLayoutEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, {
      duration: 0.9, ease: "expo.inOut", absolute: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    flipState.current = null;
  }, [galleryFilter]);

  const filters = [{ slug: "todos", name: "Todos" }, ...content.collections];

  return (
    <section ref={ref} id="galeria" data-header="light" data-testid="section-galeria" className="relative bg-ivory text-ink">
      <div className="px-5 py-32 md:px-10 lg:px-[6vw] lg:py-48">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-6">
            <p className="eyebrow text-ink/65" data-reveal="fade">{g.eyebrow}</p>
            <Words as="h2" text={g.title} className="display mt-8 block text-6xl sm:text-7xl lg:text-[8rem]" />
          </div>
          <div role="group" aria-label="Filtrar por colección" className="col-span-12 mt-12 flex flex-wrap gap-x-7 gap-y-3 lg:col-span-6 lg:mt-auto lg:justify-end">
            {filters.map((f) => (
              <button key={f.slug} type="button" onClick={() => choose(f.slug)} aria-pressed={galleryFilter === f.slug} data-testid={`gallery-filter-${f.slug}`}
                className={`eyebrow border-b pb-1 transition-[color,border-color] duration-500 ${galleryFilter === f.slug ? "border-ink text-ink" : "border-transparent text-ink/65 hover:text-ink"}`}>
                {f.name}
              </button>
            ))}
          </div>
        </div>
        <div ref={grid} className="mt-24 grid grid-cols-6 gap-x-5 gap-y-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24" data-testid="gallery-grid">
          {items.map((it, i) => {
            const key = it.slug || it.media || it.text;
            const cls = it.type === "rest" ? "col-span-6 self-center lg:col-span-3 lg:col-start-auto lg:py-20" : LAYOUT[i % LAYOUT.length];
            return (
              <div key={key} data-flip-id={key} data-flip-item className={cls}>
                {it.type === "dress" && <DressItem dress={bySlug[it.slug]} n={order.indexOf(it.slug) + 1} collection={colName(bySlug[it.slug].collection)} />}
                {it.type === "video" && <FilmItem media={content.media[it.media]} dress={bySlug[content.media[it.media].dressSlug]} onOpen={() => openDress(content.media[it.media].dressSlug)} />}
                {it.type === "rest" && <p className="font-serif text-3xl italic text-ink/60 lg:text-4xl">{it.text}</p>}
              </div>
            );
          })}
          {items.length === 0 && (
            <div className="col-span-6 lg:col-span-5 lg:col-start-4" data-testid="gallery-empty">
              <div className="aspect-[3/4] w-full"><DressPlateEmpty /></div>
              <p className="mt-6 font-serif text-2xl italic text-ink/60">Esta colección aún no tiene piezas publicadas.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const DressPlateEmpty = () => (
  <div className="ph ph-light"><span className="ph-frame" /><span className="ph-fold" /><span className="ph-fold b" /><span className="ph-center"><span className="ph-label">material pendiente</span></span></div>
);
