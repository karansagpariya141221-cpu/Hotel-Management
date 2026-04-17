import React, { useState, useEffect } from "react";
import { API_URL, getAuthHeaders } from "../config";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRooms: 0,
    totalUsers: 0,
    totalBookings: 0,
    revenue: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      const [roomsRes, usersRes, bookingsRes] = await Promise.all([
        fetch(`${API_URL}/rooms`, { headers }),
        fetch(`${API_URL}/users`, { headers }),
        fetch(`${API_URL}/bookings`, { headers }),
      ]);

      const rooms = roomsRes.ok ? await roomsRes.json() : [];
      const users = usersRes.ok ? await usersRes.json() : [];
      const bookings = bookingsRes.ok ? await bookingsRes.json() : [];

      const revenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

      setStats({
        totalRooms: rooms.length,
        totalUsers: users.length,
        totalBookings: bookings.length,
        revenue: revenue,
      });
    } catch (error) {
      console.error("Failed to fetch dashboard stats", error);
    }
  };

  return (
    <div className="dashboard">
      <div className="card">
        <h3>Total Rooms</h3>
        <p>{stats.totalRooms}</p>
      </div>

      <div className="card">
        <h3>Total Users</h3>
        <p>{stats.totalUsers}</p>
      </div>

      <div className="card">
        <h3>Total Bookings</h3>
        <p>{stats.totalBookings}</p>
      </div>

      <div className="card">
        <h3>Revenue</h3>
        <p>₹ {stats.revenue.toLocaleString("en-IN")}</p>
      </div>
    </div>
  );
};

export default AdminDashboard;