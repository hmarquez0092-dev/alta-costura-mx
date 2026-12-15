import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSite } from "@/context/SiteContext";
import { ScrollTrigger, scrollToId, setSectionsMounted } from "@/lib/motion";
import { LaFirma } from "@/components/site/LaFirma";
import { Angulos } from "@/components/site/Angulos";
import { Estelar } from "@/components/site/Estelar";
import { Colecciones } from "@/components/site/Colecciones";
import { Pasarela } from "@/components/site/Pasarela";
import { Galeria } from "@/components/site/Galeria";
import { Atelier } from "@/components/site/Atelier";
import { Disenador } from "@/components/site/Disenador";
import { Prensa } from "@/components/site/Prensa";
import { Citas } from "@/components/site/Citas";

export default function CollectionSections() {
  const { animationsOn } = useSite();
  const { hash } = useLocation();

  // Refresh pinned sections together in document order, after they have mounted.
  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      setSectionsMounted(true);
    });
    return () => { cancelAnimationFrame(id); setSectionsMounted(false); };
  }, [animationsOn]);

  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => scrollToId(hash.slice(1), true), 300);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <LaFirma />
      <Estelar />
      <Colecciones />
      <Angulos />
      <Pasarela />
      <Galeria />
      <Atelier />
      <Disenador />
      <Prensa />
      <Citas />
    </>
  );
}
