import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleCheckAvailability = () => {
    // Navigate to the rooms page when the button is clicked
    navigate("/rooms");
  };

  return (
    <div className="hero">
      
      <div className="hero-content">
        <h1>Experience True Luxury</h1>
        <p>Discover an oasis of comfort and elegance at Royal Beach Resort. Your perfect getaway begins here.</p>
      </div>

      <div className="booking-box">
        <div className="booking-group">
          <label>Check-In</label>
          <input type="date" name="checkin" />
        </div>

        <div className="booking-group">
          <label>Check-Out</label>
          <input type="date" name="checkout" />
        </div>

        <div className="booking-group">
          <button className="primary-btn" onClick={handleCheckAvailability}>
            Check Availability
          </button>
        </div>
      </div>

    </div>
  );
}

export default Home;