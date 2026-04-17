import React from "react";
import "../App.css";

function About() {
  return (
    <div className="page-container">

      <h1 className="page-title">About Royal Beach Resort</h1>

      <div className="about-content">
        <p className="about-text">
          Welcome to Royal Beach Resort, a place where luxury meets comfort.
          Our hotel is designed to provide the best experience for guests
          who are looking for relaxation, entertainment and premium hospitality.
          Located near the beautiful beach, our resort offers peaceful
          surroundings, modern facilities and professional service.
          Whether you are visiting for vacation, family trips or business
          meetings, Royal Beach Resort ensures a memorable stay.
        </p>

        <h2 className="facility-title">Our Facilities</h2>

        <div className="facility-grid">
          <div className="facility-card">
            <h3>Luxury Rooms</h3>
            <p>Spacious rooms with AC, TV and beautiful interior design.</p>
          </div>

          <div className="facility-card">
            <h3>Swimming Pool</h3>
            <p>Enjoy a refreshing swim in our large and clean swimming pool.</p>
          </div>

          <div className="facility-card">
            <h3>Restaurant</h3>
            <p>Multi-cuisine restaurant with delicious food and beverages.</p>
          </div>

          <div className="facility-card">
            <h3>Free WiFi</h3>
            <p>High speed internet available throughout the resort.</p>
          </div>

          <div className="facility-card">
            <h3>24/7 Room Service</h3>
            <p>Our staff is available anytime to serve our guests.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default About;