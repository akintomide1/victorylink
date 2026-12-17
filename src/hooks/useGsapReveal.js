import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapReveal(scopeRef) {
  useEffect(() => {
    const root = scopeRef?.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.fromTo(element,
          { y: 28, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.75, ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true }
          }
        );
      });
      gsap.utils.toArray("[data-stagger]").forEach((group) => {
        gsap.fromTo(group.children,
          { y: 22, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 85%", once: true }
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, [scopeRef]);
}