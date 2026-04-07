import React, { useEffect, useState } from "react";
import API from "../api";

const MyBookingPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await API.get("/bookings/my");
    setData(res.data);
  }

  async function cancel(id) {
    if (!window.confirm("Hủy tour này?")) return;
    await API.put(`/bookings/cancel/${id}`);
    load();
  }

  return (
    <div>
      <h2 className="page-title">Đơn đặt của tôi</h2>

      {data.map((bk) => (
        <div key={bk._id} className="card">
          <h3>{bk.tour.name}</h3>
          <p>Ngày: {new Date(bk.tour.startDate).toLocaleDateString("vi-VN")}</p>
          <p>Số người: {bk.numPeople}</p>
          <p>Tổng {bk.totalPrice.toLocaleString()} VNĐ</p>
          <p>Trạng thái: {bk.bookingStatus}</p>

          {bk.bookingStatus === "booked" && (
            <button className="btn btn-danger" onClick={() => cancel(bk._id)}>
              Hủy tour
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default MyBookingPage;
