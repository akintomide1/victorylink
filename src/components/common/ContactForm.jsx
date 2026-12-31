
import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm({ compact = false }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setLoading(true);
    setSent(false);
    setError("");

    const formData = new FormData(form);

    formData.append(
      "access_key",
      "YOUR_WEB3FORMS_ACCESS_KEY"
    );

    formData.append(
      "subject",
      "New Website Enquiry"
    );

    formData.append(
      "from_name",
      "Website Contact Form"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (result.success) {
        setSent(true);
        form.reset();
      } else {
        setError(
          result.message || "Something went wrong. Please try again."
        );
      }
    } catch (err) {
      setError(
        "Unable to send your message. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className={`contact-form ${
        compact ? "contact-form--compact" : ""
      }`}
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

      <button
        className="button button--primary"
        type="submit"
        disabled={loading}
      >
        {loading ? "Sending..." : "Send message"}
        {!loading && <Send size={16} />}
      </button>

      {sent && (
        <p className="form-success" role="status">
          <b>Thank you for reaching out!</b>
          Your message has been successfully submitted.
          Our team will get back to you as soon as possible.
        </p>
      )}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <p className="form-note">
        Please do not include sensitive medical or personal
        information in this form.
      </p>
    </form>
  );
}
