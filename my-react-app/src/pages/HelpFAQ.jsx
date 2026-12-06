import "./HelpFAQ.css";

const faqs = [
  {
    question: "What is HerPath?",
    answer:
      "HerPath is a platform designed to help users explore career opportunities, build skills, and access career guidance.",
  },
  {
    question: "How do I find opportunities?",
    answer:
      "Open the Opportunities page to browse available opportunities. You can save interesting ones and track applications you submit.",
  },
  {
    question: "How do I track my applications?",
    answer:
      "Visit My Applications to view your application entries and their statuses.",
  },
  {
    question: "How can I access mentorship?",
    answer:
      "Visit the Mentorship page to explore mentorship information and available sessions.",
  },
  {
    question: "I forgot my password. What should I do?",
    answer:
      "Use the Forgot Password link on the login page. A link to reset your password will be sent to your email",
  },
  {
    question: "How can I contact the HerPath team?",
    answer:
      "Open the Contact page and you'll find an attached contact form. Fill then send it, we'll get back to you as soon as possible",
  },
];

function HelpFAQ() {
  return (
    <main className="help-faq-page">
      <section className="help-faq-header">
        <p className="help-faq-eyebrow">WE’RE HERE TO HELP</p>
        <h1>Help & Frequently Asked Questions</h1>
        <p>
          Find answers to common questions about using HerPath.
        </p>
      </section>

      <section className="help-faq-list">
        {faqs.map((faq, index) => (
          <details className="help-faq-item" key={index}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </section>

      <section className="help-faq-contact">
        <h2>Still need help?</h2>
        <p>If you can’t find what you’re looking for, reach out to us.</p>
        <a href="/contact">Go to Contact page</a>
      </section>
    </main>
  );
}

export default HelpFAQ;