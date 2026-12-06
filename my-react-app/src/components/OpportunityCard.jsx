import "./OpportunityCard.css";

function OpportunityCard({
  title = "Frontend Development Internship",
  organization = "Example Tech Company",
  type = "Internship",
  location = "Remote",
  description = "Build practical skills and gain experience in web development.",
  onViewDetails,
}) {
  return (
    <article className="opportunity-card">
      <div className="opportunity-card-top">
        <span className="opportunity-card-type">{type}</span>
        <span className="opportunity-card-location">{location}</span>
      </div>

      <h3>{title}</h3>
      <p className="opportunity-card-organization">{organization}</p>
      <p className="opportunity-card-description">{description}</p>

      <button
        type="button"
        className="opportunity-card-button"
        onClick={onViewDetails}
      >
        View details
      </button>
    </article>
  );
}

export default OpportunityCard;