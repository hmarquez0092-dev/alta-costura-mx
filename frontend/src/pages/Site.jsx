import { lazy, Suspense, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useSite } from "@/context/SiteContext";
import { ScrollTrigger, startLenis, stopLenis } from "@/lib/motion";
import { Header } from "@/components/site/Header";
import { MotionToggle } from "@/components/site/MotionToggle";
import { Hero } from "@/components/site/Hero";
import { sectionReady } from "@/lib/sectionReady";
import { Footer } from "@/components/site/Footer";

const CollectionSections = lazy(async () => {
  await sectionReady("la-firma");
  if (typeof document !== "undefined") document.documentElement.classList.add("sections-ready");
  return import("./CollectionSections");
});

const Sections = () => {
  const { animationsOn } = useSite();

  useEffect(() => {
    if (animationsOn) startLenis();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => { window.removeEventListener("load", refresh); stopLenis(); };
  }, [animationsOn]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Suspense fallback={null}><CollectionSections /></Suspense>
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
