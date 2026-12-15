import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";
import { SiteProvider } from "@/context/SiteContext";
import Site from "@/pages/Site";
import Privacy from "@/pages/Privacy";
import Admin from "@/pages/Admin";
import { DressOverlay } from "@/components/site/DressOverlay";

function App() {
  return (
    <BrowserRouter>
      <SiteProvider>
        <Routes>
          <Route path="/" element={<Site />}>
            <Route path="vestido/:slug" element={<DressOverlay />} />
          </Route>
          <Route path="/aviso-de-privacidad" element={<Privacy />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Site />} />
        </Routes>
      </SiteProvider>
    </BrowserRouter>
  );
}

export default App;
