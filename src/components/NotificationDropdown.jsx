import { useState } from "react";
import { Bell, CheckCheck, X } from "lucide-react";
import "../styles/Notification.css";

function NotificationDropdown({ notifications, onMarkAllRead }) {
  const [open, setOpen] = useState(false);
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  return (
    <div className="notification-wrap">
      <button
        className="notification-button"
        type="button"
        aria-label={`View notifications, ${unreadCount} unread`}
        aria-expanded={open}
        aria-controls="notification-panel"
        onClick={() => setOpen((current) => !current)}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="notification-count" aria-hidden="true">{unreadCount}</span>
        )}
      </button>

      {open && (
        <aside id="notification-panel" className="notification-panel">
          <div className="notification-heading">
            <div>
              <p className="eyebrow">Notifications</p>
              <h2>Demo updates</h2>
            </div>
            <button
              type="button"
              aria-label="Close notifications"
              onClick={() => setOpen(false)}
            >
              <X size={17} />
            </button>
          </div>

          <div className="notification-list">
            {notifications.map((notification) => (
              <div
                className={`notification-item${notification.read ? " is-read" : ""}`}
                key={notification.id}
              >
                <span aria-hidden="true">{notification.type === "reward" ? "★" : "✓"}</span>
                <div>
                  <strong>{notification.title}</strong>
                  <p>{notification.message}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="mark-all-button"
            disabled={unreadCount === 0}
            onClick={onMarkAllRead}
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>
        </aside>
      )}
    </div>
  );
}

export default NotificationDropdown;
