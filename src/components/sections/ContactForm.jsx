import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <span className="eyebrow">WE’RE HERE TO LISTEN</span>
      <h2>Send us a message.</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tell us how we
        can help.
      </p>
      {sent ? (
        <div className="form-success">
          <CheckCircle2 />
          <b>Thank you for reaching out.</b>
          <span>
            This demo form is ready to be connected to your preferred email or
            CRM service.
          </span>
        </div>
      ) : (
        <>
          <div className="form-fields">
            <label>
              Your name
              <input name="name" placeholder="Jane Smith" required />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                placeholder="jane@example.com"
                required
              />
            </label>
            <label>
              Phone number
              <input name="phone" type="tel" placeholder="(555) 000-0000" />
            </label>
            <label>
              I'm interested in
              <select name="interest" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>Personal care</option>
                <option>Companion care</option>
                <option>Respite care</option>
                <option>Other</option>
              </select>
            </label>
            <label className="field-full">
              How can we help?
              <textarea
                name="message"
                rows="4"
                placeholder="Tell us a little about the support you’re looking for..."
                required
              />
            </label>
          </div>
          <button className="button button--primary" type="submit">
            Send enquiry <ArrowUpRight size={16} />
          </button>
          <small className="form-note">
            Your information stays private. This is a front-end demo form.
          </small>
        </>
      )}
    </form>
  );
}
