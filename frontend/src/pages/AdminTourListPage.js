import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

const AdminTourListPage = () => {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await API.get("/tours");
    setTours(res.data);
  }

  async function remove(id) {
    if (!window.confirm("Xóa tour?")) return;
    await API.delete(`/tours/${id}`);
    load();
  }

  return (
    <div>
      <h2>Quản lý Tour</h2>

      <Link to="/admin/tours/new">
        <button className="btn btn-primary">+ Tour mới</button>
      </Link>

      <table className="table" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Tên</th>
            <th>Giá</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {tours.map((t) => (
            <tr key={t._id}>
              <td>{t.name}</td>
              <td>{t.price.toLocaleString()}đ</td>
              <td>
                <Link to={`/admin/tours/${t._id}`}>
                  <button className="btn btn-sm">Sửa</button>
                </Link>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => remove(t._id)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTourListPage;
