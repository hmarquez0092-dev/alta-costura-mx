import { useSite } from "@/context/SiteContext";

export const MotionToggle = () => {
  const { paused, togglePaused } = useSite();
  return (
    <button
      type="button"
      onClick={togglePaused}
      data-testid="motion-toggle-button"
      aria-pressed={paused}
      className="fixed bottom-4 right-4 z-[90] flex items-center gap-2 bg-ink/70 px-3 py-2 text-[0.6rem] uppercase tracking-[0.28em] text-ivory/80 backdrop-blur-md transition-colors duration-500 hover:text-champagne md:bottom-6 md:right-6"
    >
      <span className={`block h-[6px] w-[6px] rounded-full ${paused ? "bg-stone/60" : "bg-champagne"}`} />
      {paused ? "Reanudar movimiento" : "Pausar movimiento"}
    </button>
  );
};
