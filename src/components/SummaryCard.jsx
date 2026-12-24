import { Activity, Gift, Star } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import "../styles/Components.css";

const icons = {
  points: Star,
  rewards: Gift,
  activities: Activity,
};

function SummaryCard({
  title,
  value,
  description,
  icon,
  accent = "blue",
  suffix = "",
}) {
  const Icon = icons[icon] || Star;

  return (
    <article className="summary-card">
      <div className={`card-icon card-icon--${accent}`} aria-hidden="true">
        <Icon size={24} strokeWidth={2.2} />
      </div>
      <div>
        <p className="card-label">{title}</p>
        <p className="card-value">
          <AnimatedCounter value={Number(value)} suffix={suffix} />
        </p>
        <p className="card-note">{description}</p>
      </div>
    </article>
  );
}

export default SummaryCard;
