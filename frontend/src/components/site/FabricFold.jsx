import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";

// Organic curtain edge: bottom line drifts from below (covered) to above (revealed).
const edge = (p, lag) => {
  const q = Math.min(1, Math.max(0, p * 1.15 - lag));
  const base = 104 - q * 128;
  const a = 3 + Math.sin(q * Math.PI) * 11;
  const pts = [0, 18, 36, 54, 72, 90, 100].map((x, i) => [x, base + Math.sin(i * 1.7 + q * 4) * a * (i % 2 ? 1 : 0.55)]);
  let d = `M0,-30 L100,-30 L100,${pts[6][1].toFixed(2)} `;
  for (let i = 6; i > 0; i -= 1) {
    const [x1, y1] = pts[i];
    const [x0, y0] = pts[i - 1];
    const mx = (x1 + x0) / 2;
    d += `C${mx.toFixed(2)},${(y1 + a * 0.6).toFixed(2)} ${mx.toFixed(2)},${(y0 - a * 0.6).toFixed(2)} ${x0},${y0.toFixed(2)} `;
  }
  return `${d}Z`;
};

export const FabricFold = () => {
  const { animationsOn } = useSite();
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!animationsOn) return undefined;
    const [back, front] = ref.current.querySelectorAll("path");
    const draw = (p) => { front.setAttribute("d", edge(p, 0)); back.setAttribute("d", edge(p, -0.06 + 0.12)); };
    draw(0);
    const ctx = gsap.context(() => {
      gsap.to({}, {
        scrollTrigger: {
          trigger: ref.current.parentElement, start: "top bottom", end: "top 5%", scrub: 0.6,
          onUpdate: (st) => draw(st.progress),
        },
      });
    });
    return () => ctx.revert();
  }, [animationsOn]);

  if (!animationsOn) return null;
  return (
    <svg ref={ref} data-testid="fabric-fold" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[100svh] w-full">
      <path fill="#D9C7A7" fillOpacity="0.55" />
      <path fill="#0B0A09" />
    </svg>
  );
};
