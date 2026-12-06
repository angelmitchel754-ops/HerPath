import "./MentorCard.css";

function MentorCard({
  name = "Alex Morgan",
  role = "Software Engineer",
  expertise = "Career planning, web development, and CV guidance",
  onViewDetails,
}) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="mentor-card">
      <div className="mentor-card-avatar" aria-hidden="true">
        {initials}
      </div>

      <h3>{name}</h3>
      <p className="mentor-card-role">{role}</p>
      <p className="mentor-card-expertise">{expertise}</p>

      <button
        type="button"
        className="mentor-card-button"
        onClick={onViewDetails}
      >
        View profile
      </button>
    </article>
  );
}

export default MentorCard;