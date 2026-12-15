import { useRef } from "react";
import { gsap } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";
import { useSectionMotion } from "@/hooks/useMotion";
import { Words } from "@/components/site/Kinetic";
import { MediaPlate } from "@/components/site/MediaPlate";

export const Disenador = () => {
  const { content } = useSite();
  const d = content.designer;
  const ref = useRef(null);

  useSectionMotion(ref, (root) => {
    const words = root.querySelectorAll(".q-word");
    gsap.fromTo(words, { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root.querySelector(".q-wrap"), start: "top 80%", end: "bottom 45%", scrub: true } });
  });

  return (
    <section ref={ref} id="disenador" data-header="dark" data-testid="section-disenador" className="relative bg-ink text-ivory">
      <div className="grid grid-cols-12 gap-x-6 px-5 py-32 md:px-10 lg:px-[6vw] lg:py-48">
        <div className="col-span-10 lg:col-span-4 lg:col-start-2">
          <div className="aspect-[3/4] w-full overflow-hidden" data-reveal="mask">
            <div className="h-[116%] w-full" data-parallax="0.14">
              <MediaPlate mediaKey={d.portrait} name="René Fosado" label="Retrato" className="h-full w-full" />
            </div>
          </div>
        </div>
        <div className="col-span-12 mt-16 lg:col-span-5 lg:col-start-7 lg:mt-24">
          <p className="eyebrow text-champagne/80" data-reveal="fade">{d.eyebrow}</p>
          <Words as="h2" text={d.name} className="display mt-8 block text-5xl leading-[0.95] sm:text-6xl lg:text-7xl" />
          <div className="mt-12 space-y-6">
            {d.paragraphs.map((p) => (
              <p key={p} className="max-w-lg text-base leading-relaxed text-stone lg:text-lg" data-reveal="fade">{p}</p>
            ))}
          </div>
        </div>
        <blockquote className="q-wrap col-span-12 mt-32 lg:col-span-10 lg:col-start-2 lg:mt-48" data-testid="designer-quote">
          <p className="font-serif text-4xl italic leading-[1.05] sm:text-5xl lg:text-[5.4rem]">
            «{d.quote.split(" ").map((w, i, all) => <span key={i} className="q-word">{w}{i < all.length - 1 ? " " : ""}</span>)}»
          </p>
          <footer className="eyebrow mt-10 text-champagne/80">— René Fosado</footer>
        </blockquote>
      </div>
    </section>
  );
};
