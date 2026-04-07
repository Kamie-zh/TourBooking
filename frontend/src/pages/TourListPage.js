import React, { useEffect, useState } from "react";
import API from "../api";
import TourCard from "../components/TourCard";

const TourListPage = () => {
  const [tours, setTours] = useState([]);
  const [filter, setFilter] = useState({
    location: "",
    min: "",
    max: "",
  });

  useEffect(() => {
    loadTours();
  }, []);

  async function loadTours() {
    const res = await API.get("/tours");
    setTours(res.data);
  }

  const filtered = tours.filter((t) => {
    const passLocation = filter.location
      ? t.location.toLowerCase().includes(filter.location.toLowerCase())
      : true;

    const passMin = filter.min ? t.price >= Number(filter.min) : true;
    const passMax = filter.max ? t.price <= Number(filter.max) : true;

    return passLocation && passMin && passMax;
  });

  return (
    <div>
      <h2 className="page-title">Danh sách Tour</h2>

      {/* SEARCH / FILTER */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3>Tìm kiếm tour</h3>

        <div className="row">
          <div className="col">
            <label>Địa điểm</label>
            <input
              value={filter.location}
              onChange={(e) =>
                setFilter({ ...filter, location: e.target.value })
              }
            />
          </div>

          <div className="col">
            <label>Giá tối thiểu</label>
            <input
              type="number"
              value={filter.min}
              onChange={(e) => setFilter({ ...filter, min: e.target.value })}
            />
          </div>

          <div className="col">
            <label>Giá tối đa</label>
            <input
              type="number"
              value={filter.max}
              onChange={(e) => setFilter({ ...filter, max: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* LIST */}
      <div className="grid">
        {filtered.map((tour) => (
          <TourCard key={tour._id} tour={tour} />
        ))}
      </div>
    </div>
  );
};

export default TourListPage;
