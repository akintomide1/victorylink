import { usePageMotion } from "../hooks/usePageMotion";
import { PageBanner } from "../components/common/PageBanner";
import { SectionHeading } from "../components/common/SectionHeading";
import { CTASection } from "../components/sections/CTASection";
import { mission, vision, differentiators } from "../data/site";
export function AboutPage() {
  const ref = usePageMotion();
  return (
    <div ref={ref}>
      <PageBanner
        title="About VictoryLink"
        subtitle="A commitment to dignity, inclusion and meaningful support."
        image="https://images.unsplash.com/photo-1559234938-b60fff04894d?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="section">
        <div className="container about-lead">
          <div data-reveal>
            <span className="eyebrow">WHO WE ARE</span>
            <h2>
              We build relationships. We create opportunities. We make a
              difference.
            </h2>
          </div>
          <div data-reveal>
            <p>
              At VictoryLink, your family is our priority, and compassionate
              care is our promise. We are committed to supporting individuals
              with disabilities, developmental needs and everyday living
              challenges through personalized care, respect and meaningful
              support.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container purpose-grid">
          <article data-reveal>
            <span className="eyebrow">OUR MISSION</span>
            <h2>Care that empowers.</h2>
            <p>{mission}</p>
          </article>
          <article data-reveal>
            <span className="eyebrow">OUR VISION</span>
            <h2>A community where everyone can thrive.</h2>
            <p>{vision}</p>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT GUIDES US"
            title="The values behind every connection"
          />
          <div className="principle-grid" data-stagger>
            {differentiators.map((v, i) => (
              <article key={v.title}>
                <span>0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
