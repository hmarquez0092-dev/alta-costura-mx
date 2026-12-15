import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSite } from "@/context/SiteContext";

// Muted looping film: lazy sources, play only in view, poster crossfade, global pause.
export const FilmVideo = ({ media, eager = false, position = "50% 50%", fit = "cover", className = "", testid }) => {
  const fitCls = fit === "contain" ? "object-contain" : "object-cover";
  const { paused } = useSite();
  const { pathname } = useLocation();
  const wrap = useRef(null);
  const vid = useRef(null);
  const [started, setStarted] = useState(false);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    let visible = false;
    const update = () => setInView(visible && !document.hidden && document.readyState === "complete");
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.05;
      update();
    }, { threshold: 0.05 });
    observer.observe(el);
    window.addEventListener("load", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("load", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    const video = vid.current;
    const covered = pathname.startsWith("/vestido/") && !video.closest('[role="dialog"]');
    if (!inView || paused || covered) {
      video.pause();
      return;
    }
    // Attaching sources before load (even with preload="none") can start autoplay.
    if (!started) {
      setStarted(true);
      return;
    }
    video.muted = true;
    video.play().catch(() => {}); // Keep the WebP visible if autoplay is disabled.
    return () => video.pause();
  }, [started, inView, paused, pathname, media]);

  return (
    <div ref={wrap} className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden ${className}`} data-testid={testid}>
      <img
        src={media.poster}
        alt={media.alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className={`absolute inset-0 z-[1] h-full w-full ${fitCls} transition-opacity duration-1000`}
        style={{ objectPosition: position, opacity: ready ? 0 : 1 }}
      />
      <video
        ref={vid}
        className={`absolute inset-0 h-full w-full ${fitCls}`}
        style={{ objectPosition: position }}
        muted
        loop
        playsInline
        poster={eager ? media.poster : undefined}
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
        onPlaying={() => setReady(true)}
      >
        {started && <source media="(max-width: 767px)" src={media.mp4} type="video/mp4" />}
        {started && <source src={media.webm} type="video/webm" />}
        {started && <source src={media.mp4} type="video/mp4" />}
      </video>
    </div>
  );
};
