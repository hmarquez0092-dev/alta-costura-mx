import { useEffect, useLayoutEffect, useState } from "react";
import { gsap } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";

export const useMedia = (query) => {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
};

// Standard motion primitives inside a section: words, mask, fade, parallax.
export const useSectionMotion = (ref, setup, deps = []) => {
  const { animationsOn } = useSite();
  useLayoutEffect(() => {
    if (!animationsOn || !ref.current) return undefined;
    const root = ref.current;
    let ctx;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      ctx = gsap.context(() => {
        root.querySelectorAll('[data-reveal="words"]').forEach((el) => {
          gsap.from(el.querySelectorAll(".kw-i"), {
            yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.045,
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });
        root.querySelectorAll('[data-reveal="mask"]').forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, {
            clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
        root.querySelectorAll('[data-reveal="fade"]').forEach((el) => {
          gsap.from(el, { opacity: 0, y: 28, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
        });
        root.querySelectorAll("[data-parallax]").forEach((el) => {
          const s = parseFloat(el.dataset.parallax);
          gsap.fromTo(el, { yPercent: -s * 50 }, {
            yPercent: s * 50, ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        if (setup) setup(root);
      }, root);
    }, { rootMargin: "120px 0px" });
    observer.observe(root);
    return () => { observer.disconnect(); ctx?.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animationsOn, ...deps]);
};
