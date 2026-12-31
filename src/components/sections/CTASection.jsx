import { ArrowUpRight } from "lucide-react";
import { Button } from "../common/Button";
export function CTASection({
  title = "Let's talk about the support that feels right.",
  text = "Our team is ready to listen, answer your questions and help you explore next steps.",
}) {
  return (
    <section className="cta-section">
      <div className="container cta-section__inner" data-reveal>
        <div>
          <span className="eyebrow eyebrow--light">HERE WHEN YOU NEED US</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Button to="/contact" variant="light">
          Talk with our team <ArrowUpRight size={17} />
        </Button>
      </div>
    </section>
  );
}
