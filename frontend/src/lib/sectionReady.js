// The prerender already contains the section. Keep that HTML in place until
// it approaches the viewport. On a client-only navigation there is no HTML
// to observe, so render immediately.
export function sectionReady(id) {
  if (typeof window === "undefined" || !window.IntersectionObserver) return;
  const target = document.getElementById(id);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!target || window.location.hash || window.scrollY || window.innerWidth >= 1024) return;
  return new Promise(resolve => {
    const events = ["section-request", "scroll", "touchstart", "pointerdown", "keydown", "focusin", "hashchange"];
    function ready() {
      observer.disconnect();
      events.forEach(type => window.removeEventListener(type, ready));
      resolve();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio > 0) ready();
    }, { threshold: 0.001 });
    observer.observe(target);
    events.forEach(type => window.addEventListener(type, ready, { passive: true }));
  });
}
