import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Rooms from "./pages/Rooms";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

/* ✅ Admin Imports */
import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AdminRooms from "./admin/AdminRooms";
import AdminUsers from "./admin/AdminUsers";
import AdminBookings from "./admin/AdminBookings";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* ===== CLIENT SIDE (Navbar Visible) ===== */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/rooms" element={<Rooms />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>
            </>
          }
        />

        {/* ===== ADMIN LOGIN (No Navbar) ===== */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ===== ADMIN PANEL (No Navbar) ===== */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="rooms" element={<AdminRooms />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="bookings" element={<AdminBookings />} />
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;