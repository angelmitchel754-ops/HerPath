import { useNavigate } from "react-router-dom";
import "./MentorshipConfirmation.css";

function MentorshipConfirmation() {
  const navigate = useNavigate();

  return (
    <main className="mentorship-confirmation-page">
      <section className="mentorship-confirmation-card">
        <div className="confirmation-icon">
          ✓
        </div>

        <p className="confirmation-label">
          HERPATH MENTORSHIP
        </p>

        <h1>Request Prepared!</h1>

        <p className="confirmation-message">
          Your mentorship request has been prepared
          successfully. Once connected to our system,
          your request will be sent to your selected
          mentor.]
        </p>

        <div className="confirmation-info">
          <h3>What's next?</h3>

          <p>
            You can return to your mentor's profile
            or continue exploring opportunities on
            HerPath.
          </p>
        </div>

        <div className="confirmation-actions">
          <button
            className="confirmation-primary-btn"
            onClick={() => navigate("/mentorship")}
          >
            Explore Mentors
          </button>

          <button
            className="confirmation-secondary-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </section>
    </main>
  );
}

export default MentorshipConfirmation;