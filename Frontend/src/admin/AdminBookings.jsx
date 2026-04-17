import React, { useState, useEffect } from "react";
import { API_URL } from "../config";
import "./admin.css";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
  });

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/bookings`, { headers: getHeaders() });
      if (res.ok) {
        setBookings(await res.json());
      }
    } catch (error) {
      console.error("Failed to fetch bookings");
    }
  };

  // Delete Booking
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      const res = await fetch(`${API_URL}/bookings/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      if (res.ok) {
        fetchBookings();
      } else {
        alert("Failed to delete booking");
      }
    } catch (error) {
      alert("Error deleting booking");
    }
  };

  return (
    <div>
      <h2>Manage Bookings</h2>

      {/* Booking Table */}
      <table className="table">
        <thead>
          <tr>
            <th>User</th>
            <th>Room</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Total Amount</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>{booking.userId?.name || "Unknown"}</td>
              <td>{booking.roomId?.name || "Unknown"}</td>
              <td>{booking.fromDate}</td>
              <td>{booking.toDate}</td>
              <td>₹{booking.totalAmount}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(booking._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBookings;