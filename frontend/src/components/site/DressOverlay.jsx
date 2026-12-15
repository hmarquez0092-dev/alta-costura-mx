import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { gsap, lockScroll, unlockScroll, scrollToId } from "@/lib/motion";
import { useSite } from "@/context/SiteContext";
import { MediaPlate } from "@/components/site/MediaPlate";
import { FilmVideo } from "@/components/site/FilmVideo";
import { ZoomView } from "@/components/site/ZoomView";
import { DressBody } from "@/components/site/DressBody";

const rectInset = (r) => `inset(${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px)`;

export const DressOverlay = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { content, flip, animationsOn, setPrefill } = useSite();
  const dresses = content?.dresses || [];
  const i = dresses.findIndex((d) => d.slug === slug);
  const dress = dresses[i];
  const next = dresses.length ? dresses[(i + 1) % dresses.length] : null;
  const colName = content?.collections.find((c) => c.slug === dress?.collection)?.name;
  const root = useRef(null);
  const stage = useRef(null);
  const rest = useRef(null);
  const wipe = useRef(null);
  const busy = useRef(false);
  const [zoom, setZoom] = useState(null);

  useEffect(() => { lockScroll(); return unlockScroll; }, []);
  useEffect(() => { if (content && !dress) navigate("/", { replace: true }); }, [content, dress, navigate]);
  useEffect(() => {
    if (!dress) return undefined;
    const prev = document.title;
    document.title = `${dress.name} — René Fosado México`;
    return () => { document.title = prev; };
  }, [dress]);

  // FLIP-style expansion from the clicked plate to the full-screen stage.
  useLayoutEffect(() => {
    if (!dress || !animationsOn) return;
    const src = flip.current?.el;
    const tl = gsap.timeline();
    if (src && document.contains(src)) {
      tl.fromTo(stage.current, { clipPath: rectInset(src.getBoundingClientRect()) }, { clipPath: "inset(0px 0px 0px 0px)", duration: 1.15, ease: "expo.inOut", clearProps: "clipPath" }, 0);
    } else {
      tl.fromTo(stage.current, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, 0);
    }
    tl.fromTo(".dx-media", { scale: 1.12 }, { scale: 1, duration: 1.4, ease: "expo.out" }, 0.1)
      .fromTo(".dx-fade", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.07, ease: "power3.out" }, 0.75)
      .fromTo(rest.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.9);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!dress]);

  const close = useCallback((after) => {
    if (busy.current) return;
    busy.current = true;
    const done = () => { navigate("/"); if (after) setTimeout(after, 60); };
    const src = flip.current?.el;
    if (!animationsOn) { done(); return; }
    root.current.scrollTop = 0;
    const tl = gsap.timeline({ onComplete: done });
    tl.to([rest.current, ".dx-fade"], { opacity: 0, duration: 0.35 }, 0);
    if (!after && src && document.contains(src)) {
      tl.to(stage.current, { clipPath: rectInset(src.getBoundingClientRect()), duration: 1, ease: "expo.inOut" }, 0.15);
      tl.set(root.current, { backgroundColor: "transparent" }, 0.15);
    } else {
      tl.to(root.current, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, 0.1);
    }
  }, [animationsOn, flip, navigate]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape" && !zoom) close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, zoom]);

  const consult = () => {
    setPrefill({ name: dress.name, at: Date.now() });
    close(() => scrollToId("citas", true));
  };

  // Dress-to-dress: a palette curtain wipes in, the piece changes, the curtain lifts.
  const goNext = () => {
    flip.current = null;
    if (!animationsOn) { navigate(`/vestido/${next.slug}`, { replace: true }); root.current.scrollTop = 0; return; }
    gsap.timeline()
      .set(wipe.current, { backgroundColor: next.palette.bg, display: "block" })
      .fromTo(wipe.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" })
      .add(() => { navigate(`/vestido/${next.slug}`, { replace: true }); root.current.scrollTop = 0; })
      .to(wipe.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1, ease: "expo.inOut", delay: 0.15 })
      .set(wipe.current, { display: "none" });
  };

  if (!dress) return null;
  const main = dress.media.main ? content.media[dress.media.main] : null;

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label={dress.name} data-testid="dress-overlay-container" data-lenis-prevent className="fixed inset-0 z-[80] overflow-y-auto overflow-x-hidden text-ivory" style={{ backgroundColor: dress.palette.bg }}>
      <div className="fixed inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 md:px-10 lg:px-14">
        <img src={content.brand.monoIvory} alt="René Fosado México" className="h-7 w-9 object-contain" />
        <button type="button" onClick={() => close()} data-testid="dress-overlay-close-btn" className="eyebrow hair-link bg-ink/30 px-2 backdrop-blur-sm">Cerrar</button>
      </div>
      <section ref={stage} className="relative h-[100svh] min-h-[560px] overflow-hidden" style={{ backgroundColor: dress.palette.bg }} data-testid="dress-stage">
        <button type="button" onClick={() => setZoom({ label: "Principal", media: main, name: dress.name, tone: dress.palette })} data-testid="dress-main-media" aria-label={`Ampliar ${dress.name}`}
          className="absolute inset-x-5 top-[12svh] h-[58svh] cursor-zoom-in lg:inset-y-0 lg:left-[6vw] lg:right-auto lg:top-0 lg:h-full lg:w-[44vw]">
          <span className="dx-media absolute inset-0">
            <MediaPlate mediaKey={dress.media.main} videoKey={dress.media.video} name={dress.name} tone={dress.palette} position={dress.focal} fit="contain" eager className="h-full w-full" />
          </span>
        </button>
        <div className="absolute inset-x-5 bottom-10 lg:bottom-auto lg:left-[56vw] lg:right-[6vw] lg:top-[30vh]">
          <p className="dx-fade eyebrow" style={{ color: dress.palette.accent }}>{colName}</p>
          <h1 className="dx-fade display mt-4 text-5xl sm:text-6xl lg:mt-8 lg:text-[6.2rem]" data-testid="dress-name">{dress.name}</h1>
          <p className="dx-fade mt-4 max-w-md font-serif text-xl italic text-ivory/75 lg:mt-8 lg:text-2xl" data-testid="dress-summary">{dress.subtitle || dress.summary}</p>
          <button type="button" onClick={consult} data-testid="dress-consultar-btn" className="dx-fade hair-link eyebrow mt-8 text-champagne lg:mt-14"><span className="dash" />Consultar por este diseño</button>
        </div>
      </section>
      <div ref={rest}>
        <DressBody dress={dress} content={content} onZoom={setZoom} onConsult={consult} next={next} onNext={goNext} Film={FilmVideo} />
      </div>
      <div ref={wipe} className="fixed inset-0 z-[30] hidden" aria-hidden="true" />
      {zoom && <ZoomView item={zoom} onClose={() => setZoom(null)} />}
    </div>
  );
};
