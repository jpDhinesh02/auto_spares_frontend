import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../services/hooks/useauth";

function ProfilePage() {
  const navigate = useNavigate();
  const { user, updateUser, logout } = useAuth();
  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
  });
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    setProfileForm({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      city: user?.city || "",
      address: user?.address || "",
    });
  }, [user]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    updateUser(profileForm);
    setSavedMessage("Profile updated successfully.");

    window.setTimeout(() => {
      setSavedMessage("");
    }, 2500);
  };

  return (
    <div className="profile-page">

      <section className="profile-layout">
        <div className="profile-summary-card">
          <div className="profile-avatar">{(profileForm.name || "U").charAt(0).toUpperCase()}</div>
          <h3>{profileForm.name || "User"}</h3>
          <p>{profileForm.email}</p>
          <span className="profile-role-badge">{user?.role || "customer"}</span>

        </div>

        <form className="profile-form-card" onSubmit={handleSubmit}>
          <div className="profile-form-header">
            <div>
              <span className="eyebrow">Profile details</span>
              <h3>Edit details</h3>
            </div>
            {savedMessage ? <span className="profile-save-message">{savedMessage}</span> : null}
          </div>

          <div className="profile-form-grid">
            <label>
              <span>Full name</span>
              <input
                value={profileForm.name}
                onChange={(event) => setProfileForm((previous) => ({ ...previous, name: event.target.value }))}
                placeholder="Enter your name"
              />
            </label>

            <label>
              <span>Email</span>
              <input value={profileForm.email} disabled />
            </label>

            <label>
              <span>Phone</span>
              <input
                value={profileForm.phone}
                onChange={(event) => setProfileForm((previous) => ({ ...previous, phone: event.target.value }))}
                placeholder="Enter phone number"
              />
            </label>

            <label>
              <span>City</span>
              <input
                value={profileForm.city}
                onChange={(event) => setProfileForm((previous) => ({ ...previous, city: event.target.value }))}
                placeholder="Enter city"
              />
            </label>

            <label className="profile-address-field">
              <span>Address</span>
              <textarea
                value={profileForm.address}
                onChange={(event) => setProfileForm((previous) => ({ ...previous, address: event.target.value }))}
                placeholder="Enter address"
              />
            </label>
          </div>

          <div className="profile-form-actions">
            <button type="submit" className="primary-action">
              Save profile
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ProfilePage;
