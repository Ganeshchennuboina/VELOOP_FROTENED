import { CheckCircle2, Sparkles } from "lucide-react";
import ProgressBar from "./ProgressBar";
import "../styles/Progress.css";

const milestones = [25, 50, 75, 100];

function ProgressSection({ currentPoints, targetPoints }) {
  const percentage = Math.min(
    100,
    Math.round((currentPoints / targetPoints) * 100),
  );
  const reachedMilestone = milestones.filter((item) => percentage >= item).pop();

  return (
    <section id="progress" className="dashboard-section progress-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Rewards progress</p>
          <h2>Progress toward your sample reward</h2>
        </div>
        <span className="level-pill">{percentage}% complete</span>
      </div>

      <ProgressBar
        value={percentage}
        label="Sample reward progress"
        pointsEarned={currentPoints.toLocaleString()}
        targetPoints={targetPoints.toLocaleString()}
      />

      <div className="milestone-list" aria-label="Progress milestones">
        {milestones.map((milestone) => (
          <div
            key={milestone}
            className={percentage >= milestone ? "is-reached" : ""}
          >
            <span>{percentage >= milestone ? <CheckCircle2 size={18} /> : milestone}</span>
            <p>{milestone}% milestone</p>
          </div>
        ))}
      </div>

      {reachedMilestone && (
        <div className="congratulations-message" role="status">
          <Sparkles size={20} aria-hidden="true" />
          <p>
            Congratulations! You reached the {reachedMilestone}% milestone.
          </p>
        </div>
      )}
    </section>
  );
}

export default ProgressSection;
