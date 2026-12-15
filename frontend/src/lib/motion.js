import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis = null;
let enabled = false;
const raf = (time) => lenis && lenis.raf(time * 1000);

export const startLenis = async () => {
  enabled = true;
  // Touch scrolling is native. Load the wheel smoother only for fine pointers.
  if (!window.matchMedia("(any-pointer: fine)").matches || lenis) return;
  const { default: Lenis } = await import("lenis");
  if (!enabled || lenis) return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  if (document.documentElement.style.overflow === "hidden") lenis.stop();
};

export const stopLenis = () => {
  enabled = false;
  if (!lenis) return;
  gsap.ticker.remove(raf);
  lenis.destroy();
  lenis = null;
};

// The pin spacers affect every target below the runway. Resolve early clicks
// against the final layout instead of guessing a timeout during hydration.
let sectionsMounted = false;
let pendingScroll;
export const setSectionsMounted = (mounted) => {
  sectionsMounted = mounted;
  if (mounted) lenis?.resize();
  if (mounted && pendingScroll) {
    const { id, immediate } = pendingScroll;
    pendingScroll = null;
    scrollToId(id, immediate);
  }
};

export const scrollToId = (id, immediate = false) => {
  if (!sectionsMounted && id !== "inicio") {
    pendingScroll = { id, immediate };
    window.dispatchEvent(new Event("section-request"));
    return;
  }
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

export { gsap, ScrollTrigger };
