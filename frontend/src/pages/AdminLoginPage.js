import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function AdminLoginPage() {
  const nav = useNavigate();
  const [username, setU] = useState("");
  const [password, setP] = useState("");

  async function login(e) {
    e.preventDefault();
    try {
      const res = await API.post("/admin/login", { username, password });
      localStorage.setItem("adminToken", res.data.token);
      nav("/admin/tours");
    } catch {
      alert("Sai admin");
    }
  }

  return (
    <div className="form-card">
      <h2>Admin Login</h2>
      <form onSubmit={login}>
        <label>User</label>
        <input value={username} onChange={(e) => setU(e.target.value)} />

        <label>Pass</label>
        <input
          value={password}
          type="password"
          onChange={(e) => setP(e.target.value)}
        />

        <button className="btn btn-primary">Login Admin</button>
      </form>
    </div>
  );
}