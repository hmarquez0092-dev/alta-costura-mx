import { useEffect, useRef, useState } from "react";
import { useSite } from "@/context/SiteContext";
import { FilmVideo } from "@/components/site/FilmVideo";
import { Placeholder } from "@/components/site/Placeholder";

const Still = ({ media, position, eager, fit }) => (
  <picture>
    {media.full && <source media="(min-width: 1024px)" srcSet={`${media.src} 1x, ${media.full} 2x`} />}
    <img
      src={media.src}
      alt={media.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`}
      style={{ objectPosition: position }}
    />
  </picture>
);

// Photo that crossfades into its matching film once in view (REQ-15).
const PhotoToFilm = ({ photo, film, position, fit, eager }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let t;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) t = setTimeout(() => setShow(true), 1400); }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return (
    <div ref={ref} className="absolute inset-0" data-crossfade={show ? "film" : "photo"}>
      <FilmVideo media={film} position={position} fit={fit} className="absolute inset-0" />
      <div className="absolute inset-0 transition-opacity duration-[1800ms] ease-couture" style={{ opacity: show ? 0 : 1 }}>
        <Still media={photo} position={position} fit={fit} eager={eager} />
      </div>
    </div>
  );
};

// Resolves media keys from the central content source; falls back to the neutral placeholder.
export const MediaPlate = ({ mediaKey, videoKey, name, label, index, tone, theme, position = "50% 40%", fit = "cover", eager, className = "" }) => {
  const { content } = useSite();
  const m = mediaKey ? content.media[mediaKey] : null;
  const v = videoKey ? content.media[videoKey] : null;
  let inner;
  if (m && v && m.type === "image") inner = <PhotoToFilm photo={m} film={v} position={position} fit={fit} eager={eager} />;
  else if (m && m.type === "video") inner = <FilmVideo media={m} position={position} fit={fit} eager={eager} className="absolute inset-0" />;
  else if (m) inner = <Still media={m} position={position} eager={eager} fit={fit} />;
  else if (v) inner = <FilmVideo media={v} position={position} fit={fit} className="absolute inset-0" />;
  else inner = <Placeholder name={name} label={label} index={index} tone={tone} theme={theme} />;
  return <div className={`relative overflow-hidden ${className}`}>{inner}</div>;
};
