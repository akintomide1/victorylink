import { useState } from "react";
import { Send } from "lucide-react";
export function ContactForm({ compact = false }) {
  const [sent, setSent] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    // Connect this form to your approved CRM, email service or backend before launch.
    setSent(true);
    event.currentTarget.reset();
  }
  return (
    <form
      className={`contact-form ${compact ? "contact-form--compact" : ""}`}
      onSubmit={handleSubmit}
    >
      <div className="form-grid">
        <label>
          Full name
          <input
            name="name"
            autoComplete="name"
            required
            placeholder="Your full name"
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
        </label>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your phone number"
          />
        </label>
        <label>
          I'm contacting about
          <select name="topic" defaultValue="">
            <option value="" disabled>
              Select a topic
            </option>
            <option>Care services</option>
            <option>Family support</option>
            <option>Employment</option>
            <option>General enquiry</option>
          </select>
        </label>
        <label className="form-grid__full">
          How can we help?
          <textarea
            name="message"
            rows="5"
            required
            placeholder="Tell us a little about what you need..."
          />
        </label>
      </div>
      <button className="button button--primary" type="submit">
        Send message <Send size={16} />
      </button>
      {sent && (
        <p className="form-success" role="status">
          Thank you. Your message has been prepared in this demo. Please connect
          a form service before publishing.
        </p>
      )}
      <p className="form-note">
        Please do not include sensitive medical or personal information in this
        form.
      </p>
    </form>
  );
}
