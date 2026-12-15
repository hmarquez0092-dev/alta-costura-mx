import { useRef } from "react";
import { useSite } from "@/context/SiteContext";
import { useSectionMotion } from "@/hooks/useMotion";
import { Words } from "@/components/site/Kinetic";
import { FabricFold } from "@/components/site/FabricFold";
import { FilmVideo } from "@/components/site/FilmVideo";

export const LaFirma = () => {
  const { content, openDress } = useSite();
  const ref = useRef(null);
  const f = content.firma;
  const film = content.media[f.film];
  const still = content.media[f.still];
  useSectionMotion(ref);

  return (
    <section ref={ref} id="la-firma" data-header="light" data-testid="section-la-firma" className="relative overflow-hidden bg-ivory text-ink">
      <FabricFold />
      <div className="grid grid-cols-12 gap-x-4 px-5 pb-32 pt-36 md:px-10 lg:gap-x-8 lg:px-[6vw] lg:pb-48 lg:pt-56">
        <div className="col-span-12 lg:col-span-6">
          <p className="eyebrow mb-10 text-ink/65" data-reveal="fade">{f.eyebrow}</p>
          <Words as="h2" text={f.title} className="display block text-6xl sm:text-7xl lg:text-[8.5rem]" />
          <div className="mt-14 max-w-xl space-y-6 lg:ml-[18%] lg:mt-24">
            {f.paragraphs.map((p) => (
              <Words key={p} as="p" text={p} className="block font-serif text-2xl leading-snug text-ink/85 lg:text-[1.9rem]" />
            ))}
          </div>
        </div>
        <div className="relative col-span-12 mt-20 lg:col-span-5 lg:col-start-8 lg:mt-24">
          <button type="button" onClick={() => openDress(film.dressSlug)} className="group block w-full text-left" data-testid="firma-film-link" aria-label="Ver Noir Sculpté">
            <div className="relative aspect-[9/16] w-full overflow-hidden" data-reveal="mask">
              <div className="absolute inset-[-8%]" data-parallax="0.16">
                <FilmVideo media={film} position="50% 40%" className="h-full w-full" testid="firma-video" />
              </div>
            </div>
            <span className="eyebrow mt-4 flex justify-between text-ink/65"><span>{f.caption}</span><span className="transition-colors group-hover:text-ink">Ver pieza</span></span>
          </button>
          {still && (
            <button type="button" onClick={() => openDress(still.dressSlug)} aria-label={`Ver ${f.stillCaption}`} data-testid="firma-still-link" className="absolute -left-[8%] bottom-[18%] w-[42%] lg:-left-[38%]" data-parallax="-0.5">
              <span className="block aspect-[4/5] overflow-hidden" data-reveal="mask">
                <img src={still.src} alt={still.alt} loading="lazy" className="h-full w-full object-cover" />
              </span>
              <span className="eyebrow mt-3 block bg-ivory/95 text-left text-ink/75">{f.stillCaption}</span>
            </button>
          )}
        </div>
        <div className="col-span-12 mt-32 lg:col-span-10 lg:col-start-2 lg:mt-48">
          <Words as="p" text={f.signature} className="block font-serif text-4xl italic leading-[1.08] text-ink sm:text-5xl lg:text-[4.6rem]" />
        </div>
      </div>
    </section>
  );
};
