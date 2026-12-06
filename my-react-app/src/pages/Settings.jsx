import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const [emailUpdates, setEmailUpdates] = useState(true);

  const [profile, setProfile] = useState({
    full_name: "",
    bio: "",
    phone_number: "",
    location: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access");

    if (!token) {
      setError("Please log in to manage your profile.");
      setLoading(false);
      return;
    }

    fetch("http://localhost:8000/api/me/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to load your profile.");
        }

        setProfile({
          full_name: data.full_name || "",
          bio: data.bio || "",
          phone_number: data.phone_number || "",
          location: data.location || "",
        });
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const token = localStorage.getItem("access");

    if (!token) {
      setError("Please log in to update your profile.");
      return;
    }

    if (profile.full_name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        "http://localhost:8000/api/profile/update/",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...profile,
            full_name: profile.full_name.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.full_name?.[0] ||
          data.detail ||
          "Unable to update your profile."
        );
      }

      setSuccess("Your profile has been updated successfully.");

      //Return to the profile page with the updated information.
      navigate("/profile");
      
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <section className="settings-page">
        <p>Loading your profile...</p>
      </section>
    );
  }

  return (
    <section className="settings-page">
      <header className="settings-header">
        <p className="eyebrow">Manage your account</p>
        <h1>Settings</h1>
        <p>Update your profile information and preferences.</p>
      </header>

      <div className="settings-content">
        <form
          className="settings-card"
          onSubmit={handleSubmit}
        >
          <h2>Edit profile</h2>

          <label htmlFor="settings-full-name">
            Full name
          </label>
          <input
            id="settings-full-name"
            name="full_name"
            type="text"
            value={profile.full_name}
            onChange={handleChange}
            required
          />

          <label htmlFor="settings-bio">Bio</label>
          <textarea
            id="settings-bio"
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            placeholder="Tell us a little about yourself"
            rows={4}
          />

          <label htmlFor="settings-phone">
            Phone number
          </label>
          <input
            id="settings-phone"
            name="phone_number"
            type="tel"
            value={profile.phone_number}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />

          <label htmlFor="settings-location">
            Location
          </label>
          <input
            id="settings-location"
            name="location"
            type="text"
            value={profile.location}
            onChange={handleChange}
            placeholder="Enter your location"
          />

          {error && (
            <p className="settings-error" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="settings-success" role="status">
              {success}
            </p>
          )}

          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save profile"}
          </button>
        </form>

        <div className="settings-card">
          <h2>Preferences</h2>

          <label className="settings-toggle">
            <span>
              <strong>Email updates</strong>
              <small>
                Receive updates about opportunities and resources.
              </small>
            </span>

            <input
              type="checkbox"
              checked={emailUpdates}
              onChange={(event) =>
                setEmailUpdates(event.target.checked)
              }
            />
          </label>
        </div>

        <div className="settings-card">
          <h2>Account</h2>
          <p>Manage your HerPath account.</p>
          <Link to="/profile">Go to profile</Link>
        </div>
      </div>
    </section>
  );
}

export default Settings;