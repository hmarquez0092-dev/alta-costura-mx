export const Placeholder = ({ name, label, index, tone, theme = "dark", className = "" }) => (
  <div
    className={`ph ${theme === "light" ? "ph-light" : ""} ${className}`}
    style={tone ? { "--ph-bg": tone.bg, "--ph-accent": tone.accent } : undefined}
    data-placeholder="material-pendiente"
    role="img"
    aria-label={`${name ? `${name} — ` : ""}${label ? `${label}, ` : ""}material pendiente`}
  >
    <span className="ph-frame" />
    <span className="ph-fold" />
    <span className="ph-fold b" />
    {index && <span className="ph-index">{index}</span>}
    <span className="ph-center">
      {name && <span className="ph-name">{name}</span>}
      <span className="ph-label">material pendiente</span>
      {label && <span className="ph-sub">{label}</span>}
    </span>
  </div>
);
