import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate, useParams } from "react-router-dom";

export default function AdminTourFormPage() {
  const nav = useNavigate();
  const { id } = useParams();
  const editing = Boolean(id);

  const [tour, setTour] = useState({
    name: "",
    image: "",
    price: "",
    location: "",
    days: "",
    startDate: "",
    maxGuests: "",
    description: "",
  });

  useEffect(() => {
    if (editing) load();
  }, []);

  async function load() {
    const res = await API.get(`/tours/${id}`);
    setTour(res.data);
  }

  async function submit(e) {
    e.preventDefault();

    if (editing) await API.put(`/tours/${id}`, tour);
    else await API.post(`/tours`, tour);

    nav("/admin/tours");
  }

  return (
    <div>
      <h2>{editing ? "Sửa tour" : "Tour mới"}</h2>

      <form className="form-card" onSubmit={submit}>
        {Object.keys(tour).map((key) => (
          <div className="form-group" key={key}>
            <label>{key}</label>
            <input
              value={tour[key] || ""}
              onChange={(e) => setTour({ ...tour, [key]: e.target.value })}
            />
          </div>
        ))}

        <button className="btn btn-primary">Lưu</button>
      </form>
    </div>
  );
}
