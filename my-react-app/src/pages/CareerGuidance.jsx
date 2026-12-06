import "./CareerGuidance.css";

const guidanceItems = [
  {
    number: "01",
    title: "Explore career paths",
    description:
      "Learn about different careers, what they involve, and the skills they require.",
    action: "Explore opportunities",
    link: "/opportunities",
  },
  {
    number: "02",
    title: "Build your skills",
    description:
      "Identify skills you want to develop and find learning resources to help you grow.",
    action: "View learning progress",
    link: "/learning-progress",
  },
  {
    number: "03",
    title: "Prepare for applications",
    description:
      "Get ready to apply by preparing your CV, practicing interviews, and organizing your applications.",
    action: "Track applications",
    link: "/applications",
  },
];

function CareerGuidance() {
  return (
    <main className="career-guidance-page">
      <section className="career-guidance-hero">
        <p className="career-guidance-eyebrow">YOUR NEXT CHAPTER</p>
        <h1>Find your path. Build your future.</h1>
        <p>
          Take practical steps toward a career that matches your interests,
          strengths, and goals.
        </p>
      </section>

      <section className="career-guidance-section">
        <h2>Where would you like to start?</h2>

        <div className="career-guidance-grid">
          {guidanceItems.map((item) => (
            <article className="career-guidance-card" key={item.number}>
              <span className="career-guidance-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href={item.link}>{item.action} →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="career-guidance-tip">
        <h2>A helpful reminder</h2>
        <p>
          You don’t need to have your entire career figured out today. Start
          with one small step, learn from the experience, and adjust as you go.
        </p>
      </section>
    </main>
  );
}

export default CareerGuidance;