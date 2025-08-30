import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../AuthContext";
import "./UserDashboard.css"; // animation & custom styles

export default function UserDashboard() {
  const { token, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
        setForm({ name: res.data.name, email: res.data.email });
      } catch (err) {
        console.error("Failed to fetch profile", err);
        alert("Profile fetch failed. Please login again.");
        logout();
      }
    };
    if (token) fetchProfile();
  }, [token, logout]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const formData = { name: form.name, email: form.email };

      await axios.put("/api/user/profile", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Profile updated successfully");
      setEditMode(false);

      // Refresh profile
      const res = await axios.get("/api/user/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(res.data);
      setForm({ name: res.data.name, email: res.data.email });
    } catch (err) {
      console.error(err);
      alert("Profile update failed");
    }
  };

  if (!profile)
    return <div className="text-center mt-5">Loading profile...</div>;

  return (
    <div className="container mt-5">
      <div className="card shadow-sm mx-auto fade-in-card" style={{ maxWidth: "500px" }}>
        <div className="card-body text-center">

          {/* Name & Email */}
          {editMode ? (
            <div className="mb-3">
              <input
                type="text"
                name="name"
                className="form-control mb-2"
                value={form.name}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                className="form-control mb-2"
                value={form.email}
                onChange={handleChange}
              />
              <button
                className="btn btn-success btn-sm me-2"
                onClick={handleUpdate}
              >
                Save
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <h3 className="card-title mb-2">{profile.name}</h3>
              <p className="card-text mb-1"><strong>Email:</strong> {profile.email}</p>
              <p className="card-text">
                <strong>Role:</strong>{" "}
                <span className={`badge ms-2 ${profile.role === "admin" ? "bg-danger" : "bg-primary"}`}>
                  {profile.role.toUpperCase()}
                </span>
              </p>
              <button
                className="btn btn-outline-primary btn-sm mt-2 me-2"
                onClick={() => setEditMode(true)}
              >
                Edit Profile
              </button>
              <button
                className="btn btn-outline-secondary btn-sm mt-2"
                onClick={logout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
