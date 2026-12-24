import { useEffect, useState } from "react";
import "../styles/Components.css";

function ProgressBar({ value, label, pointsEarned, targetPoints }) {
  const safeValue = Math.min(100, Math.max(0, value));
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timeout = window.setTimeout(() => setAnimatedValue(safeValue), 80);
    return () => window.clearTimeout(timeout);
  }, [safeValue]);

  return (
    <div className="progress-component">
      <div className="progress-copy">
        <p>{label}</p>
        <strong>{safeValue}%</strong>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={safeValue}
      >
        <span
          className="progress-fill"
          style={{ width: `${animatedValue}%` }}
        ></span>
      </div>
      <div className="progress-labels">
        <span>{pointsEarned} points earned</span>
        <span>{targetPoints} target points</span>
      </div>
    </div>
  );
}

export default ProgressBar;
