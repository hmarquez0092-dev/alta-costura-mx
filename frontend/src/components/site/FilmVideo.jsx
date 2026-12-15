import { useEffect, useRef, useState } from "react";
import { useSite } from "@/context/SiteContext";

// Muted looping film: lazy sources, play only in view, poster crossfade, global pause.
export const FilmVideo = ({ media, eager = false, position = "50% 50%", fit = "cover", className = "", testid }) => {
  const fitCls = fit === "contain" ? "object-contain" : "object-cover";
  const { paused } = useSite();
  const wrap = useRef(null);
  const vid = useRef(null);
  const [near, setNear] = useState(eager);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    const nearIO = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "150px 0px" });
    const viewIO = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    nearIO.observe(el);
    viewIO.observe(el);
    return () => { nearIO.disconnect(); viewIO.disconnect(); };
  }, []);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
  }, []);

  useEffect(() => {
    if (near && vid.current && vid.current.readyState === 0) vid.current.load();
  }, [near]);

  const apply = () => {
    const v = vid.current;
    if (!v || !near) return;
    if (inView && !paused) v.play().catch(() => {});
    else v.pause();
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(apply, [inView, paused, near]);

  return (
    <div ref={wrap} className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden ${className}`} data-testid={testid}>
      <img
        src={media.poster}
        alt={media.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 h-full w-full ${fitCls}`}
        style={{ objectPosition: position }}
      />
      <video
        ref={vid}
        className={`absolute inset-0 h-full w-full ${fitCls} transition-opacity duration-1000`}
        style={{ objectPosition: position, opacity: ready ? 1 : 0 }}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={media.poster}
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
        onLoadedData={apply}
        onPlaying={() => setReady(true)}
      >
        {near && <source src={media.webm} type="video/webm" />}
        {near && <source src={media.mp4} type="video/mp4" />}
      </video>
    </div>
  );
};
