
import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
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
          result.message || "Unable to send your enquiry. Please try again."
        );
      }
    } catch (err) {
      setError(
        "Something went wrong. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <span className="eyebrow">WE’RE HERE TO LISTEN</span>

      <h2>Send us a message.</h2>

      <p>
        Have a question, an idea, or a project in mind? We'd love to hear
        from you. Share a few details with us, and let's explore how we
        can help.
      </p>

      {sent ? (
        <div className="form-success" role="status">
          <CheckCircle2 />

          <b>Thank you for reaching out!</b>

          <span>
            Your message has been successfully submitted. We appreciate
            your interest and will get back to you as soon as possible.
          </span>
        </div>
      ) : (
        <>
          <div className="form-fields">
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                placeholder="Jane Smith"
                required
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="jane@example.com"
                required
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

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="button button--primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send enquiry"}

            {!loading && <ArrowUpRight size={16} />}
          </button>

          <small className="form-note">
            Your information is safe with us. We respect your privacy
            and will only use your details to respond to your enquiry.
          </small>
        </>
      )}
    </form>
  );
}
