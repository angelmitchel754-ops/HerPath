import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError("");

    try {
      const res = await fetch("http://localhost:8000/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");

      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className="contact-page">
        <div className="contact-success">
          <div className="success-icon">✓</div>
          <h2>Thank you, {formData.name}!</h2>
          <p>Your message has been sent successfully. We will get back to you soon.</p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: "", email: "", message: "" });
            }}
            className="send-btn"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <div className="contact-header">
        <p className="contact-eyebrow">CONTACT US</p>
        <h1>Get in touch</h1>
        <p>Have questions about HerPath? We'd love to hear from you.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p>📧 hello@herpath.org</p>
          <p>📞 +254 700 000 000</p>
          <p>📍 Nairobi, Kenya</p>
          <p>🕐 Mon - Fri, 9am - 5pm</p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            name="email"
            placeholder="example@gmail.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit" disabled={sending} className="send-btn">
            {sending ? "Sending..." : "Send message"}
          </button>

          <p className="contact-note">We usually reply within 24 hours.</p>
        </form>
      </div>
    </div>
  );
}

export default Contact;