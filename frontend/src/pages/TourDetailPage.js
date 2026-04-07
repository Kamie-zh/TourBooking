import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import BookingForm from "../components/BookingForm";

const TourDetailPage = () => {
  const { id } = useParams();
  const [tour, setTour] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await API.get(`/tours/${id}`);
    setTour(res.data);
  }

  if (!tour) return <div>Đang tải...</div>;

  return (
    <div>
      <h2 className="page-title">{tour.name}</h2>

      <div className="tour-detail-layout">
        <div>
          <img src={tour.image} alt={tour.name} className="tour-detail-image" />

          <div className="card" style={{ marginTop: 16 }}>
            <p>📍 {tour.location}</p>
            <p>🕒 {tour.days} ngày</p>
            <p>📅 {new Date(tour.startDate).toLocaleDateString("vi-VN")}</p>
            <p>👥 Tối đa {tour.maxGuests} KH</p>
            <p>{tour.price.toLocaleString()} VNĐ / người</p>
            <p>{tour.description}</p>
          </div>
        </div>

        <BookingForm tour={tour} />
      </div>
    </div>
  );
};

export default TourDetailPage;
