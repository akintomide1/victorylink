import { useEffect, useRef } from "react";
import gsap from "gsap";

import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Heart,
  MoveUpRight,
} from "lucide-react";

import { Button } from "../common/Button";

export default function HeroSection() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  // Entrance animations and floating elements
  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".hero-eyebrow", {
          y: 25,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          ".hero-title",
          {
            y: 45,
            opacity: 0,
            duration: 1,
          },
          "-=0.35",
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5",
        )
        .from(
          ".hero-actions > *",
          {
            y: 20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6,
          },
          "-=0.3",
        )
        .from(
          ".hero-trust-card",
          {
            y: 25,
            opacity: 0,
            scale: 0.96,
            duration: 0.8,
          },
          "-=0.3",
        )
        .from(
          ".hero-image-wrap",
          {
            scale: 0.88,
            opacity: 0,
            rotateY: 12,
            duration: 1.2,
          },
          "-=1",
        )
        .from(
          ".hero-floating-card",
          {
            y: 30,
            opacity: 0,
            stagger: 0.2,
            duration: 0.7,
          },
          "-=0.4",
        )
        .from(
          ".hero-visual-decoration",
          {
            scale: 0,
            opacity: 0,
            rotation: -45,
            duration: 0.6,
          },
          "-=0.3",
        );

      // Gentle floating animations
      gsap.to(".hero-float-one", {
        y: -14,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-float-two", {
        y: 12,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Subtle background orb movement
      gsap.to(".hero-modern__orb--one", {
        x: 25,
        y: -20,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-modern__orb--two", {
        x: -20,
        y: 25,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  // Interactive image tilt
  const handleMouseMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const image = imageRef.current;

    if (!image) return;

    const rect = image.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(image, {
      rotateY: x * 8,
      rotateX: -y * 8,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  // Reset image position
  const handleMouseLeave = () => {
    if (!imageRef.current) return;

    gsap.to(imageRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <section
      className="hero-modern"
      ref={heroRef}
      aria-labelledby="hero-heading"
    >
      {/* Background */}
      <div className="hero-modern__background" />

      <div className="hero-modern__orb hero-modern__orb--one" />
      <div className="hero-modern__orb hero-modern__orb--two" />

      <div className="container hero-modern__container">
        {/* LEFT CONTENT */}
        <div className="hero-modern__content">
          <span className="hero-eyebrow eyebrow eyebrow--light">
            SUPPORT THAT OPENS POSSIBILITIES
          </span>

          <h1 className="hero-title" id="hero-heading">
            Every person deserves the chance to
            <span> thrive.</span>
          </h1>

          <p className="hero-description">
            Compassionate, person-centered home and community-based support that
            honours each individual's strengths, goals and choices.
          </p>

          <div className="hero-actions">
            <Button to="#" variant="light"> {/* /service */}
              Explore our services
              <ArrowRight size={17} />
            </Button>

            <Button to="#" variant="outline-light"> {/* /about */}
              Get to know us
            </Button>
          </div>

          {/* Trust indicator */}
          <div className="hero-trust-card">
            <div className="hero-trust-card__icon">
              <HeartHandshake size={25} strokeWidth={1.8} />
              <span className="hero-trust-card__check">
                <CheckCircle2 size={13} />
              </span>
            </div>

            <div className="hero-trust-card__content">
              <span className="hero-trust-card__eyebrow">OUR COMMITMENT</span>

              <strong>Care with dignity and purpose</strong>

              <p>Your choices matter. Your wellbeing comes first.</p>
            </div>

            <div className="hero-trust-card__accent" />
          </div>
        </div>

        {/* RIGHT IMAGE COMPOSITION */}
        <div className="hero-modern__visual">
          <div
            className="hero-image-wrap"
            ref={imageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src="/assets/homecare-hero.jpeg"
              alt="A caregiver providing compassionate support"
              loading="eager"
              fetchPriority="high"
            />

            <div className="hero-image-overlay" />

            <div className="hero-image-label">
              <span>THE VICTORYLINK PROMISE</span>

              <strong>Every life deserves meaningful support.</strong>
            </div>
          </div>

          {/* FLOATING CARD 1 */}
          <div className="hero-floating-card hero-float-one hero-card-one">
            <span className="hero-card-icon">
              <HeartHandshake size={23} />
            </span>

            <div>
              <strong>Person-centered care</strong>
              <small>Support built around you</small>
            </div>
          </div>

          {/* FLOATING CARD 2 */}
          <div className="hero-floating-card hero-float-two hero-card-two">
            <span className="hero-card-icon hero-card-icon--gold">
              <Heart size={21} />
            </span>

            <div>
              <strong>Care that connects</strong>
              <small>Respect. Trust. Independence.</small>
            </div>
          </div>

          {/* DECORATIVE ELEMENT */}
          <div className="hero-visual-decoration">
            <MoveUpRight size={25} />
          </div>
        </div>
      </div>

      <div className="hero-modern__bottom" />
    </section>
  );
}
