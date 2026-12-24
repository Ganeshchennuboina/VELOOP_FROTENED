import { CheckCircle2, Gift, Star, Trophy } from "lucide-react";
import "../styles/Components.css";

const statusIcons = {
  completed: CheckCircle2,
  reward: Gift,
  milestone: Trophy,
  points: Star,
};

function ActivityItem({ activity }) {
  const Icon = statusIcons[activity.type] || CheckCircle2;

  return (
    <li className="activity-item">
      <span className={`activity-icon activity-icon--${activity.color}`} aria-hidden="true">
        <Icon size={19} />
      </span>
      <div>
        <strong>{activity.name}</strong>
        <p>{activity.description}</p>
      </div>
      <div className="activity-item-meta">
        <time dateTime={activity.dateTime}>{activity.date}</time>
        <span className="activity-points">+{activity.points} pts</span>
        <span className={`status-badge status-badge--${activity.status.toLowerCase()}`}>
          {activity.status}
        </span>
      </div>
    </li>
  );
}

export default ActivityItem;
