import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config";

function Rooms() {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetchRooms();
  }, []);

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

  const handleBookNow = (roomId) => {
    navigate("/booking", { state: { roomId } });
  };

  return (
    <div className="page-container">
      <h2 className="page-title">Available Rooms</h2>

      <div className="rooms-grid">
        {rooms.map((room) => (
          <div key={room._id} className="room-card">
            
            <div className="room-image-wrapper">
              {room.available && <span className="room-badge" style={{ backgroundColor: "green" }}>Available</span>}
              {!room.available && <span className="room-badge" style={{ backgroundColor: "red" }}>Booked</span>}
              <img
                src={room.image || "/single1.avif"}
                alt={room.name}
              />
            </div>

            <div className="room-info">
              <h3>Room: {room.name}</h3>
              <p className="room-desc">Type: {room.type}</p>
              
              <div className="room-footer">
                <p className="room-price">
                  ₹{room.price} <span>/ night</span>
                </p>
                <button 
                  className="primary-btn" 
                  onClick={() => handleBookNow(room._id)}
                  disabled={!room.available}
                >
                  {room.available ? "Book Now" : "Unavailable"}
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Rooms;