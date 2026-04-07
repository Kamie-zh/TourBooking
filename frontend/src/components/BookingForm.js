import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api";

const BookingForm = ({ tour }) => {
  const nav = useNavigate();
  const loc = useLocation();

  const [customerName, setCustomerName] = useState(
    localStorage.getItem("userName") || ""
  );
  const [customerEmail, setCustomerEmail] = useState(
    localStorage.getItem("userEmail") || ""
  );
  const [customerPhone, setCustomerPhone] = useState("");
  const [numPeople, setNumPeople] = useState(1);

  const total = tour.price * numPeople;

  async function submit(e) {
    e.preventDefault();

    const token = localStorage.getItem("userToken");
    if (!token) {
      const redirect = encodeURIComponent(loc.pathname);
      nav(`/login?redirect=${redirect}`);
      return;
    }

    await API.post("/bookings", {
      tourId: tour._id,
      customerName,
      customerEmail,
      customerPhone,
      numPeople,
    });

    alert("Đặt thành công!");
  }

  return (
    <div className="form-card">
      <h3>Đặt Tour</h3>

      <form onSubmit={submit}>
        <label>Họ tên</label>
        <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} />

        <label>Email</label>
        <input value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />

        <label>Điện thoại</label>
        <input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />

        <label>Số người</label>
        <input type="number" min="1" value={numPeople} onChange={(e) => setNumPeople(e.target.value)} />

        <p>Tổng {total.toLocaleString()}đ</p>

        <button className="btn btn-primary">Xác nhận</button>
      </form>
    </div>
  );
};

export default BookingForm;
