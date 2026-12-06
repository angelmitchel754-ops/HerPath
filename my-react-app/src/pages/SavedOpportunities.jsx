import { Link } from "react-router-dom";
import "./SavedOpportunities.css";

const savedOpportunities = [
  {
    title: "Scholarship opportunities",
    category: "Education",
    description: "Explore funding options for your education.",
    deadline: "Check the official listing for deadlines",
  },
  {
    title: "Internship opportunities",
    category: "Career",
    description: "Find opportunities to gain practical experience.",
    deadline: "Check the official listing for deadlines",
  },
];

function SavedOpportunities() {
  return (
    <section className="saved-page">
      <header className="saved-header">
        <p className="eyebrow">Your collection</p>
        <h1>Saved opportunities</h1>
        <p>Keep useful opportunities together so you can return to them.</p>
      </header>

      <div className="saved-content">
        {savedOpportunities.length === 0 ? (
          <div className="saved-empty">
            <h2>No saved opportunities yet</h2>
            <p>Browse opportunities and save ones you want to revisit.</p>
            <Link to="/opportunities">Explore opportunities</Link>
          </div>
        ) : (
          <div className="saved-grid">
            {savedOpportunities.map((opportunity) => (
              <article className="saved-card" key={opportunity.title}>
                <span>{opportunity.category}</span>
                <h2>{opportunity.title}</h2>
                <p>{opportunity.description}</p>
                <small>{opportunity.deadline}</small>
                <Link to="/opportunities">Browse opportunities</Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default SavedOpportunities;