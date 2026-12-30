import React from 'react';
import { AVATARS, avatarFor, makeProfile, storeProfile } from './profile.mjs';
import { syncProfile, leaderboardConfigured } from './leaderboardClient.mjs';

export function Avatar({ id, size = 'normal' }) {
  const avatar = avatarFor(id);
  return (
    <span
      className={'player-avatar ' + size}
      style={{ '--avatar-color': avatar.color }}
      aria-hidden="true"
    >
      {avatar.symbol}
    </span>
  );
}

export function ProfileButton({ profile, onClick }) {
  return (
    <button className="profile-button" onClick={onClick} aria-label="Edit profile">
      <Avatar id={profile?.avatar} />
      <span className="profile-identity">
        <small>{profile?.pendingSync ? 'PROFILE · SYNC PENDING' : 'PLAYER PROFILE'}</small>
        <strong>{profile?.nickname ?? 'Choose your name'}</strong>
      </span>
      <span className="profile-edit" aria-hidden="true">
        ✎
      </span>
    </button>
  );
}

export function ProfileEditor({ profile, onSave, back }) {
  const [name, setName] = React.useState(profile?.nickname ?? '');
  const [avatar, setAvatar] = React.useState(avatarFor(profile?.avatar).id);
  const [message, setMessage] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setMessage('');
    try {
      const updated = makeProfile(name, avatar, profile);
      // Keep the device identity usable offline and during backend upgrades.
      const saved = { ...updated, pendingSync: leaderboardConfigured };
      storeProfile(saved);
      if (leaderboardConfigured) {
        try {
          await syncProfile(saved);
          saved.pendingSync = false;
          storeProfile(saved);
        } catch {
          // The existing leaderboard can still accept normal score submissions.
          // Retry the profile sync when the game next opens.
        }
      }
      onSave(saved);
    } catch (error) {
      setMessage(error.message || 'Could not save your profile. Try again.');
      setSaving(false);
    }
  }

  return (
    <form className="menu-help profile-panel" aria-label="Player profile" onSubmit={submit}>
      <div className="panel-heading">
        <h2>Player profile</h2>
        <button type="button" className="menu-back compact" onClick={back} disabled={saving}>
          Back
        </button>
      </div>
      <div className="profile-preview">
        <Avatar id={avatar} size="large" />
      </div>
      <label htmlFor="profile-name">Display name</label>
      <input
        id="profile-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={20}
        autoComplete="off"
        placeholder="Your name"
        disabled={saving}
      />
      <label>Choose your avatar</label>
      <div className="avatar-grid" role="group" aria-label="Choose your avatar">
        {AVATARS.map((option) => (
          <button
            className="avatar-option"
            key={option.id}
            type="button"
            aria-pressed={avatar === option.id}
            aria-label={option.label}
            disabled={saving}
            onClick={() => setAvatar(option.id)}
          >
            <Avatar id={option.id} />
            <span>{option.label}</span>
          </button>
        ))}
      </div>
      <p>
        {leaderboardConfigured
          ? 'Your name and avatar appear on the leaderboard after sync.'
          : 'Profile saved on this device in preview mode.'}
      </p>
      {message && <p role="alert">{message}</p>}
      <button type="submit" className="primary" disabled={saving || name.trim().length < 2}>
        {saving ? 'Saving…' : 'Save profile'}
      </button>
    </form>
  );
}
