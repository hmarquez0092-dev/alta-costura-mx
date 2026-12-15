import { useRef, useState } from "react";
import { gsap } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";
import { useSectionMotion } from "@/hooks/useMotion";
import { Words } from "@/components/site/Kinetic";
import { Placeholder } from "@/components/site/Placeholder";

export const Atelier = () => {
  const { content, animationsOn } = useSite();
  const a = content.atelier;
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useSectionMotion(ref, (root) => {
    root.querySelectorAll(".at-step").forEach((el, i) => {
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", onToggle: (st) => st.isActive && setActive(i) } });
    });
  });

  return (
    <section ref={ref} id="atelier" data-header="light" data-testid="section-atelier" className="relative bg-bone text-ink">
      <div className="grid grid-cols-12 gap-x-6 px-5 py-32 md:px-10 lg:px-[6vw] lg:py-48">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-[14vh]">
            <p className="eyebrow text-ink/50" data-reveal="fade">{a.eyebrow}</p>
            <Words as="h2" text={a.title} className="display mt-8 block text-6xl sm:text-7xl lg:text-[7rem]" />
            <p className="mt-8 max-w-sm font-serif text-2xl italic text-ink/60" data-reveal="fade">{a.line}</p>
            <div className="mt-14 hidden aspect-[4/5] w-[62%] lg:block">
              <Placeholder theme="light" label={`${String(active + 1).padStart(2, "0")} · ${a.steps[active].name}`} />
            </div>
          </div>
        </div>
        <ol className="col-span-12 mt-20 lg:col-span-6 lg:col-start-7 lg:mt-0" data-testid="atelier-steps">
          {a.steps.map((s, i) => (
            <li key={s.name} className={`at-step border-t border-ink/15 py-10 transition-opacity duration-700 lg:py-14 ${animationsOn && active !== i ? "lg:opacity-30" : "opacity-100"}`}>
              <div className="flex items-baseline gap-6">
                <span className="mono-num text-ink/45">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-4xl sm:text-5xl lg:text-6xl">{s.name}</h3>
              </div>
              <p className="ml-12 mt-5 max-w-md font-serif text-xl italic text-ink/65 lg:ml-[3.6rem]">{s.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
