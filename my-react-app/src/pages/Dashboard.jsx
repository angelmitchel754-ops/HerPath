import { Link } from "react-router-dom";
import "./Dashboard.css";
import SessionsList from "../components/SessionsList";

const dashboardLinks = [
  {
    title: "Explore opportunities",
    description: "Browse scholarships, internships, and career opportunities.",
    path: "/opportunities",
    linkText: "Browse opportunities",
  },
  {
    title: "Learning resources",
    description: "Find guides to help you develop skills and plan your career.",
    path: "/resources",
    linkText: "View resources",
  },
  {
    title: "Mentorship",
    description: "Explore areas where guidance from experienced people can help.",
    path: "/mentorship",
    linkText: "Explore mentorship",
  },
];

function Dashboard() {
  return (
    <section className="dashboard-page">
      <header className="dashboard-welcome">
        <p className="eyebrow">Your HerPath space</p>
        <h1>Welcome to your dashboard</h1>
        <p>
          Start exploring opportunities and resources to support your next step.
        </p>
      </header>

      <div className="dashboard-content">
        {/* NEW - MENTEE SESSIONS */}
        <div style={{ marginBottom: "2rem", background: "#fff", padding: "1.5rem", borderRadius: "12px" }}>
          <h2>Your Upcoming Sessions 📅</h2>
          <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "1rem" }}>
            Sessions proposed by your mentors. Accept or suggest another time.
          </p>
          <SessionsList isMentor={false} />
        </div>

        <h2>Quick access</h2>

        <div className="dashboard-grid">
          {dashboardLinks.map((item) => (
            <article className="dashboard-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link to={item.path}>{item.linkText} →</Link>
            </article>
          ))}
        </div>

        <div className="dashboard-note">
          <h2>Your journey</h2>
          <p>
            Your saved opportunities, applications, and learning progress will
            appear here once we connect the dashboard to your account.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;