export function SectionHeading({ eyebrow, title, text, align = "center" }) {
  return <div className={`section-heading section-heading--${align}`} data-reveal>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}