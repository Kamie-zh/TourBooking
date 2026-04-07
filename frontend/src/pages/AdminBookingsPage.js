import React, { useEffect, useState } from "react";
import API from "../api";

const AdminBookingsPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await API.get("/bookings");
    setData(res.data);
  }

  async function paid(id) {
    await API.put(`/bookings/paid/${id}`);
    load();
  }

  return (
    <div>
      <h2>Quản lý Booking</h2>

      {data.map((b) => (
        <div key={b._id} className="card">
          <h3>{b.tour.name}</h3>
          <p>{b.customerName}</p>
          <p>{b.customerEmail}</p>
          <p>{b.numPeople} người</p>
          <p>{b.totalPrice.toLocaleString()}đ</p>
          <p>{b.bookingStatus}</p>
          <p>{b.paymentStatus}</p>

          {b.paymentStatus !== "da" && (
            <button className="btn" onClick={() => paid(b._id)}>
              Đánh dấu đã thanh toán
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminBookingsPage;
