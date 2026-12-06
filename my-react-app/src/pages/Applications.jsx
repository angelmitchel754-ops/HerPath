import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Applications.css";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchApplications() {
      try {
        const res = await fetch("http://localhost:8000/api/applications/");
        if (!res.ok) throw new Error("Failed to load applications");
        const data = await res.json();
        // Django returns array directly, or { results: [...] } if paginated
        setApplications(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error(err);
        setError("Could not load your applications. Is Django running?");
      } finally {
        setLoading(false);
      }
    }
    fetchApplications();
  }, []);

  const filtered = applications.filter((app) => {
    const status = app.status || "Submitted";
    const matchesFilter = filter === "All" || status === filter;
    const matchesSearch = `${app.opportunity} ${app.full_name} ${app.email}`
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (loading) {
    return (
      <main className="applications-page">
        <h1>My Applications</h1>
        <p>Loading your applications...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="applications-page">
        <h1>My Applications</h1>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try again</button>
      </main>
    );
  }

  return (
    <main className="applications-page">
      <section className="applications-header">
        <p className="applications-eyebrow">YOUR CAREER JOURNEY</p>
        <h1>My Applications</h1>
        <p>Keep track of the opportunities you have applied for.</p>
        <p className="applications-count">
          {applications.length} application{applications.length !== 1 ? "s" : ""} total
        </p>
      </section>

      {/* Search + Filter */}
      <div className="applications-controls">
        <input
          type="text"
          placeholder="Search by opportunity..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="applications-search"
        />
        <div className="applications-filters">
          {["All", "Pending", "Under review", "Interview", "Accepted", "Rejected"].map((s) => (
            <button
              key={s}
              className={filter === s ? "filter-btn active" : "filter-btn"}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <section className="applications-list">
        {filtered.length === 0 ? (
          <div className="no-applications">
            <p>No applications found.</p>
            <Link to="/opportunities" className="browse-btn">
              Browse Opportunities →
            </Link>
          </div>
        ) : (
          filtered.map((app) => {
            const status = app.status || "Pending";
            return (
              <article className="application-card" key={app.id}>
                <div>
                  <h2>{app.opportunity || "Opportunity"}</h2>
                  <p className="application-organization">
                    {app.full_name} • {app.email}
                  </p>
                  <p className="application-date">
                    Applied on{" "}
                    {app.created_at
                      ? new Date(app.created_at).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : app.date || "Recently"}
                  </p>
                  {app.reason && (
                    <p className="application-reason">“{app.reason}”</p>
                  )}
                </div>

                <span
                  className={`application-status ${status
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {status}
                </span>
              </article>
            );
          })
        )}
      </section>
    </main>
  );
}

export default Applications;