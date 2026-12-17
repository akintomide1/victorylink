import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { benefits } from "../../data/site";
import Reveal from "../common/Reveal";
export default function IntroSection() {
  return (
    <section className="section intro-section" id="intro">
      <div className="container intro-grid">
        <Reveal className="intro-visual">
          <div className="intro-image-main">
            <img
              src="https://images.unsplash.com/photo-1559234938-b60fff04894d?auto=format&fit=crop&w=1100&q=85"
              alt="A care professional offering support at home"
            />
          </div>
          <div className="intro-image-small">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85"
              alt="Warm companionship"
            />
          </div>
          <div className="intro-stamp">
            HERE FOR
            <br />
            <b>EVERY DAY</b>
            <span>✳</span>
          </div>
        </Reveal>
        <Reveal className="intro-copy" delay={120}>
          <span className="eyebrow">A MORE HUMAN KIND OF CARE</span>
          <h2>
            Home is a feeling.
            <br />
            <em>We help you keep it.</em>
          </h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. We
            believe support should feel reassuring, respectful, and personal.
          </p>
          <ul>
            {benefits.slice(0, 4).map((item) => (
              <li key={item}>
                <CheckCircle2 />
                {item}
              </li>
            ))}
          </ul>
          <Link className="inline-link" to="/about">
            More about Everwell <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
