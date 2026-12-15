import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, Flip);

let lenis = null;
const raf = (time) => lenis && lenis.raf(time * 1000);

export const startLenis = () => {
  if (lenis) return lenis;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return lenis;
};

export const stopLenis = () => {
  if (!lenis) return;
  gsap.ticker.remove(raf);
  lenis.destroy();
  lenis = null;
};

export const scrollToId = (id, immediate = false) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: immediate ? 0 : 1.6, immediate });
  else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
};

export const lockScroll = () => {
  if (lenis) lenis.stop();
  document.documentElement.style.overflow = "hidden";
};

export const unlockScroll = () => {
  document.documentElement.style.overflow = "";
  if (lenis) lenis.start();
};

export { gsap, ScrollTrigger, Flip };
