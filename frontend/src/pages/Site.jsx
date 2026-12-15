import { useEffect, useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useSite } from "@/context/SiteContext";
import { ScrollTrigger, scrollToId, startLenis, stopLenis } from "@/lib/motion";
import { Header } from "@/components/site/Header";
import { MotionToggle } from "@/components/site/MotionToggle";
import { Hero } from "@/components/site/Hero";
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
import { Footer } from "@/components/site/Footer";

const Sections = () => {
  const { animationsOn } = useSite();
  const { hash } = useLocation();

  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [animationsOn]);

  useEffect(() => {
    if (animationsOn) startLenis();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => { window.removeEventListener("load", refresh); stopLenis(); };
  }, [animationsOn]);

  useEffect(() => {
    if (hash) setTimeout(() => scrollToId(hash.slice(1), true), 300);
  }, [hash]);

  return (
    <>
      <Header />
      <main>
        <Hero />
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
      </main>
      <Footer />
    </>
  );
};

export default function Site() {
  const { content, error } = useSite();
  if (error) return <p className="grid min-h-screen place-items-center bg-ink px-6 text-center font-serif text-2xl italic text-stone">El sitio no está disponible en este momento.</p>;
  if (!content) return <div className="min-h-screen bg-ink" aria-busy="true" />;
  return (
    <div className="grain" data-testid="site-root">
      <Sections />
      <MotionToggle />
      <Outlet />
    </div>
  );
}
