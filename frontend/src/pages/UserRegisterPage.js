import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const UserRegisterPage = () => {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  async function submit(e) {
    e.preventDefault();
    const res = await API.post("/auth/register", form);

    localStorage.setItem("userToken", res.data.token);
    localStorage.setItem("userName", res.data.user.name);
    localStorage.setItem("userEmail", res.data.user.email);

    nav("/");
  }

  return (
    <div className="form-card">
      <h2>Đăng ký</h2>
      <form onSubmit={submit}>
        <label>Họ tên</label>
        <input onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <label>Email</label>
        <input
          type="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label>Mật khẩu (&gt;= 6 ký tự)</label>
        <input
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="btn btn-primary">Đăng ký</button>
      </form>
    </div>
  );
};

export default UserRegisterPage;
