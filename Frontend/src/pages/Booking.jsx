import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { API_URL, getAuthHeaders } from "../config";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    roomId: location.state?.roomId || "",
    fromDate: "",
    toDate: "",
  });

  useEffect(() => {
    // Check if user is logged in
    if (!localStorage.getItem("token")) {
      alert("Please login first to book a room");
      navigate("/login");
      return;
    }
    fetchRooms();
  }, [navigate]);

  const fetchRooms = async () => {
    try {
      const res = await fetch(`${API_URL}/rooms`);
      if (res.ok) {
        const data = await res.json();
        setRooms(data);
      }
    } catch (error) {
      console.error("Failed to fetch rooms", error);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!form.roomId || !form.fromDate || !form.toDate) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const room = rooms.find(r => r._id === form.roomId);
      const totalAmount = room ? room.price : 0; // Extremely simplified, not calculating nights

      const response = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          roomId: form.roomId,
          fromDate: form.fromDate,
          toDate: form.toDate,
          totalAmount: totalAmount
        }),
      });
      const data = await response.json();
      
      if (response.ok) {
        alert("Booking successful!");
        navigate("/");
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (error) {
      alert("Error creating booking");
    }
  };

  return (
    <div className="page-container">
      <div className="form-container">
        <h2 className="form-title">Room Booking</h2>
        <p className="form-subtitle">Complete your details to confirm your stay</p>

        <form onSubmit={handleBooking}>
          <div className="form-group">
            <label>Select Room</label>
            <select 
              value={form.roomId} 
              onChange={(e) => setForm({ ...form, roomId: e.target.value })}
              required
            >
              <option value="">-- Select a Room --</option>
              {rooms.filter(r => r.available).map((room) => (
                <option key={room._id} value={room._id}>
                  {room.name} - ₹{room.price} ({room.type})
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Check-In Date</label>
            <input 
              type="date" 
              value={form.fromDate}
              onChange={(e) => setForm({ ...form, fromDate: e.target.value })}
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Check-Out Date</label>
            <input 
              type="date" 
              value={form.toDate}
              onChange={(e) => setForm({ ...form, toDate: e.target.value })}
              required 
            />
          </div>

          <button type="submit" className="primary-btn full-btn">Confirm Booking</button>
        </form>
      </div>
    </div>
  );
}

export default Booking;