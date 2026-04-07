import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import TourListPage from "./pages/TourListPage";
import TourDetailPage from "./pages/TourDetailPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminTourListPage from "./pages/AdminTourListPage";
import AdminTourFormPage from "./pages/AdminTourFormPage";
import AdminBookingsPage from "./pages/AdminBookingsPage";
import UserLoginPage from "./pages/UserLoginPage";
import UserRegisterPage from "./pages/UserRegisterPage";
import MyBookingPage from "./pages/MyBookingPage";

function App() {
  return (
    <div className="app-bg">
      {/* pastel blobs */}
      <div className="blob-1"></div>
      <div className="blob-2"></div>

      <div className="app-shell">

        {/* NAVBAR pastel */}
        <div className="navbar">
          <div className="navbar-left">
            <Link to="/" className="navbar-logo">
              <span>🚌</span> <strong>Travel</strong>
            </Link>
            <Link to="/">Tour</Link>
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký</Link>
          </div>

          <div className="navbar-right">
            <Link to="/my-bookings">Đơn của tôi</Link>
            <Link to="/admin/login">Admin</Link>
          </div>
        </div>

        {/* CARD lớn chính */}
        <div className="app-main-card">
          <Routes>
            <Route path="/" element={<TourListPage />} />
            <Route path="/tours/:id" element={<TourDetailPage />} />

            {/* user */}
            <Route path="/login" element={<UserLoginPage />} />
            <Route path="/register" element={<UserRegisterPage />} />
            <Route path="/my-bookings" element={<MyBookingPage />} />

            {/* admin */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/tours" element={<AdminTourListPage />} />
            <Route path="/admin/tours/new" element={<AdminTourFormPage />} />
            <Route path="/admin/tours/:id" element={<AdminTourFormPage />} />
            <Route path="/admin/bookings" element={<AdminBookingsPage />} />
          </Routes>
        </div>

      </div>
    </div>
  );
}

export default App;
