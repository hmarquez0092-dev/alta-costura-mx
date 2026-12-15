import { useEffect, useState } from "react";
import { Placeholder } from "@/components/site/Placeholder";

// Full-resolution detail viewer; click toggles natural size, Esc closes.
export const ZoomView = ({ item, onClose }) => {
  const [natural, setNatural] = useState(false);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label={`Detalle: ${item.label}`} data-testid="zoom-view" data-lenis-prevent className="fixed inset-0 z-[85] overflow-auto bg-ink/95 backdrop-blur-xl animate-in fade-in duration-500">
      <button type="button" onClick={onClose} data-testid="zoom-close-btn" className="eyebrow hair-link fixed right-5 top-5 z-10 text-ivory md:right-10">Cerrar</button>
      <p className="eyebrow fixed left-5 top-6 z-10 text-stone md:left-10">{item.label}</p>
      <div className={`flex min-h-full items-center justify-center ${natural ? "p-0" : "p-6 md:p-16"}`}>
        {item.media ? (
          <img
            src={item.media.full || item.media.src}
            alt={item.media.alt}
            onClick={() => setNatural((n) => !n)}
            data-testid="zoom-image"
            className={natural ? "max-w-none cursor-zoom-out" : "max-h-[86svh] w-auto max-w-full cursor-zoom-in object-contain"}
          />
        ) : (
          <div className="aspect-[3/4] h-[78svh] max-w-full"><Placeholder name={item.name} label={item.label} tone={item.tone} /></div>
        )}
      </div>
    </div>
  );
};
