import { useLayoutEffect, useRef } from "react";
import { gsap, scrollToId } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";
import { FilmVideo } from "@/components/site/FilmVideo";
import { Letters } from "@/components/site/Kinetic";

const HeroFilm = ({ media, caption }) => (
  <div className="hero-film-layer absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-[9vw] lg:w-[calc(100svh*0.5625)]">
    <div className="hero-film absolute inset-0 overflow-hidden" data-testid="hero-film">
      <div className="hero-film-inner absolute inset-0">
        <FilmVideo media={media} eager position="50% 45%" className="h-full w-full" testid="hero-video" />
      </div>
      <span className="hero-light pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-champagne/10 mix-blend-screen" />
    </div>
    <p className="hero-fade eyebrow absolute -bottom-0 right-0 hidden translate-y-full pt-3 text-stone/70 lg:block">{caption}</p>
  </div>
);

export const Hero = () => {
  const { content, animationsOn } = useSite();
  const ref = useRef(null);
  const h = content.hero;
  const still = content.media[h.still];

  useLayoutEffect(() => {
    if (!animationsOn) return undefined;
    let intro;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.inOut" } });
      tl.fromTo(".hero-film", { clipPath: "inset(46% 41% 46% 41%)" }, { clipPath: "inset(20% 26% 20% 26%)", duration: 1.1, ease: "expo.out" }, 0)
        .fromTo(".hero-film-inner", { scale: 1.75 }, { scale: 1.3, duration: 1.3, ease: "power2.out" }, 0)
        .fromTo(".hero-light", { yPercent: -120, opacity: 0 }, { yPercent: 320, opacity: 1, duration: 1.8, ease: "power2.inOut" }, 0.9)
        .to(".hero-film", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3 }, 1.0)
        .to(".hero-film-inner", { scale: 1, duration: 1.5 }, 1.3)
        .fromTo(".hero-still", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3 }, 1.9)
        .fromTo(".hero-char", { yPercent: 115 }, { yPercent: 0, duration: 1.0, ease: "expo.out", stagger: 0.055 }, 2.1)
        .fromTo(".hero-fade", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08 }, 3.0);
      intro = tl;
      const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-film-layer", { yPercent: 16, ease: "none", scrollTrigger: st });
      gsap.to(".hero-type", { yPercent: -45, ease: "none", scrollTrigger: st });
      gsap.to(".hero-still-layer", { yPercent: -80, ease: "none", scrollTrigger: st });
    }, ref);
    const observer = new IntersectionObserver(([entry]) => intro.paused(!entry.isIntersecting));
    observer.observe(ref.current);
    return () => { observer.disconnect(); ctx.revert(); };
  }, [animationsOn]);

  return (
    <section ref={ref} id="inicio" data-header="dark" data-testid="hero-section" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink">
      <HeroFilm media={content.media[h.film]} caption={h.caption} />
      <div className="absolute inset-0 bg-ink/30 lg:hidden" />
      {still && (
        <div className="hero-still-layer absolute bottom-[12vh] left-[38vw] hidden w-[11vw] lg:block">
          <div className="hero-still aspect-[4/5] overflow-hidden">
            <img loading="lazy" decoding="async" src={still.src} alt={still.alt} className="h-full w-full object-cover" style={{ objectPosition: "50% 25%" }} />
          </div>
        </div>
      )}
      <div className="hero-type absolute inset-x-0 bottom-0 z-10 px-5 pb-20 md:px-10 lg:bottom-auto lg:top-[22vh] lg:px-[6vw] lg:pb-0">
        <p className="hero-fade eyebrow mb-6 text-champagne lg:mb-10">{h.kicker}</p>
        <h1 aria-label="René Fosado México" className="text-ivory" data-testid="hero-title">
          <Letters text={h.title} className="display block text-[clamp(3rem,10.5vw,9.5rem)] leading-[0.88]" />
          <Letters text={h.subtitle} className="mt-4 block font-sans text-sm font-normal tracking-[0.9em] sm:text-base lg:mt-6" />
        </h1>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 lg:mt-16">
          <button type="button" onClick={() => scrollToId("colecciones")} data-testid="btn-hero-explorar" className="hero-fade hair-link eyebrow text-ivory">
            <span className="dash" />{h.ctaPrimary}
          </button>
          <button type="button" onClick={() => scrollToId("citas")} data-testid="btn-hero-solicitar-cita" className="hero-fade hair-link eyebrow text-champagne">
            {h.ctaSecondary}
          </button>
        </div>
      </div>
      <div className="hero-fade absolute bottom-6 left-5 hidden items-center gap-4 text-stone/70 md:left-10 lg:left-[6vw] lg:flex">
        <span className="block h-10 w-px origin-top animate-pulse bg-stone/50" />
        <span className="eyebrow">Desliza</span>
      </div>
    </section>
  );
};
