export function PageBanner({ title, subtitle, image }) {
  return (
    <section
      className="page-banner"
      style={image ? { "--banner-image": `url(${image})` } : {}}
    >
      <div className="container page-banner__inner">
        <span className="eyebrow eyebrow--light">
          VICTORYLINK HOMECARE SERVICES LLC
        </span>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
