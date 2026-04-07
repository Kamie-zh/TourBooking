import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api";

const UserLoginPage = () => {
  const nav = useNavigate();
  const loc = useLocation();
  const redirect = new URLSearchParams(loc.search).get("redirect") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submit(e) {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("userToken", res.data.token);
      localStorage.setItem("userName", res.data.user.name);
      localStorage.setItem("userEmail", res.data.user.email);
      nav(redirect);
    } catch {
      alert("Sai tài khoản");
    }
  }

  return (
    <div className="form-card">
      <h2>Đăng nhập</h2>
      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Mật khẩu</label>
        <input
          value={password}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary">Đăng nhập</button>
      </form>
    </div>
  );
};

export default UserLoginPage;
