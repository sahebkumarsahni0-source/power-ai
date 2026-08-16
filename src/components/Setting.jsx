import React, { useState } from "react";
import "./Setting.css";

function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [privateProfile, setPrivateProfile] = useState(false);

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your Power AI account and preferences.</p>
      </div>

      {/* Security */}
      <div className="settings-card">
        <h2>🔐 Security</h2>

        <div className="settings-row">
          <div>
            <h3>Password</h3>
            <p>Change your account password.</p>
          </div>

          <button className="settings-btn">Change Password</button>
        </div>

        <div className="settings-row">
          <div>
            <h3>Two-Factor Authentication</h3>
            <p>Add an extra layer of security.</p>
          </div>

          <button className="settings-btn">Enable</button>
        </div>
      </div>

      {/* Notifications */}
      <div className="settings-card">
        <h2>🔔 Notifications</h2>

        <div className="settings-row">
          <div>
            <h3>Email Notifications</h3>
            <p>Receive important updates by email.</p>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={() => setEmailNotifications(!emailNotifications)}
            />
            <span></span>
          </label>
        </div>

        <div className="settings-row">
          <div>
            <h3>Push Notifications</h3>
            <p>Receive notifications from Power AI.</p>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={pushNotifications}
              onChange={() => setPushNotifications(!pushNotifications)}
            />
            <span></span>
          </label>
        </div>
      </div>

      {/* Appearance */}
      <div className="settings-card">
        <h2>🎨 Appearance</h2>

        <div className="settings-row">
          <div>
            <h3>Dark Mode</h3>
            <p>Use the dark interface for Power AI.</p>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span></span>
          </label>
        </div>

        <div className="settings-row">
          <div>
            <h3>Language</h3>
            <p>Choose your preferred language.</p>
          </div>

          <select className="language-select">
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>
      </div>

      {/* Privacy */}
      <div className="settings-card">
        <h2>🔒 Privacy</h2>

        <div className="settings-row">
          <div>
            <h3>Private Profile</h3>
            <p>Only approved users can view your profile.</p>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={privateProfile}
              onChange={() => setPrivateProfile(!privateProfile)}
            />
            <span></span>
          </label>
        </div>

        <div className="settings-row">
          <div>
            <h3>Show Email</h3>
            <p>Allow your email to appear on your profile.</p>
          </div>

          <button className="settings-btn">Manage</button>
        </div>
      </div>

      {/* Account */}
      <div className="settings-card danger-card">
        <h2>⚠️ Account</h2>

        <div className="settings-row">
          <div>
            <h3>Log Out</h3>
            <p>Sign out from your Power AI account.</p>
          </div>

          <button className="logout-btn">Logout</button>
        </div>

        <div className="settings-row">
          <div>
            <h3>Delete Account</h3>
            <p>This action cannot be easily undone.</p>
          </div>

          <button className="delete-btn">Delete Account</button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
