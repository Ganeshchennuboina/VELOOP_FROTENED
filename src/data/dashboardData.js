const createRewardImage = (label, background, accent) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">
      <rect width="320" height="180" rx="24" fill="${background}"/>
      <circle cx="255" cy="42" r="70" fill="${accent}" opacity=".18"/>
      <circle cx="54" cy="155" r="48" fill="#fff" opacity=".12"/>
      <path d="M92 54h136v72H92z" fill="#fff" opacity=".92"/>
      <path d="M92 82h136M160 54v72" fill="none" stroke="${accent}" stroke-width="9"/>
      <circle cx="160" cy="82" r="16" fill="${accent}"/>
      <text x="160" y="158" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#fff">${label}</text>
    </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const rewardOffers = [
  {
    id: "coffee",
    title: "Coffee voucher",
    description: "A fictional digital coffee voucher.",
    cost: 300,
    category: "Food",
    image: createRewardImage("Coffee", "#a35c39", "#f4c875"),
  },
  {
    id: "gift",
    title: "Gift card",
    description: "A sample gift card for a fictional store.",
    cost: 650,
    category: "Gift Cards",
    image: createRewardImage("Gift", "#5966c8", "#ffd37a"),
  },
  {
    id: "boost",
    title: "Points boost",
    description: "A demo limited-time points boost.",
    cost: 450,
    category: "Shopping",
    image: createRewardImage("Points", "#2d73b9", "#73d4bf"),
  },
  {
    id: "movie",
    title: "Movie night",
    description: "A fictional movie night reward.",
    cost: 500,
    category: "Entertainment",
    image: createRewardImage("Movie", "#5f4ea5", "#f1b6d2"),
  },
  {
    id: "lunch",
    title: "Lunch credit",
    description: "A sample lunch credit for a fictional cafe.",
    cost: 380,
    category: "Food",
    image: createRewardImage("Lunch", "#3d7b70", "#ffd477"),
  },
  {
    id: "shopping",
    title: "Shopping discount",
    description: "A fictional shopping discount coupon.",
    cost: 720,
    category: "Shopping",
    image: createRewardImage("Shop", "#3d65a7", "#9ed0ff"),
  },
  {
    id: "music",
    title: "Music pass",
    description: "A sample entertainment pass.",
    cost: 540,
    category: "Entertainment",
    image: createRewardImage("Music", "#8a4d79", "#f3ca78"),
  },
  {
    id: "birthday",
    title: "Birthday gift",
    description: "A fictional birthday gift card.",
    cost: 900,
    category: "Gift Cards",
    image: createRewardImage("Birthday", "#8b5435", "#f5cf88"),
  },
];

export const activities = [
  {
    id: 1,
    name: "Weekly reward check-in",
    description: "Completed the fictional weekly check-in.",
    date: "Dec 24, 2026",
    dateTime: "2026-12-24",
    points: 120,
    status: "Completed",
    type: "completed",
    color: "blue",
  },
  {
    id: 2,
    name: "Silver level milestone",
    description: "Reached a sample Silver Level 3 milestone.",
    date: "Dec 20, 2026",
    dateTime: "2026-12-20",
    points: 250,
    status: "Completed",
    type: "milestone",
    color: "purple",
  },
  {
    id: 3,
    name: "Reward unlocked",
    description: "Unlocked a fictional coffee voucher reward.",
    date: "Dec 16, 2026",
    dateTime: "2026-12-16",
    points: 80,
    status: "Reward",
    type: "reward",
    color: "gold",
  },
  {
    id: 4,
    name: "Profile preference saved",
    description: "Saved an illustrative activity notification preference.",
    date: "Dec 10, 2026",
    dateTime: "2026-12-10",
    points: 40,
    status: "Completed",
    type: "points",
    color: "blue",
  },
  {
    id: 5,
    name: "Monthly points bonus",
    description: "Received a sample monthly points bonus.",
    date: "Dec 5, 2026",
    dateTime: "2026-12-05",
    points: 300,
    status: "Bonus",
    type: "points",
    color: "gold",
  },
  {
    id: 6,
    name: "Reward catalog viewed",
    description: "Browsed a fictional catalog of sample rewards.",
    date: "Nov 28, 2026",
    dateTime: "2026-11-28",
    points: 25,
    status: "Viewed",
    type: "completed",
    color: "purple",
  },
];

export const initialNotifications = [
  {
    id: 1,
    title: "Progress milestone",
    message: "You are 65% of the way to the sample reward.",
    type: "reward",
    read: false,
  },
  {
    id: 2,
    title: "Activity completed",
    message: "Your weekly reward check-in was completed.",
    type: "activity",
    read: false,
  },
  {
    id: 3,
    title: "New reward available",
    message: "A fictional birthday gift card is available.",
    type: "reward",
    read: true,
  },
];

export const initialProfile = {
  name: "Alex Demo",
  email: "alex@example.com",
  membership: "Silver · Level 3",
};

export const demoUsers = [
  {
    id: "alex",
    email: "alex@example.com",
    password: "Velop@123",
    points: 2450,
    profile: {
      name: "Alex Demo",
      email: "alex@example.com",
      membership: "Silver · Level 3",
    },
  },
  {
    id: "maya",
    email: "maya@example.com",
    password: "Maya@123",
    points: 3200,
    profile: {
      name: "Maya Chen",
      email: "maya@example.com",
      membership: "Gold · Level 4",
    },
  },
  {
    id: "sam",
    email: "sam@example.com",
    password: "Sam@123",
    points: 4100,
    profile: {
      name: "Sam Rivera",
      email: "sam@example.com",
      membership: "Platinum · Level 5",
    },
  },
];
