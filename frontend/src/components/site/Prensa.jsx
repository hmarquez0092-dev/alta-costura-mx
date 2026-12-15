import { useRef } from "react";
import { useSite } from "@/context/SiteContext";
import { useSectionMotion } from "@/hooks/useMotion";
import { Words } from "@/components/site/Kinetic";

const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

const Row = ({ date, title, place, note, onOpen, testid }) => {
  const inner = (
    <>
      <span className="mono-num text-ink/65 lg:pt-3">{date}</span>
      <span>
        <span className="display block text-3xl transition-transform duration-700 ease-couture group-hover:translate-x-2 lg:text-5xl">{title}</span>
        {place && <span className="eyebrow mt-3 block text-ink/65">{place}</span>}
      </span>
      <span className="font-serif text-lg italic leading-snug text-ink/70 lg:pt-2">{note}</span>
    </>
  );
  const cls = "group grid w-full grid-cols-1 gap-3 border-t border-ink/15 py-8 text-left lg:grid-cols-[11rem_1fr_24rem] lg:gap-8 lg:py-10";
  return onOpen
    ? <button type="button" onClick={onOpen} className={cls} data-testid={testid}>{inner}</button>
    : <div className={cls} data-testid={testid}>{inner}</div>;
};

export const Prensa = () => {
  const { content, openDress } = useSite();
  const p = content.press;
  const ref = useRef(null);
  useSectionMotion(ref);
  const open = (slug) => (slug ? () => openDress(slug) : undefined);

  return (
    <section ref={ref} id="prensa" data-header="light" data-testid="section-prensa" className="relative bg-ivory text-ink">
      <div className="px-5 py-32 md:px-10 lg:px-[6vw] lg:py-48">
        <p className="eyebrow text-ink/65" data-reveal="fade">{p.eyebrow}</p>
        <Words as="h2" text={p.title} className="display mt-8 block max-w-5xl text-6xl sm:text-7xl lg:text-[7rem]" />
        <h3 className="eyebrow mt-24 text-ink/60">Pasarelas y certámenes</h3>
        <div className="mt-6" data-testid="press-runways">
          {p.runways.map((r) => (
            <div key={r.event} data-reveal="fade">
              <Row date={r.date} title={r.event} place={r.place} note={r.note} onOpen={open(r.dress)} testid={`runway-row-${slug(r.event)}`} />
            </div>
          ))}
        </div>
        <h3 className="eyebrow mt-24 text-ink/60">Prensa</h3>
        <div className="mt-6 border-b border-ink/15" data-testid="press-articles">
          {p.articles.map((a) => (
            <div key={a.outlet} data-reveal="fade">
              <Row date={a.date} title={a.outlet} note={a.note} onOpen={open(a.dress)} testid={`press-row-${slug(a.outlet)}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
