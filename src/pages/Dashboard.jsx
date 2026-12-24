import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import RewardsSection from "../components/RewardsSection";
import ActivitySection from "../components/ActivitySection";
import ProgressSection from "../components/ProgressSection";
import ProfileSection from "../components/ProfileSection";
import Button from "../components/Button";
import Toast from "../components/Toast";
import useLocalStorage from "../hooks/useLocalStorage";
import {
  activities,
  initialNotifications,
} from "../data/dashboardData";
import "../styles/Dashboard.css";

function Dashboard({ account, onSignOut }) {
  const [theme, setTheme] = useLocalStorage("velop-theme", "light");
  const [profile, setProfile] = useLocalStorage(
    `velop-profile-${account.id}`,
    account.profile,
  );
  const [pointsBalance, setPointsBalance] = useLocalStorage(
    `velop-points-${account.id}`,
    account.points,
  );
  const [claimedRewards, setClaimedRewards] = useLocalStorage(
    `velop-redeemed-rewards-${account.id}`,
    [],
  );
  const [notifications, setNotifications] = useLocalStorage(
    `velop-notifications-${account.id}`,
    initialNotifications,
  );
  const [rewardMessage, setRewardMessage] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const hideToast = useCallback(() => setToast(null), []);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleRedeem = (reward) => {
    if (claimedRewards.includes(reward.id)) {
      showToast("This sample reward is already redeemed.", "error");
      return false;
    }

    if (pointsBalance < reward.cost) {
      showToast("Not enough sample points for this reward.", "error");
      return false;
    }

    setPointsBalance((current) => current - reward.cost);
    setClaimedRewards((current) => [...current, reward.id]);
    setRewardMessage(
      `${reward.title} was successfully redeemed with sample points.`,
    );
    setNotifications((current) => [
      {
        id: Date.now(),
        title: "Reward redeemed",
        message: `${reward.title} was added to your demo rewards.`,
        type: "reward",
        read: false,
      },
      ...current,
    ]);
    showToast(`${reward.title} redeemed successfully.`);
    return true;
  };

  const handleProfileSave = (nextProfile) => {
    setProfile(nextProfile);
    showToast("Profile changes saved to localStorage.");
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      showToast("Dashboard refreshed.");
    }, 700);
  };

  const markAllRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({ ...notification, read: true })),
    );
    showToast("All notifications marked as read.");
  };

  const currentDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  const summaryCards = [
    {
      title: "Total Points",
      value: pointsBalance,
      suffix: "pts",
      description: "Fictional demonstration points",
      icon: "points",
      accent: "gold",
    },
    {
      title: "Available Rewards",
      value: Math.max(0, 12 - claimedRewards.length),
      suffix: "rewards",
      description: "Sample rewards ready to explore",
      icon: "rewards",
      accent: "purple",
    },
    {
      title: "Completed Activities",
      value: 8,
      suffix: "activities",
      description: "Illustrative completed actions",
      icon: "activities",
      accent: "blue",
    },
  ];

  return (
    <div className="dashboard-page">
      <Navbar
        theme={theme}
        onThemeToggle={() =>
          setTheme((current) => (current === "light" ? "dark" : "light"))
        }
        onSignOut={onSignOut}
        profileName={profile.name}
        notifications={notifications}
        onMarkAllRead={markAllRead}
      />

      <main id="home" className="page-shell dashboard-main">
        <section className="welcome-panel dashboard-welcome" aria-labelledby="welcome-title">
          <div>
            <p className="eyebrow">VELOOP Rewards Dashboard</p>
            <h1 id="welcome-title">Welcome Back, {profile.name}!</h1>
            <p className="welcome-copy">
              View your fictional reward points, explore sample rewards and track your
              progress in one clear dashboard.
            </p>
            <p className="current-date">
              <CalendarDays size={17} aria-hidden="true" />
              {currentDate}
            </p>
          </div>
          <div className="welcome-actions">
            <Button
              variant="primary"
              onClick={() => scrollTo("rewards")}
              ariaLabel="Explore rewards"
            >
              Explore Rewards <ArrowRight size={18} />
            </Button>
            <Button
              variant="secondary"
              disabled={refreshing}
              onClick={handleRefresh}
              ariaLabel="Refresh dashboard"
            >
              <RefreshCw
                size={17}
                className={refreshing ? "is-spinning" : ""}
              />
              {refreshing ? "Refreshing..." : "Refresh dashboard"}
            </Button>
            <span className="demo-badge">
              <span className="status-dot" aria-hidden="true"></span>
              Fictional demo values
            </span>
          </div>
        </section>

        <section className="summary-grid" aria-label="Reward summary">
          {summaryCards.map((card) => (
            <SummaryCard key={card.title} {...card} />
          ))}
        </section>

        <RewardsSection
          pointsBalance={pointsBalance}
          claimedRewards={claimedRewards}
          onRedeem={handleRedeem}
          rewardMessage={rewardMessage}
        />

        <ProgressSection currentPoints={1625} targetPoints={2500} />

        <ActivitySection
          activities={activities}
          onViewActivity={() => scrollTo("activity")}
        />

        <ProfileSection profile={profile} onSave={handleProfileSave} />
      </main>

      <footer>
        <p>
          <Sparkles size={15} aria-hidden="true" />
          VELOOP Rewards frontend demo · All values are fictional.
        </p>
      </footer>

      <Toast
        message={toast?.message}
        type={toast?.type}
        onClose={hideToast}
      />
    </div>
  );
}

export default Dashboard;
