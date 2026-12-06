import "./About.css";

function About() {
  return (
    <section className="about-page">
      <header className="about-hero">
        <p className="eyebrow">About HerPath</p>
        <h1>Helping women find their next step</h1>
        <p>
          HerPath is a platform designed to help women explore opportunities,
          build skills, and take meaningful steps toward their goals.
        </p>
      </header>

      <div className="about-content">
        <article className="about-section">
          <h2>Our mission</h2>
          <p>
            Our mission is to make useful opportunities and learning resources
            easier to discover, so women can make informed decisions about
            their education and careers.
          </p>
        </article>

        <article className="about-section">
          <h2>What you can find here</h2>
          <ul>
            <li>Scholarships, internships, and career opportunities</li>
            <li>Guides for learning and developing useful skills</li>
            <li>Resources to support career planning and personal growth</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default About;