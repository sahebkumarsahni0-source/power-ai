import React from "react";
import "./Profile.css";

function Profile() {
  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="profile-card">
        <div className="profile-avatar">
          <img src="/public/png.jpg" alt="Power AI Avatar" />
        </div>

        <div className="profile-info">
          <h1>Power AI</h1>
          <p className="username">@powerai</p>
          <p className="bio">Your intelligent AI assistant ⚡</p>

          <button className="edit-profile-btn">Edit Profile</button>
        </div>
      </div>

      {/* Account Information */}
      <div className="profile-section">
        <h2>Profile Information</h2>

        <div className="profile-field">
          <span>Full Name</span>
          <strong>Power AI</strong>
        </div>

        <div className="profile-field">
          <span>Username</span>
          <strong>@powerai</strong>
        </div>

        <div className="profile-field">
          <span>Email</span>
          <strong>powerai@example.com</strong>
        </div>

        <div className="profile-field">
          <span>Phone</span>
          <strong>+91 XXXXX XXXXX</strong>
        </div>

        <div className="profile-field">
          <span>Bio</span>
          <strong>Your intelligent AI assistant ⚡</strong>
        </div>
      </div>
    </div>
  );
}

export default Profile;
