import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  UsersRound,
  Sparkles,
  CheckCircle2,
  Heart,
  MoveUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { usePageMotion } from "../hooks/usePageMotion";
import { Button } from "../components/common/Button";
import { SectionHeading } from "../components/common/SectionHeading";
import { ServiceCard } from "../components/common/ServiceCard";
import { ArticleCard } from "../components/common/ArticleCard";
import { CTASection } from "../components/sections/CTASection";
import {
  mission,
  vision,
  programs,
  allServices,
  articles,
  differentiators,
} from "../data/site";
import HeroSection from "../components/sections/HeroSection";

const heroImage =
  "https://images.unsplash.com/photo-1576765608866-5b51046452a1?auto=format&fit=crop&w=2000&q=90";
export function HomePage() {
  const ref = usePageMotion();
  return (
    <div ref={ref}>
      <HeroSection />
      {/* <section className="hero">
        <div
          className="hero__image"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="hero__orb hero__orb--one" />
        <div className="hero__orb hero__orb--two" />
        <div className="container hero__content">
          <div className="hero__copy" data-reveal>
            <span className="eyebrow eyebrow--light">
              SUPPORT THAT OPENS POSSIBILITIES
            </span>
            <h1>
              Every person deserves the chance to <em>thrive.</em>
            </h1>
            <p>
              Compassionate, person-centered home and community-based support
              that honours each individual's strengths, goals and choices.
            </p>
            <div className="hero__actions">
              <Button to="/services" variant="light">
                Explore our services <ArrowRight size={17} />
              </Button>
              <Button to="/about" variant="outline-light">
                Get to know us
              </Button>
            </div>
          </div>
          <div className="hero__note" data-reveal>
            <span className="hero__note-icon">
              <HeartHandshake />
            </span>
            <div>
              <strong>Care built around you</strong>
              <small>Respect. Connection. Independence.</small>
            </div>
          </div>
        </div>
        <div className="hero__bottom-line" />
      </section> */}

      <section className="trust-strip">
        <div className="container trust-strip__grid">
          <div>
            <ShieldCheck />
            <span>
              <strong>Quality-minded care</strong>
              <small>Support with purpose</small>
            </span>
          </div>
          <div>
            <UsersRound />
            <span>
              <strong>Family partnership</strong>
              <small>Communication that matters</small>
            </span>
          </div>
          <div>
            <HeartHandshake />
            <span>
              <strong>Person-centered</strong>
              <small>Your goals guide the journey</small>
            </span>
          </div>
          <div>
            <Sparkles />
            <span>
              <strong>Inclusive support</strong>
              <small>Dignity in every interaction</small>
            </span>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-visual" data-reveal>
            <img
              src="https://images.unsplash.com/photo-1559234938-b60fff04894d?auto=format&fit=crop&w=1100&q=85"
              alt="Care professional offering attentive support"
              loading="lazy"
            />
            <div className="intro-visual__badge">
              <span>VICTORYLINK</span>
              <strong>Care that sees the person, not just the need.</strong>
            </div>
          </div>
          <div className="intro-copy" data-reveal>
            <span className="eyebrow">WELCOME TO VICTORYLINK</span>
            <h2>
              Support that starts with <em>understanding.</em>
            </h2>
            <p>
              We believe every individual deserves respect, independence,
              inclusion and the opportunity to live a fulfilling life. Our
              approach begins by listening and building meaningful relationships
              with the people and families we serve.
            </p>
            <p>
              Through reliable support and family-centered communication, we
              work alongside individuals to encourage confidence, participation
              and personal growth.
            </p>
            <Button to="#"> {/* /about */}
              Our story <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="HOW WE CAN HELP"
            title="Support for life's everyday moments"
            text="Explore services available through our Community Integration and Habilitation and Family Supports Waiver programmes."
          />
          <div className="program-tabs" data-reveal>
            {programs.map((p) => (
              <div className="program-intro" key={p.id}>
                <span>{p.id.toUpperCase()} PROGRAMME</span>
                <h3>{p.name}</h3>
                <p>{p.intro}</p>
              </div>
            ))}
          </div>
          <div className="service-grid" data-stagger>
            {allServices.slice(0, 6).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="center-action">
            <Button to="#" variant="outline"> {/* /services */}
              View all services <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container values-grid">
          <div>
            <span className="eyebrow">THE VICTORYLINK DIFFERENCE</span>
            <h2>Relationships make the difference.</h2>
            <p>
              We believe great support is built on trust, consistency and a
              shared commitment to each person's goals.
            </p>
            <Button to="#" variant="outline"> {/* /about */}
              Why families choose us <ArrowRight size={16} />
            </Button>
          </div>
          <div className="value-list" data-stagger>
            {differentiators.map((v, i) => (
              <article key={v.title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHeading
            eyebrow="FROM OUR JOURNAL"
            title="Ideas, guidance & community"
            text="Thoughtful perspectives on person-centered support, family partnership and inclusion."
          />
          <div className="article-grid" data-stagger>
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
          <div className="center-action">
            <Button to="#" variant="outline"> {/* /news */}
              Visit news & insights <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
