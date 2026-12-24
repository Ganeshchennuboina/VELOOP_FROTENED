import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import NotificationDropdown from "./NotificationDropdown";
import "../styles/Navbar.css";

const navItems = [
  { label: "Home", target: "home" },
  { label: "Rewards", target: "rewards" },
  { label: "Activity", target: "activity" },
  { label: "Profile", target: "profile" },
];

function Navbar({
  theme,
  onThemeToggle,
  onSignOut,
  profileName,
  notifications,
  onMarkAllRead,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (target) => {
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMenuOpen(false);
  };

  return (
    <header className="site-header navbar">
      <a
        className="brand"
        href="#home"
        aria-label="VELOOP Rewards dashboard home"
        onClick={(event) => {
          event.preventDefault();
          scrollToSection("home");
        }}
      >
        <span className="brand-mark" aria-hidden="true">V</span>
        <span>VELOOP <strong>Rewards</strong></span>
      </a>

      <button
        className={`menu-button${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav
        id="primary-navigation"
        className={`primary-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Primary navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.target}
            className={`nav-link${item.target === "home" ? " is-active" : ""}`}
            href={`#${item.target}`}
            aria-current={item.target === "home" ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              scrollToSection(item.target);
            }}
          >
            {item.label}
          </a>
        ))}
        <button className="nav-link nav-button" type="button" onClick={onSignOut}>
          Sign out
        </button>
      </nav>

      <div className="navbar-actions">
        <NotificationDropdown
          notifications={notifications}
          onMarkAllRead={onMarkAllRead}
        />

        <div className="navbar-profile" aria-label={`Profile for ${profileName}`}>
          <span aria-hidden="true">{profileName.charAt(0).toUpperCase()}</span>
          <strong>{profileName}</strong>
        </div>

        <button
          className="theme-button"
          type="button"
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          aria-pressed={theme === "dark"}
          onClick={onThemeToggle}
        >
          {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
