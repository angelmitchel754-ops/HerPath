import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MentorDashboard.css";

function MentorDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const token = localStorage.getItem("access");

        const response = await fetch(
          "http://127.0.0.1:8000/api/mentor/dashboard/",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          if (response.status === 401) {
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");
            localStorage.removeItem("account_type");
            navigate("/login");
            return;
          }

          throw new Error(
            data.detail || data.message || "Unable to load mentor dashboard."
          );
        }

        setDashboard(data);
      } catch (err) {
        setError(err.message || "Could not connect to the server.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("account_type");

    navigate("/login", { replace: true });
  }

  async function handleRequestAction(requestId, action) {
    try {
      const token = localStorage.getItem("access");
      const response = await fetch(
        `http://127.0.0.1:8000/api/mentor/requests/${requestId}/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ action }),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        alert(data.error || data.detail || "Could not update request.");
        return;
      }

      alert(data.message);
      window.location.reload();
    } catch (error) {
      alert("Could not connect to the server.");
    }
  }

  if (loading) {
    return (
      <div className="mentor-loading">
        Loading your mentor dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mentor-error">
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }

  if (!dashboard) {
    return null;
  }

  const { mentor, requests, total_requests, pending_requests } = dashboard;

  return (
    <main className="mentor-dashboard">

      {/* HEADER */}
      <header className="mentor-dashboard-header">
        <div>
          <p className="mentor-eyebrow">HERPATH MENTOR PORTAL</p>
          <h1>Welcome, {mentor.name || "Mentor"}!</h1>
          <p>
            Manage your mentorship profile and support your students.
          </p>
        </div>

        <button
          className="mentor-logout-btn"
          onClick={handleLogout}
        >
          Log out
        </button>
      </header>

      {/* PROFILE */}
      <section className="mentor-profile-card">
        <div className="mentor-avatar">
          {mentor.name?.charAt(0).toUpperCase() || "M"}
        </div>

        <div className="mentor-profile-info">
          <h2>{mentor.name}</h2>
          <p>{mentor.email}</p>
          <span>{mentor.expertise} Mentor</span>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="mentor-stats">
        <div className="mentor-stat-card">
          <h3>Total Requests</h3>
          <p>{total_requests}</p>
        </div>

        <div className="mentor-stat-card">
          <h3>Pending Requests</h3>
          <p>{pending_requests}</p>
        </div>

        <div className="mentor-stat-card">
          <h3>Other Requests</h3>
          <p>{total_requests - pending_requests}</p>
        </div>
      </section>

      {/* PROFESSIONAL PROFILE */}
      <section className="mentor-information">
        <h2>My Professional Profile</h2>

        <div className="mentor-information-grid">
          <div>
            <strong>Expertise</strong>
            <p>{mentor.expertise}</p>
          </div>

          <div>
            <strong>Experience</strong>
            <p>{mentor.experience} years</p>
          </div>

          <div>
            <strong>Qualifications</strong>
            <p>{mentor.qualifications || "Not provided"}</p>
          </div>

          <div>
            <strong>Availability</strong>
            <p>{mentor.availability ? "Available" : "Unavailable"}</p>
          </div>
        </div>

        <div className="mentor-bio">
          <strong>About Me</strong>
          <p>{mentor.bio || "No biography provided."}</p>
        </div>
      </section>

      {/* MENTORSHIP REQUESTS */}
      <section className="mentor-requests-section">
        <div className="mentor-section-heading">
          <div>
            <h2>Mentorship Requests</h2>
            <p>View students who have requested your guidance.</p>
          </div>
        </div>

        {requests.length === 0 ? (
          <div className="mentor-empty-state">
            <h3>No requests yet</h3>
            <p>
              New mentorship requests from students will appear here.
            </p>
          </div>
        ) : (
          <div className="mentor-requests-list">
            {requests.map((item) => (
              <article
                className="mentor-request-card"
                key={item.id}
              >
                <div className="mentor-request-details">
                  <h3>{item.student_name || "Student"}</h3>

                  <p>{item.student_email}</p>

                  <p>
                    <strong>Topic:</strong> {item.topic}
                  </p>

                  <p>
                    <strong>Requested:</strong>{" "}
                    {new Date(item.created_at).toLocaleDateString()}
                  </p>

                  {item.scheduled_for && (
                    <p>
                      <strong>Scheduled for:</strong>{" "}
                      {new Date(item.scheduled_for).toLocaleString()}
                    </p>
                  )}
                </div>

                <span
                  className={`mentor-request-status ${item.status.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {item.status}
                </span>
                {item.status === "Pending" && (
                  <div className="mentor-request-actions">
                    <div className="mentor-action-buttons">
                      <button
                        type="button"
                        className="mentor-accept-btn"
                        onClick={() =>
                          handleRequestAction(item.id, "Accepted")
                        }
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        className="mentor-reject-btn"
                        onClick={() =>
                          handleRequestAction(item.id, "Rejected")
                        }
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

    </main>
  );
}

export default MentorDashboard;