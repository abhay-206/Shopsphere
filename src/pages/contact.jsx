import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] =
    useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="page-section">
      <div className="container contact-layout">
        <div>
          <span className="eyebrow">
            GET IN TOUCH
          </span>

          <h1>
            We'd love to hear from you.
          </h1>

          <p>
            Have a question about an order,
            product or anything else? Send us a
            message.
          </p>

          <div className="contact-info">
            <div>
              <strong>Email</strong>
              <span>
                hello@Shopsphere-store.com
              </span>
            </div>

            <div>
              <strong>Phone</strong>
              <span>
                +91 978545****
              </span>
            </div>

            <div>
              <strong>Hours</strong>
              <span>
                Mon–Fri, 9am–6pm
              </span>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          {submitted ? (
            <div className="contact-success">
              <div>✓</div>

              <h2>
                Message sent!
              </h2>

              <p>
                Thanks for contacting us. We'll
                get back to you soon.
              </p>
            </div>
          ) : (
            <>
              <input
                required
                placeholder="Your name"
              />

              <input
                required
                type="email"
                placeholder="Email address"
              />

              <input
                required
                placeholder="Subject"
              />

              <textarea
                required
                rows="7"
                placeholder="Your message"
              />

              <button
                className="btn btn-primary"
                type="submit"
              >
                Send message →
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}