import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import ActivityItem from "./ActivityItem";
import Button from "./Button";
import "../styles/Activity.css";

const statuses = ["All", "Completed", "Reward", "Bonus", "Viewed"];

function ActivitySection({ activities, onViewActivity }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filteredActivities = useMemo(() => {
    const query = search.trim().toLowerCase();
    return activities.filter((activity) => {
      const matchesStatus = status === "All" || activity.status === status;
      const matchesSearch =
        query.length === 0 ||
        activity.name.toLowerCase().includes(query) ||
        activity.description.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [activities, search, status]);

  const visibleActivities = showAll
    ? filteredActivities
    : filteredActivities.slice(0, 4);

  return (
    <section id="activity" className="dashboard-section activity-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Recent activity</p>
          <h2>Completed activities</h2>
        </div>
        <Button variant="secondary" onClick={onViewActivity}>
          View Activity
        </Button>
      </div>

      <div className="activity-controls">
        <label className="activity-search">
          <span className="sr-only">Search activities</span>
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={search}
            placeholder="Search activities"
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <div className="activity-status-tabs" aria-label="Filter activities by status">
          {statuses.map((item) => (
            <button
              key={item}
              type="button"
              className={status === item ? "is-active" : ""}
              aria-pressed={status === item}
              onClick={() => setStatus(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {visibleActivities.length > 0 ? (
        <ul className="activity-list">
          {visibleActivities.map((activity) => (
            <ActivityItem key={activity.id} activity={activity} />
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <h3>No activities found</h3>
          <p>Try another search or status filter.</p>
        </div>
      )}

      {filteredActivities.length > 4 && (
        <Button
          variant="secondary"
          className="activity-toggle"
          ariaExpanded={showAll}
          onClick={() => setShowAll((current) => !current)}
        >
          {showAll ? (
            <>Show Less <ChevronUp size={17} /></>
          ) : (
            <>Show More <ChevronDown size={17} /></>
          )}
        </Button>
      )}
    </section>
  );
}

export default ActivitySection;
