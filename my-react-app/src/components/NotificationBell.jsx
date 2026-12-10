import { useState, useEffect, useRef } from "react";
import "./NotificationBell.css";

function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [markingIds, setMarkingIds] = useState([]);
  const [markingAll, setMarkingAll] = useState(false);

  const wrapperRef = useRef(null);

  // Load notifications
  useEffect(() => {
    async function loadNotifications() {
      const token = localStorage.getItem("access");

      if (!token) {
        setNotifications([]);
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        const res = await fetch("/api/notifications/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Could not load notifications.");
        }

        const data = await res.json();
        setNotifications(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error("Notification loading error:", err);
        setError("Could not load notifications.");
      } finally {
        setIsLoading(false);
      }
    }

    loadNotifications();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Mark one notification as read
  const markAsRead = async (notificationId) => {
    const notification = notifications.find(
      (item) => item.id === notificationId
    );

    if (!notification || notification.is_read) return;
    if (markingIds.includes(notificationId) || markingAll) return;

    const token = localStorage.getItem("access");

    if (!token) {
      setError("Please log in again.");
      return;
    }

    setError("");
    setMarkingIds((previous) => [...previous, notificationId]);

    try {
      const res = await fetch(
        `/api/notifications/${notificationId}/read/`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) {
        throw new Error("Could not mark notification as read.");
      }

      setNotifications((previous) =>
        previous.map((item) =>
          item.id === notificationId
            ? { ...item, is_read: true }
            : item
        )
      );
    } catch (err) {
      console.error(err);
      setError("Could not mark notification as read.");
    } finally {
      setMarkingIds((previous) =>
        previous.filter((id) => id !== notificationId)
      );
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    if (unreadCount === 0 || markingAll) return;

    const token = localStorage.getItem("access");

    if (!token) {
      setError("Please log in again.");
      return;
    }

    setMarkingAll(true);
    setError("");

    try {
      const res = await fetch(
        "/api/notifications/mark-all-read/",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) {
        throw new Error("Could not mark all notifications as read.");
      }

      setNotifications((previous) =>
        previous.map((item) => ({
          ...item,
          is_read: true,
        }))
      );
    } catch (err) {
      console.error(err);
      setError("Could not mark all notifications as read.");
    } finally {
      setMarkingAll(false);
    }
  };

  // Calculate unread notifications
  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length;

  return (
    <div className="notification-wrapper" ref={wrapperRef}>
      <button
        type="button"
        className="notification-bell"
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((previous) => !previous)}
      >
        <span className="bell-icon">🔔</span>

        {unreadCount > 0 && (
          <span className="notification-count">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-dropdown-header">
            <h3>Notifications</h3>
            <span>{unreadCount} unread</span>
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              className="mark-all-read"
              onClick={markAllAsRead}
              disabled={markingAll}
            >
              {markingAll
                ? "Marking all as read..."
                : "✓ Mark all as read"}
            </button>
          )}

          {isLoading ? (
            <div className="notification-empty">
              <p>Loading notifications...</p>
            </div>
          ) : error ? (
            <div className="notification-empty">
              <p>{error}</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="notification-empty">
              <p>No notifications yet.</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-item ${
                  notification.is_read ? "read" : "unread"
                }`}
                onClick={() => markAsRead(notification.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();
                    markAsRead(notification.id);
                  }
                }}
              >
                <strong>{notification.title}</strong>

                <p>{notification.message}</p>

                <small>
                  {new Date(notification.created_at).toLocaleString()}
                </small>

                {!notification.is_read && (
                  <span className="unread-dot" />
                )}

                {notification.is_read && (
                  <small className="read-label">
                    ✓ Read
                  </small>
                )}

                {markingIds.includes(notification.id) && (
                  <small>Marking as read...</small>
                )}
              </div>
            ))
          )}

          <a
            href="/notifications"
            className="view-all-notifications"
            onClick={() => setIsOpen(false)}
          >
            View all notifications
          </a>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;