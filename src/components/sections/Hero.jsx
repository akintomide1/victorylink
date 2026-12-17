import { ArrowDown, HeartHandshake, Sparkles } from "lucide-react";
import Button from "../common/Button";
import Reveal from "../common/Reveal";


export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-backdrop" />
      <div className="hero-orb hero-orb--one" />
      <div className="hero-orb hero-orb--two" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <Reveal>
            <span className="eyebrow eyebrow--light">
              <Sparkles size={14} /> COMPASSION IN EVERY MOMENT
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1>
              Helping life feel <em>beautiful</em> at home.
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. A little
              more comfort, connection, and confidence — right where you belong.
            </p>
          </Reveal>
          <Reveal delay={250} className="hero-actions">
            <Button to="/services">Explore our care</Button>
            <Button to="/about" variant="text">
              Get to know us
            </Button>
          </Reveal>
          <Reveal delay={320} className="hero-proof">
            <span className="proof-icon">
              <HeartHandshake />
            </span>
            <span>
              <b>Care with heart</b>
              <small>Thoughtful support, every day.</small>
            </span>
          </Reveal>
        </div>
        <Reveal delay={180} className="hero-visual">
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1576765608866-5b51046452a6?auto=format&fit=crop&w=1300&q=90"
              alt="Caregiver sharing a warm moment with an older adult"
            />
            <div className="image-glow" />
          </div>
          <div className="floating-note floating-note--top">
            <span className="note-icon">
              <HeartHandshake />
            </span>
            <span>
              <b>Care that connects</b>
              <small>People first. Always.</small>
            </span>
          </div>
          <div className="floating-note floating-note--bottom">
            <span className="note-stars">★★★★★</span>
            <b>A brighter day starts here.</b>
          </div>
          <div className="visual-ring" />
        </Reveal>
      </div>
      <a href="#intro" className="scroll-cue">
        <ArrowDown size={15} /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}
