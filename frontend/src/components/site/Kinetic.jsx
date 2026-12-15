export const Words = ({ text, as: Tag = "span", className = "", ...rest }) => (
  <Tag className={className} data-reveal="words" aria-label={text} {...rest}>
    {text.split(" ").map((w, i) => (
      <span className="kw" key={i} aria-hidden="true">
        <span className="kw-i">{w}</span>
        {"\u00A0"}
      </span>
    ))}
  </Tag>
);

export const Letters = ({ text, className = "", charClass = "hero-char" }) => (
  <span className={className} aria-hidden="true">
    {text.split(" ").map((word, wi) => (
      <span key={wi} className="inline-block whitespace-nowrap">
        {word.split("").map((c, ci) => (
          <span key={ci} className="kw">
            <span className={`kw-i ${charClass}`}>{c}</span>
          </span>
        ))}
        {wi < text.split(" ").length - 1 && <span className="inline-block w-[0.28em]" />}
      </span>
    ))}
  </span>
);
