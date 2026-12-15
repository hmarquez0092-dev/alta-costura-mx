import { useRef } from "react";
import { useSite } from "@/context/SiteContext";
import { MediaPlate } from "@/components/site/MediaPlate";

// Clickable dress visual; source element for the FLIP expansion.
export const DressPlate = ({ dress, theme = "dark", index, film = true, className = "", testid }) => {
  const { openDress } = useSite();
  const ref = useRef(null);
  return (
    <button
      type="button"
      ref={ref}
      onClick={() => openDress(dress.slug, ref.current)}
      data-flip-src={dress.slug}
      data-testid={testid}
      aria-label={`Abrir ${dress.name}`}
      className={`group relative block w-full overflow-hidden text-left ${className}`}
    >
      <span className="absolute inset-0 transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.035]">
        <MediaPlate
          mediaKey={dress.media.main}
          videoKey={film ? dress.media.video : null}
          name={dress.name}
          index={index}
          tone={theme === "dark" ? dress.palette : undefined}
          theme={theme}
          position={dress.focal}
          className="h-full w-full"
        />
      </span>
    </button>
  );
};
