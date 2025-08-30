import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../AuthContext";

export default function AdminDashboard() {
  const { token, logout } = useAuth(); // token from AuthContext
  const [users, setUsers] = useState([]);
  const [roleChange, setRoleChange] = useState({});
  const [search, setSearch] = useState("");

  // Fetch users from backend
  const fetchUsers = async () => {
    if (!token) return;
    try {
      const res = await axios.get("/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
      // Initialize roleChange state
      const initialRoles = {};
      res.data.forEach(u => { initialRoles[u._id] = u.role });
      setRoleChange(initialRoles);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch users. Please check if you are logged in as admin.");
      // Optional: logout if unauthorized
      if (err.response && err.response.status === 401) logout();
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const updateRole = async (id) => {
    const newRole = roleChange[id];
    if (!newRole) return alert("Select a role");
    try {
      await axios.put(`/api/admin/users/${id}`, { role: newRole }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Role updated successfully");
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Role update failed");
    }
  };

  const handleRoleChange = (id, value) => {
    setRoleChange({ ...roleChange, [id]: value });
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h3>Admin Dashboard</h3>

      {/* Search input */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by name or email"
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <select
                  className="form-select"
                  value={roleChange[u._id] || ""}
                  onChange={(e) => handleRoleChange(u._id, e.target.value)}
                >
                  <option value="">Select Role</option>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td>
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => updateRole(u._id)}
                >
                  Update Role
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteUser(u._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {filteredUsers.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
