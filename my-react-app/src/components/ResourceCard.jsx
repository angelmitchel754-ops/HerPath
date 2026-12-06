import "./ResourceCard.css";

function ResourceCard({
  title = "Getting Started with Web Development",
  category = "Web development",
  level = "Beginner",
  description = "A beginner-friendly guide to help you build your first website.",
  onViewDetails,
}) {
  return (
    <article className="resource-card">
      <div className="resource-card-tags">
        <span>{category}</span>
        <span>{level}</span>
      </div>

      <h3>{title}</h3>
      <p className="resource-card-description">{description}</p>

      <button
        type="button"
        className="resource-card-button"
        onClick={onViewDetails}
      >
        View resource
      </button>
    </article>
  );
}

export default ResourceCard;