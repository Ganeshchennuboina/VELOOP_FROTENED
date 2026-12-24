import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import Button from "../components/Button";
import { demoUsers } from "../data/dashboardData";
import useLocalStorage from "../hooks/useLocalStorage";
import "../styles/App.css";

function Login({ onLogin }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [resetMessage, setResetMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [accountMode, setAccountMode] = useState("login");
  const [customName, setCustomName] = useState("");
  const [customEmail, setCustomEmail] = useState("");
  const [customPassword, setCustomPassword] = useState("");
  const [customUsers, setCustomUsers] = useLocalStorage("velop-custom-users", []);

  const availableUsers = [...demoUsers, ...customUsers];

  const handleSubmit = (event) => {
    event.preventDefault();
    const submittedEmail = email.trim().toLowerCase();
    const account = availableUsers.find(
      (user) =>
        user.email === submittedEmail && user.password === password,
    );

    if (account) {
      setLoginError("");
      onLogin(account);
      return;
    }

    setLoginError("Incorrect demo credentials. Use the exact credentials shown.");
  };

  const handleCreateAccount = (event) => {
    event.preventDefault();
    const name = customName.trim();
    const emailAddress = customEmail.trim().toLowerCase();

    if (customPassword.length < 6) {
      setLoginError("Your demo password must contain at least 6 characters.");
      return;
    }

    if (availableUsers.some((user) => user.email === emailAddress)) {
      setLoginError("This email already belongs to a demo account.");
      return;
    }

    const newAccount = {
      id: `custom-${Date.now()}`,
      email: emailAddress,
      password: customPassword,
      points: 2450,
      profile: {
        name: name || "Demo User",
        email: emailAddress,
        membership: "Silver · Level 3",
      },
    };

    const updatedUsers = [...customUsers, newAccount];
    setCustomUsers(updatedUsers);
    window.localStorage.setItem(
      "velop-custom-users",
      JSON.stringify(updatedUsers),
    );
    setLoginError("");
    onLogin(newAccount);
  };

  return (
    <main className="login-page app-shell">
      <section className="login-visual" aria-labelledby="login-visual-title">
        <a className="brand login-brand" href="#login-form" aria-label="VELOOP Rewards login">
          <span className="brand-mark" aria-hidden="true">V</span>
          <span>VELOOP <strong>Rewards</strong></span>
        </a>

        <div className="login-visual-copy">
          <p className="eyebrow">Rewards made simple</p>
          <h1 id="login-visual-title">Your progress, all in one place.</h1>
          <p>
            Explore a polished rewards dashboard with clear progress, useful activity
            and responsive frontend interactions.
          </p>
        </div>

        <div className="reward-illustration" aria-hidden="true">
          <div className="illustration-glow"></div>
          <svg viewBox="0 0 560 430">
            <defs>
              <linearGradient id="card-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#817af4" />
                <stop offset="1" stopColor="#4f49ce" />
              </linearGradient>
              <filter id="card-shadow" x="-30%" y="-30%" width="160%" height="180%">
                <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#34317d" floodOpacity=".25" />
              </filter>
            </defs>
            <circle cx="467" cy="99" r="68" fill="#fff" opacity=".08" />
            <circle cx="76" cy="330" r="46" fill="#fff" opacity=".07" />
            <g filter="url(#card-shadow)">
              <rect x="94" y="68" width="366" height="238" rx="28" fill="url(#card-gradient)" />
              <rect x="119" y="94" width="90" height="12" rx="6" fill="#fff" opacity=".56" />
              <circle cx="397" cy="106" r="25" fill="#fff" opacity=".16" />
              <path d="m397 91 5.3 10.8 11.9 1.7-8.6 8.4 2 11.9-10.6-5.6-10.6 5.6 2-11.9-8.6-8.4 11.9-1.7L397 91Z" fill="#fff" />
              <text x="119" y="154" fill="#fff" fontSize="15" fontWeight="600" opacity=".72">SAMPLE REWARD POINTS</text>
              <text x="119" y="207" fill="#fff" fontSize="54" fontWeight="800">2,450</text>
              <text x="243" y="207" fill="#fff" fontSize="18" fontWeight="700" opacity=".72">PTS</text>
              <rect x="119" y="249" width="286" height="10" rx="5" fill="#fff" opacity=".18" />
              <rect x="119" y="249" width="194" height="10" rx="5" fill="#f7c66b" />
            </g>
            <g filter="url(#card-shadow)">
              <rect x="194" y="258" width="248" height="120" rx="22" fill="#fff" />
              <circle cx="236" cy="302" r="22" fill="#eeeaff" />
              <path d="m236 289 4.2 8.5 9.4 1.4-6.8 6.6 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.4 4.2-8.5Z" fill="#685ee3" />
              <rect x="276" y="286" width="112" height="12" rx="6" fill="#d9dce8" />
              <rect x="276" y="310" width="84" height="9" rx="4.5" fill="#eceef4" />
              <rect x="276" y="344" width="132" height="8" rx="4" fill="#eceef4" />
            </g>
          </svg>
        </div>

        <p className="login-visual-note">Frontend concept · Fictional sample data</p>
      </section>

      <section className="login-form-panel" aria-labelledby="login-title">
        <div className="login-form-wrap">
          <div className="mobile-login-brand">
            <span className="brand-mark" aria-hidden="true">V</span>
            <span>VELOOP <strong>Rewards</strong></span>
          </div>
          <p className="eyebrow">Welcome back</p>
          <h2 id="login-title">Sign in to your rewards</h2>
          <p className="login-intro">
            Choose a demo account, create your own account, or enter exact credentials.
          </p>

          <div className="account-mode-tabs" aria-label="Choose login mode">
            <button
              type="button"
              className={accountMode === "login" ? "is-active" : ""}
              aria-pressed={accountMode === "login"}
              onClick={() => {
                setAccountMode("login");
                setLoginError("");
              }}
            >
              Existing account
            </button>
            <button
              type="button"
              className={accountMode === "create" ? "is-active" : ""}
              aria-pressed={accountMode === "create"}
              onClick={() => {
                setAccountMode("create");
                setLoginError("");
              }}
            >
              Create your own
            </button>
          </div>

          {accountMode === "login" ? (
            <>
              <div className="demo-account-list" aria-label="Available demo accounts">
                {availableUsers.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    className={selectedUser === user.id ? "is-selected" : ""}
                    aria-pressed={selectedUser === user.id}
                    onClick={() => {
                      setSelectedUser(user.id);
                      setEmail(user.email);
                      setPassword(user.password);
                      setLoginError("");
                    }}
                  >
                    <span className="demo-account-avatar" aria-hidden="true">
                      {user.profile.name.charAt(0)}
                    </span>
                    <span>
                      <strong>{user.profile.name}</strong>
                      <small>{user.email}</small>
                      <small>Password: {user.password}</small>
                    </span>
                  </button>
                ))}
              </div>

              <form id="login-form" className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <div className="input-wrap">
              <Mail size={20} aria-hidden="true" />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="alex@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="password-label-row">
              <label htmlFor="password">Password</label>
              <button
                type="button"
                className="text-button"
                onClick={() =>
                  setResetMessage("Demo only — password reset is not connected.")
                }
              >
                Forgot password?
              </button>
            </div>

            <div className="input-wrap">
              <Lock size={20} aria-hidden="true" />
              <input
                id="password"
                name="password"
                type={passwordVisible ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={passwordVisible ? "Hide password" : "Show password"}
                aria-pressed={passwordVisible}
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                {passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {resetMessage && <p className="reset-message" role="status">{resetMessage}</p>}
            {loginError && <p className="login-error" role="alert">{loginError}</p>}

            <label className="remember-row">
              <input type="checkbox" name="remember" />
              <span>Remember me on this device</span>
            </label>

            <Button type="submit" variant="login" className="login-submit">
              Sign in to dashboard
            </Button>
              </form>
            </>
          ) : (
            <form className="login-form custom-account-form" onSubmit={handleCreateAccount}>
              <label htmlFor="custom-name">Your name</label>
              <div className="input-wrap">
                <input
                  id="custom-name"
                  value={customName}
                  placeholder="Your display name"
                  onChange={(event) => setCustomName(event.target.value)}
                  required
                />
              </div>

              <label htmlFor="custom-email">Your email address</label>
              <div className="input-wrap">
                <Mail size={20} aria-hidden="true" />
                <input
                  id="custom-email"
                  type="email"
                  value={customEmail}
                  placeholder="you@example.com"
                  autoComplete="email"
                  onChange={(event) => setCustomEmail(event.target.value)}
                  required
                />
              </div>

              <label htmlFor="custom-password">Choose a password</label>
              <div className="input-wrap">
                <Lock size={20} aria-hidden="true" />
                <input
                  id="custom-password"
                  type={passwordVisible ? "text" : "password"}
                  value={customPassword}
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
                  onChange={(event) => setCustomPassword(event.target.value)}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                  aria-pressed={passwordVisible}
                  onClick={() => setPasswordVisible((visible) => !visible)}
                >
                  {passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {loginError && <p className="login-error" role="alert">{loginError}</p>}

              <Button type="submit" variant="login" className="login-submit">
                Create and sign in
              </Button>
            </form>
          )}

          <div className="demo-note">
            <span aria-hidden="true">i</span>
            <p>This is a frontend demo. No real account or backend is used.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
