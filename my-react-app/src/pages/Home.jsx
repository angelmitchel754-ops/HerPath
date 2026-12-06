import './Home.css';
import Button from '../components/Button';

function Home() {
  return (
    <div className="home-page">

      {/* Hero section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            Empowering women, creating possibilities
          </span>

          <h1>
            Your future starts
            <span> with HerPath.</span>
          </h1>

          <p>
            Discover scholarships, internships, mentorship,
            and learning opportunities designed to help you
            grow, succeed, and shape your future.
          </p>

          <div className="hero-buttons">
            <a href="/opportunities" className="hero-primary-btn">
              Explore Opportunities
            </a>

            <a href="/about" className="hero-secondary-btn">
              Learn About HerPath
            </a>
          </div>

          <div className="hero-trust">
            <span>Scholarships</span>
            <span>Career Growth</span>
            <span>Mentorship</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-placeholder">
            <span className="hero-image-icon">✦</span>
            <h2>Your dreams deserve a path.</h2>
            <p>Find opportunities. Build your future.</p>
          </div>

          <div className="floating-card">
            <span className="floating-card-icon">✦</span>
            <div>
              <strong>Your next opportunity</strong>
              <p>Could be one click away.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction section */}
      <section className="intro-section">
        <span className="section-label">WELCOME TO HERPATH</span>

        <h2>
          Your ambition deserves
          <span> opportunity.</span>
        </h2>

        <p>
          HerPath helps women access the resources, connections,
          and opportunities they need to achieve their goals.
          Whether you're a student, a graduate, or an aspiring
          entrepreneur, your journey starts here.
        </p>
      </section>

      {/* Features section */}
      <section className="features-section">
        <div className="section-heading">
          <span className="section-label">WHAT YOU CAN DO</span>

          <h2>Find your next opportunity</h2>

          <p>
            Everything you need to take your next step,
            all in one place.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎓</div>

            <h3>Discover Opportunities</h3>

            <p>
              Find scholarships, internships, and training
              programmes that match your goals.
            </p>

            <a href="/opportunities">
              Explore opportunities →
            </a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌱</div>

            <h3>Build Your Skills</h3>

            <p>
              Access learning resources, career guides,
              and practical skills to help you grow.
            </p>

            <a href="/resources">
              Start learning →
            </a>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤝</div>

            <h3>Connect With Mentors</h3>

            <p>
              Learn from experienced women who can guide
              and support your career journey.
            </p>

            <a href="/mentorship">
              Find mentorship →
            </a>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="cta-section">
        <div>
          <h2>Ready to take your next step?</h2>

          <p>
            Create your HerPath account and start exploring
            opportunities that match your ambitions.
          </p>
        </div>

        <a href="/signup" className="cta-button">
          Create Your Account →
        </a>
      </section>

    </div>
  );
}

export default Home;