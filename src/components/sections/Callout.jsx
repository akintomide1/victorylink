import { PhoneCall, Sparkles } from "lucide-react";
import Button from "../common/Button";
export default function Callout() {
  return (
    <section className="callout">
      <div className="container callout-inner">
        <div>
          <span className="eyebrow eyebrow--light">
            <Sparkles size={13} /> START A CONVERSATION
          </span>
          <h2>Let’s find the right support, together.</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        <div className="callout-actions">
          <a href="tel:+15550182040" className="callout-phone">
            <PhoneCall /> +1 (555) 018-2040
          </a>
          <Button to="/contact" variant="light">
            Request a consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
