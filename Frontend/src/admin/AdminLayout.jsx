import React, { useState } from "react";
import { Link, Outlet, Navigate, useNavigate } from "react-router-dom";
import "./admin.css";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  // If there's no admin token, redirect instantly to the admin login page
  const token = localStorage.getItem("adminToken");
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin/login");
  };

  return (
    <div className="admin-container">
      <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <h2 className="logo">Hotel Admin</h2>

        <nav>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/rooms">Rooms</Link>
          <Link to="/admin/users">Users</Link>
          <Link to="/admin/bookings">Bookings</Link>
          <button 
            onClick={handleLogout} 
            style={{
              background: "transparent",
              color: "white",
              border: "none",
              padding: "10px",
              textAlign: "left",
              cursor: "pointer",
              fontSize: "16px",
              marginTop: "20px"
            }}
          >
            Logout
          </button>
        </nav>
      </div>

      <div className="main">
        <div className="topbar">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
          </button>
          <h3>Admin Panel</h3>
        </div>

        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;