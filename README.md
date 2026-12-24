# VELOOP Rewards Dashboard

A professional React and Vite frontend dashboard for a fictional rewards
experience. The application is frontend-only and uses demonstration values only.

## Features

- Exact demo login validation
- Three built-in demo accounts
- Create-your-own demo account with email and password
- Custom account persistence in localStorage
- Personalized welcome with current date
- Animated summary counters and refresh loading state
- LocalStorage-backed points, profile, theme and notification state
- Responsive Home, Rewards, Activity and Profile navigation
- Mobile hamburger menu
- Welcome section with Explore Rewards action
- Three reusable summary cards
- Animated 65% rewards progress bar with milestones
- Reward search, category filtering and confirmation modal
- Reward images, redemption, point updates and success toasts
- Activity search, status filtering and Show More / Show Less
- Editable profile with membership level
- Notification dropdown, unread count and Mark All as Read
- Persistent light/dark theme
- Responsive desktop, tablet and mobile layouts
- Accessible labels, focus states and reduced-motion support

## Technology stack

- React.js with Vite
- JavaScript ES6+
- HTML5
- CSS3 with Grid and Flexbox
- Lucide React icons
- React Hooks

## Demo credentials

- Email: `alex@example.com`
- Password: `Velop@123`

The credentials are frontend-only demo values and do not authenticate with a server.

## Run locally

```powershell
npm install
npm run dev
```

Open the local address printed by Vite.

## Production build

```powershell
npm run build
npm run preview
```

## Folder structure

```text
src/
  components/
    ActivityItem.jsx
    ActivitySection.jsx
    AnimatedCounter.jsx
    Button.jsx
    ConfirmationModal.jsx
    Navbar.jsx
    NotificationDropdown.jsx
    ProfileSection.jsx
    ProgressBar.jsx
    ProgressSection.jsx
    RewardsSection.jsx
    SummaryCard.jsx
    Toast.jsx
  pages/
    Dashboard.jsx
    Login.jsx
  styles/
    App.css
    Components.css
    Dashboard.css
    Navbar.css
    Rewards.css
    Activity.css
    Progress.css
    Profile.css
    Notification.css
    Modal.css
    Toast.css
    index.css
  App.jsx
  main.jsx
  data/
    dashboardData.js
  hooks/
    useLocalStorage.js
styles.css
```

## Screenshots

Add desktop and mobile screenshots to a `screenshots/` folder before submission.
Existing preview screenshots from earlier versions are stored in the project.

## Frontend-only limitation

All points, reward values, activities, profile details and login credentials are
fictional examples. The project does not connect to a backend, database, payment
system or real API.
