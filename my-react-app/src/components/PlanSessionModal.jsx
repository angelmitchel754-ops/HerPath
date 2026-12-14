import { useState } from "react";
import "./PlanSessionModal.css";

function PlanSessionModal({ mentorshipId, menteeName, onClose, onCreated }) {
  const [title, setTitle] = useState("Mentorship Session");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("16:00");
  const [duration, setDuration] = useState(60);
  const [agenda, setAgenda] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!date) {
      setError("Please pick a date.");
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("access");
      // Combine date + time into ISO
      const scheduledFor = new Date(`${date}T${time}`).toISOString();

      const response = await fetch("/api/mentor/sessions/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mentorship: mentorshipId,
          title,
          scheduled_for: scheduledFor,
          duration_minutes: Number(duration),
          agenda,
          meeting_link: meetingLink,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || data.error || "Could not create session.");
      }
      onCreated();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="plan-modal-overlay" onClick={onClose}>
      <div className="plan-modal" onClick={(e) => e.stopPropagation()}>
        <h2>📅 Plan Session with {menteeName}</h2>
        <p className="plan-modal-subtitle">
          Mentee will confirm or suggest another time.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Session Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Mentorship Session"
          />

          <label>Agenda: What will you talk about?</label>
          <textarea
            value={agenda}
            onChange={(e) => setAgenda(e.target.value)}
            placeholder="e.g. Review CV, discuss full-stack roadmap..."
          />

          <div className="plan-modal-row">
            <div>
              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Start Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="plan-modal-row">
            <div>
              <label>Duration</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value={30}>30 minutes</option>
                <option value={60}>60 minutes</option>
                <option value={90}>90 minutes</option>
              </select>
            </div>
            <div>
              <label>Meeting Link (optional)</label>
              <input
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
                placeholder="Google Meet / Zoom link - leave blank for auto Jitsi"
              />
            </div>
          </div>

          {error && <div className="plan-modal-error">{error}</div>}

          <div className="plan-modal-actions">
            <button type="button" className="btn-plan-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-plan-submit" disabled={loading}>
              {loading ? "Creating..." : "Propose Session"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PlanSessionModal;