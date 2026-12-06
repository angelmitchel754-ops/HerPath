import "./RequestMentorship.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function RequestMentorship() {
  const navigate = useNavigate();
  const location = useLocation();

  // The mentor details page will pass this ID when opening the form.
  const mentorId = location.state?.mentorId;

  const [topic, setTopic] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!mentorId) {
      setError("Please open this form from a mentor's details page.");
      return;
    }

    const token = localStorage.getItem("access");

    if (!token) {
      setError("Please log in before requesting mentorship.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(
        "http://127.0.0.1:8000/api/mentorship-request/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            mentor_id: mentorId,
            topic: topic.trim(),
          }),
        }
      );

      const responseText = await response.text();

      let data = {};

      try {
        data = responseText ? JSON.parse(requestText) : {};
      } catch {
        data = { detail: responseText };
      }

      console.log("Response status:", response.status);
      console.log("Response data:", data);

      if (!response.ok) {
        setError(
          data.error ||
          data.detail ||
          'Request failed with status ${response.status}'
        );
        return;
      }

      navigate("/mentorship-confirmation");
    } catch (err) {
      console.error("Mentorship error:", err); setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="request-mentorship-page">
      <section className="request-mentorship-card">
        <p className="request-mentorship-label">HERPATH MENTORSHIP</p>

        <h1>Request Mentorship</h1>

        <p>
          Take the next step in your learning journey.
          Submit a request to connect with your mentor.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="mentorship-topic">
            What would you like help with?
          </label>

          <textarea
            id="mentorship-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Tell your mentor what you would like to learn..."
            required
          />

          {error && <p role="alert">{error}</p>}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default RequestMentorship;