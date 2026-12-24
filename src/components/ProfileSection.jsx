import { useState } from "react";
import Button from "./Button";
import "../styles/Profile.css";

function ProfileSection({ profile, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);

  const startEditing = () => {
    setDraft(profile);
    setEditing(true);
  };

  const saveProfile = (event) => {
    event.preventDefault();
    onSave({
      name: draft.name.trim() || "Alex Demo",
      email: draft.email.trim() || "alex@example.com",
      membership: draft.membership || "Silver · Level 3",
    });
    setEditing(false);
  };

  return (
    <section id="profile" className="dashboard-section profile-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Profile</p>
          <h2>Your demo account</h2>
        </div>
        <span className="demo-badge demo-badge--small">Sample profile</span>
      </div>

      <div className="profile-layout">
        <div className="profile-summary">
          <span className="profile-summary-avatar" aria-hidden="true">
            {profile.name.charAt(0).toUpperCase()}
          </span>
          <div>
            <strong>{profile.name}</strong>
            <p>{profile.email}</p>
          </div>
          <span className="profile-level">{profile.membership}</span>
        </div>

        <div className="profile-details">
          {editing ? (
            <form className="profile-form" onSubmit={saveProfile}>
              <label htmlFor="profile-name">Display name</label>
              <input
                id="profile-name"
                value={draft.name}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, name: event.target.value }))
                }
                required
              />
              <label htmlFor="profile-email">Email address</label>
              <input
                id="profile-email"
                type="email"
                value={draft.email}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, email: event.target.value }))
                }
                required
              />
              <label htmlFor="profile-membership">Membership level</label>
              <select
                id="profile-membership"
                value={draft.membership}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    membership: event.target.value,
                  }))
                }
              >
                <option>Silver · Level 3</option>
                <option>Gold · Level 4</option>
                <option>Platinum · Level 5</option>
              </select>
              <div className="profile-form-actions">
                <Button type="submit" variant="primary">Save profile</Button>
                <Button variant="secondary" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <>
              <dl className="profile-data">
                <div>
                  <dt>Display name</dt>
                  <dd>{profile.name}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{profile.email}</dd>
                </div>
                <div>
                  <dt>Membership</dt>
                  <dd>{profile.membership}</dd>
                </div>
              </dl>
              <Button variant="secondary" onClick={startEditing}>
                Edit profile
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProfileSection;
