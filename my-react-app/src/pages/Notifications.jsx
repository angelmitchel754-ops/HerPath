import "./Notifications.css";

const notifications = [
  {
    title: "Application under review",
    message:
      "Your application for Frontend Developer Intern is currently under review.",
    time: "2 hours ago",
    type: "application",
    unread: true,
  },
  {
    title: "New mentorship session",
    message: "A new career mentorship session is available to book.",
    time: "Yesterday",
    type: "mentorship",
    unread: true,
  },
  {
    title: "New opportunities available",
    message: "Check out the latest opportunities added to HerPath.",
    time: "3 days ago",
    type: "opportunity",
    unread: false,
  },
];

function Notifications() {
  return (
    <main className="notifications-page">
      <section className="notifications-header">
        <p className="notifications-eyebrow">STAY UP TO DATE</p>
        <h1>Notifications</h1>
        <p>Important updates about your HerPath journey.</p>
      </section>

      <section className="notifications-list">
        {notifications.map((notification, index) => (
          <article
            className={`notification-card ${
              notification.unread ? "unread" : ""
            }`}
            key={index}
          >
            <div className="notification-icon" aria-hidden="true">
              {notification.type === "application"
                ? "📄"
                : notification.type === "mentorship"
                ? "🤝"
                : "✨"}
            </div>

            <div className="notification-content">
              <div className="notification-title-row">
                <h2>{notification.title}</h2>
                {notification.unread && (
                  <span className="notification-new">New</span>
                )}
              </div>

              <p>{notification.message}</p>
              <span className="notification-time">{notification.time}</span>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Notifications;