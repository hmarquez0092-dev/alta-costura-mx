import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "@/App.css";
import { pageView } from "@/lib/analytics";
import { pageMeta } from "@/lib/pageMeta";
import { SiteProvider, useSite } from "@/context/SiteContext";
import Site from "@/pages/Site";

const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const Admin = lazy(() => import("@/pages/Admin"));
const DressOverlay = lazy(() => import("@/components/site/DressOverlay").then(m => ({ default: m.DressOverlay })));
const defer = element => <Suspense fallback={null}>{element}</Suspense>;

function Metadata() {
  const { pathname } = useLocation();
  const { content } = useSite();
  useEffect(() => {
    if (!content) return;
    const meta = pageMeta(pathname, content);
    document.title = meta.title;
    document.querySelector('meta[name="description"]').content = meta.description;
    document.querySelector('meta[property="og:title"]').content = meta.title;
    document.querySelector('meta[property="og:description"]').content = meta.ogDescription || meta.description;
    document.querySelector('meta[property="og:image"]').content = meta.image || "/og-image.jpg";
    const path = pathname.replace(/\/+$/, "") || "/";
    if (["/", "/aviso-de-privacidad", "/terminos"].includes(path) || content.dresses.some(d => path === `/vestido/${d.slug}`)) {
      pageView(path, meta.title);
    }
  }, [pathname, content]);
  return null;
}

function App({ Router = BrowserRouter, initialContent, location }) {
  return (
    <Router location={location}>
      <SiteProvider initialContent={initialContent}>
        <Metadata />
        <Routes>
          <Route path="/" element={<Site />}>
            <Route path="vestido/:slug" element={defer(<DressOverlay />)} />
          </Route>
          <Route path="/aviso-de-privacidad" element={defer(<Privacy />)} />
          <Route path="/terminos" element={defer(<Terms />)} />
          <Route path="/admin" element={defer(<Admin />)} />
          <Route path="*" element={<Site />} />
        </Routes>
      </SiteProvider>
    </Router>
  );
}

export default App;
