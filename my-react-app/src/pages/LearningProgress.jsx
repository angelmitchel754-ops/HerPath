import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./LearningProgress.css";

const DEFAULT_ITEMS = [
  {
    id: "profile",
    title: "Complete your profile",
    description: "Add your name, interests and goals so we can match you better.",
    link: "/profile",
    linkText: "Go to profile →",
    progress: 0,
  },
  {
    id: "opportunities",
    title: "Explore opportunities",
    description: "Browse and apply for at least 1 opportunity.",
    link: "/opportunities",
    linkText: "Browse opportunities →",
    progress: 0,
  },
  {
    id: "resources",
    title: "Complete learning resources",
    description: "Finish all 3 resources: CV, Digital Skills & Interviews.",
    link: "/resources",
    linkText: "Continue learning →",
    progress: 0,
  },
  {
    id: "mentorship",
    title: "Prepare for mentorship",
    description: "Write your goals and questions for your mentor.",
    link: "/mentorship",
    linkText: "Find a mentor →",
    progress: 0,
  },
];

function LearningProgress() {
  const [progressItems, setProgressItems] = useState(() => {
    const saved = localStorage.getItem("herpath-progress");
    return saved ? JSON.parse(saved) : DEFAULT_ITEMS;
  });

  useEffect(() => {
    localStorage.setItem("herpath-progress", JSON.stringify(progressItems));
  }, [progressItems]);

  // Overall = average of all milestones
  const overall = Math.round(
    progressItems.reduce((sum, item) => sum + item.progress, 0) / progressItems.length
  );

  const completedCount = progressItems.filter((i) => i.progress === 100).length;

  function markComplete(id) {
    setProgressItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, progress: 100 } : item
      )
    );
  }

  function resetProgress() {
    setProgressItems(DEFAULT_ITEMS);
    localStorage.removeItem("herpath-progress");
  }

  function getMessage() {
    if (overall === 100) return "Amazing! You've completed your journey 🎉";
    if (overall >= 75) return "So close — you're almost there!";
    if (overall >= 50) return "Keep going — every step counts.";
    return "Great start — let's keep moving!";
  }

  return (
    <main className="learning-progress-page">
      <header className="progress-header">
        <p className="progress-eyebrow">YOUR JOURNEY</p>
        <h1>Learning Progress</h1>
        <p>Track your learning activities and celebrate each step forward.</p>
      </header>

      <section className="progress-summary">
        <div>
          <h2>Your overall progress</h2>
          <p>{getMessage()}</p>
          <p className="progress-meta">
            {completedCount} of {progressItems.length} milestones completed
          </p>
          <button className="reset-btn" onClick={resetProgress}>
            Reset progress
          </button>
        </div>

        <div
          className="progress-circle"
          aria-label={`${overall} percent overall progress`}
          style={{
            background: `conic-gradient(#e91e63 ${overall * 3.6}deg, #f3e0ee 0deg)`,
          }}
        >
          <span>{overall}%</span>
        </div>
      </section>

      <section className="progress-list">
        <h2>Learning milestones</h2>

        {progressItems.map((item) => (
          <article className="progress-item" key={item.id}>
            <div className="progress-item-heading">
              <h3>
                {item.title} {item.progress === 100 && "✅"}
              </h3>
              <span>{item.progress}%</span>
            </div>

            <p className="progress-item-desc">{item.description}</p>

            <div
              className="progress-bar"
              role="progressbar"
              aria-label={item.title}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={item.progress}
            >
              <div
                className="progress-bar-fill"
                style={{ width: `${item.progress}%` }}
              />
            </div>

            <div className="progress-item-actions">
              <Link to={item.link} className="progress-link">
                {item.linkText}
              </Link>
              {item.progress < 100 && (
                <button
                  className="complete-btn"
                  onClick={() => markComplete(item.id)}
                >
                  Mark as complete
                </button>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default LearningProgress;