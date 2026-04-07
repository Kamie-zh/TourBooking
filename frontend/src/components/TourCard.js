import React from "react";
import { Link } from "react-router-dom";

const TourCard = ({ tour }) => {
  return (
    <div className="card">
      <div className="tour-card">
        {tour.image && (
          <img src={tour.image} alt={tour.name} className="tour-card-image" />
        )}

        <div className="tour-card-body">
          <div className="card-header">
            <h3>{tour.name}</h3>
            <span className="badge">{tour.days} ngày</span>
          </div>

          <div className="tour-meta">
            <span>📍 {tour.location}</span>
            <span>📅 {new Date(tour.startDate).toLocaleDateString("vi-VN")}</span>
            <span>👥 Tối đa {tour.maxGuests} khách</span>
          </div>

          <p className="tour-price">
            {tour.price.toLocaleString()} VNĐ / người
          </p>

          <Link to={`/tours/${tour._id}`}>
            <button className="btn btn-primary btn-sm">
              Xem chi tiết & đặt tour
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
