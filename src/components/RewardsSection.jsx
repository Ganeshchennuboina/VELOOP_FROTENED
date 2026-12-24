import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { rewardOffers } from "../data/dashboardData";
import Button from "./Button";
import ConfirmationModal from "./ConfirmationModal";
import "../styles/Rewards.css";

const categories = ["All", "Shopping", "Food", "Entertainment", "Gift Cards"];

function RewardsSection({
  pointsBalance,
  claimedRewards,
  onRedeem,
  rewardMessage,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [redeemCandidate, setRedeemCandidate] = useState(null);

  const filteredRewards = useMemo(() => {
    const query = search.trim().toLowerCase();
    return rewardOffers.filter((reward) => {
      const matchesCategory = category === "All" || reward.category === category;
      const matchesSearch =
        query.length === 0 ||
        reward.title.toLowerCase().includes(query) ||
        reward.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const confirmRedeem = () => {
    if (redeemCandidate && onRedeem(redeemCandidate)) {
      setRedeemCandidate(null);
    }
  };

  return (
    <section id="rewards" className="dashboard-section rewards-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Rewards management</p>
          <h2>Explore and redeem sample rewards</h2>
          <p className="section-description">
            Search, filter and redeem fictional offers using your sample balance.
          </p>
        </div>
        <div className="points-balance">
          <span>Sample balance</span>
          <strong>{pointsBalance.toLocaleString()} pts</strong>
        </div>
      </div>

      <div className="reward-controls">
        <label className="reward-search">
          <span className="sr-only">Search rewards</span>
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={search}
            placeholder="Search rewards"
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <div className="category-tabs" aria-label="Filter rewards by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={category === item ? "is-active" : ""}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {filteredRewards.length > 0 ? (
        <div className="reward-grid">
          {filteredRewards.map((reward) => {
            const claimed = claimedRewards.includes(reward.id);
            const insufficient = pointsBalance < reward.cost;

            return (
              <article className="reward-card" key={reward.id}>
                <img
                  className="reward-card-image"
                  src={reward.image}
                  alt={`${reward.title} reward illustration`}
                />
                <div className="reward-card-content">
                  <span className="reward-category">{reward.category}</span>
                  <h3>{reward.title}</h3>
                  <p>{reward.description}</p>
                </div>
                <div className="reward-card-footer">
                  <strong>{reward.cost} <span>sample pts</span></strong>
                  <Button
                    variant={claimed ? "success" : "compact"}
                    disabled={claimed}
                    onClick={() => setRedeemCandidate(reward)}
                  >
                    {claimed ? "Redeemed" : insufficient ? "Not enough points" : "Redeem"}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No rewards found</h3>
          <p>Try another search or category.</p>
        </div>
      )}

      <p className="reward-message" role="status" aria-live="polite">
        {rewardMessage || "Redemption only changes this frontend demo."}
      </p>

      <ConfirmationModal
        open={Boolean(redeemCandidate)}
        title="Confirm sample redemption?"
        message={
          redeemCandidate
            ? `Redeem ${redeemCandidate.title} for ${redeemCandidate.cost} sample points?`
            : ""
        }
        confirmLabel="Redeem reward"
        onConfirm={confirmRedeem}
        onCancel={() => setRedeemCandidate(null)}
      />
    </section>
  );
}

export default RewardsSection;
