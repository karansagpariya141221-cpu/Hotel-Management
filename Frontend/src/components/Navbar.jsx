import React from "react";
import { Link, useNavigate } from "react-router-dom";
function Navbar() {
  const navigate = useNavigate();

  // Read user from localStorage
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;
  const handleLogout = () => {
    // Delete authentication tokens
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Force browser reload so the navbar actively updates
    window.location.href = "/login";
  };
  return (
    <nav className="navbar">
      <h2>Royal Beach Resort</h2>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/rooms">Rooms</Link>
        </li>
        <li>
          <Link to="/booking">Booking</Link>
        </li>
        {user ? (
          <>
            {user.isAdmin && (
              <li>
                <Link to="/admin/dashboard" style={{ color: "#ffd700", fontWeight: "bold" }}>
                  ⚙️ Admin Panel
                </Link>
              </li>
            )}
            <li style={{ color: "white", fontWeight: "bold" }}>
              Hi, {user.name}
            </li>
            <li>
              <button 
                onClick={handleLogout} 
                style={{
                  background: "transparent", 
                  border: "none", 
                  color: "white", 
                  cursor: "pointer", 
                  fontWeight: "bold",
                  padding: "0"
                }}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          /* If no user, show login and signup buttons */
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/signup">Signup</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
export default Navbar;