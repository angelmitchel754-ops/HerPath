import { useParams, Link, useNavigate } from "react-router-dom";
import "./ResourceDetails.css";

const RESOURCES = {
  "1": {
    category: "Career",
    level: "Beginner",
    title: "Building Your CV",
    subtitle: "Learn how to present your skills, education, and experience clearly.",
    duration: "30 mins • 5 lessons",
    emoji: "📄",
    overview:
      "Your CV is often your first impression. This guide shows you how to build a clean, professional CV even if you have little or no work experience — using what you already have: school, volunteering, projects, and skills.",
    learn: [
      "What to include (and what to leave out) in a CV",
      "How to write a strong personal statement",
      "How to describe school projects & volunteering as experience",
      "CV layout, fonts & mistakes to avoid",
    ],
    steps: [
      { title: "1. Start with your details", text: "Full name, phone, email, and location. No photo needed unless asked." },
      { title: "2. Write your personal statement", text: "2-3 lines: who you are, what you're interested in, and what you bring." },
      { title: "3. List education & skills", text: "School, subjects, grades, plus skills like communication, teamwork, computer skills." },
      { title: "4. Add experience", text: "Volunteering, church/school roles, internships, small jobs — all count." },
      { title: "5. Proofread & save as PDF", text: "Check spelling, keep it to 1-2 pages, save as YourName_CV.pdf" },
    ],
    tip: "Tailor your CV for each opportunity. If you apply for Digital Marketing, highlight communication and social media skills first.",
    ctaTitle: "Ready to put it into practice?",
    ctaText: "Browse Opportunities",
    ctaLink: "/opportunities",
  },
  "2": {
    category: "Learning",
    level: "Beginner",
    title: "Digital Skills",
    subtitle: "Explore useful digital skills and ideas for learning independently.",
    duration: "45 mins • 6 lessons",
    emoji: "💻",
    overview:
      "Digital skills open doors — from school work to jobs to starting something of your own. This resource helps you learn at your own pace, even with just a phone.",
    learn: [
      "Basic computer & phone skills that employers expect",
      "How to use Google, Docs, Sheets & Canva for free",
      "Staying safe online & spotting scams",
      "How to learn any skill online for free",
    ],
    steps: [
      { title: "1. Master the basics", text: "Typing, files & folders, email, and searching properly on Google." },
      { title: "2. Learn Google Docs & Sheets", text: "Write a CV, make a budget, track applications — all free." },
      { title: "3. Try Canva", text: "Design posters, CVs, and social media posts without design experience." },
      { title: "4. Stay safe online", text: "Strong passwords, don't share OTPs, check links before clicking." },
      { title: "5. Keep learning", text: "Use YouTube, Coursera, Khan Academy & Google Digital Skills for Africa." },
    ],
    tip: "Learn 1 tool well this week. For example: spend 30 mins a day on Canva and build a portfolio of 3 designs.",
    ctaTitle: "Want to use your new skills?",
    ctaText: "View Digital Marketing Scholarship",
    ctaLink: "/opportunity-details/2",
  },
  "3": {
    category: "Personal Growth",
    level: "Intermediate",
    title: "Preparing for Interviews",
    subtitle: "Get ready to introduce yourself and answer common interview questions.",
    duration: "40 mins • 5 lessons",
    emoji: "🎤",
    overview:
      "Interviews are not about being perfect — they're about being prepared and confident. This guide helps you practice the most common questions so you walk in ready.",
    learn: [
      "How to answer 'Tell me about yourself' in 60 seconds",
      "The STAR method for answering behaviour questions",
      "Questions to ask the interviewer",
      "What to wear, bring & do after the interview",
    ],
    steps: [
      { title: "1. Prepare your intro", text: "Present → Past → Future: Who you are now, what you've done, where you want to go." },
      { title: "2. Practice STAR answers", text: "Situation, Task, Action, Result. Example: 'Tell me about a time you worked in a team...'" },
      { title: "3. Research the organisation", text: "Know what they do, who they help, and why you want to join them." },
      { title: "4. Prepare questions", text: "Ask: 'What does a typical day look like?' or 'What skills do you value most?'" },
      { title: "5. Follow up", text: "Send a short thank-you message within 24 hours. It makes you memorable." },
    ],
    tip: "Practice out loud with a friend or record yourself. It feels awkward at first, but it works.",
    ctaTitle: "Feeling confident?",
    ctaText: "Browse Opportunities",
    ctaLink: "/opportunities",
  },
};

function ResourceDetail() {
  const params = useParams();
  const navigate = useNavigate();

  // Accept ANY param name: id, resourceId, slug, etc.
  const key = String(params.id || params.resourceId || params.slug || params.resource_id || "");
  console.log("URL params:", params, "Looking for key:", key);

  const resource = RESOURCES[key];

  if (!resource) {
    return (
      <main className="resource-detail-page">
        <h2>Resource not found (id: {key || "empty"})</h2>
        <button onClick={() => navigate("/resources")}>Back to Resources</button>
      </main>
    );
  }

  return (
    <main className="resource-detail-page">
      <button className="back-btn" onClick={() => navigate("/resources")}>
        ← Back to Resources
      </button>

      <header className="resource-detail-header">
        <span className="resource-emoji">{resource.emoji}</span>
        <div>
          <p className="resource-tags">
            <span>{resource.category}</span>
            <span>{resource.level}</span>
            <span>{resource.duration}</span>
          </p>
          <h1>{resource.title}</h1>
          <p className="resource-subtitle">{resource.subtitle}</p>
        </div>
      </header>

      <section className="resource-section">
        <h2>Overview</h2>
        <p>{resource.overview}</p>
      </section>

      <section className="resource-section">
        <h2>What you'll learn</h2>
        <ul className="learn-list">
          {resource.learn.map((item, i) => (
            <li key={i}>✓ {item}</li>
          ))}
        </ul>
      </section>

      <section className="resource-section">
        <h2>Step-by-step guide</h2>
        <div className="steps-grid">
          {resource.steps.map((step, i) => (
            <div key={i} className="step-card">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="tip-box">💡 {resource.tip}</div>

      <div className="resource-cta">
        <h3>{resource.ctaTitle}</h3>
        <Link to={resource.ctaLink} className="cta-btn">
          {resource.ctaText}
        </Link>
      </div>
    </main>
  );
}

export default ResourceDetail;