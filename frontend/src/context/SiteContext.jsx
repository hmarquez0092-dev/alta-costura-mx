import { startTransition, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchContent, fetchSettings } from "@/lib/api";

const SiteCtx = createContext(null);
const reducedQuery = "(prefers-reduced-motion: reduce)";

export const EMPTY_SETTINGS = {
  whatsapp: "", email: "", address: "", instagram: "", facebook: "", tiktok: "", youtube: "", x: "", other_name: "", other_url: "",
};

const usePrefersReduced = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(reducedQuery);
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
};

export const SiteProvider = ({ children, initialContent }) => {
  const navigate = useNavigate();
  const reduced = usePrefersReduced();
  const [content, setContent] = useState(initialContent);
  const [error, setError] = useState(false);
  const [settings, setSettings] = useState(EMPTY_SETTINGS);
  const [override, setPaused] = useState(null);
  const paused = override ?? reduced;
  const [prefill, setPrefill] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState("todos");
  const flip = useRef(null);

  useEffect(() => {
    let active = true;
    fetchContent().then((latest) => {
      if (active && (!initialContent || latest.version !== initialContent.version)) setContent(latest);
    }).catch(() => { if (active && !initialContent) setError(true); });
    fetchSettings().then(data => { if (active) startTransition(() => setSettings(data)); }).catch(() => {});
    return () => { active = false; };
  }, [initialContent]);

  const openDress = useCallback(
    (slug, el) => {
      flip.current = el ? { el, slug } : null;
      navigate(`/vestido/${slug}`);
    },
    [navigate]
  );

  const value = useMemo(
    () => ({
      content, error, settings, setSettings, reduced, paused,
      togglePaused: () => setPaused(!paused),
      animationsOn: !paused && !reduced,
      prefill, setPrefill, galleryFilter, setGalleryFilter, flip, openDress,
    }),
    [content, error, settings, reduced, paused, prefill, galleryFilter, openDress]
  );

  return <SiteCtx.Provider value={value}>{children}</SiteCtx.Provider>;
};

export const useSite = () => useContext(SiteCtx);
