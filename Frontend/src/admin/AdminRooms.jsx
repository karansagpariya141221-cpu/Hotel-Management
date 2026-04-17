import React, { useState, useEffect } from "react";
import { API_URL } from "../config";
import "./admin.css";

const AdminRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [newRoom, setNewRoom] = useState({
    number: "",
    type: "",
    price: "",
    status: "Available",
  });

  useEffect(() => {
    fetchRooms();
  }, []);

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
  });

  const fetchRooms = async () => {
    try {
      const res = await fetch(`${API_URL}/rooms`);
      if (res.ok) {
        setRooms(await res.json());
      }
    } catch (error) {
      console.error("Failed to fetch rooms");
    }
  };

  // Add Room
  const handleAddRoom = async () => {
    if (!newRoom.number || !newRoom.type || !newRoom.price) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/rooms`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          name: newRoom.number, // schema uses name
          type: newRoom.type,
          price: Number(newRoom.price),
          available: newRoom.status === "Available",
        }),
      });

      if (res.ok) {
        fetchRooms();
        setNewRoom({ number: "", type: "", price: "", status: "Available" });
      } else {
        const body = await res.json();
        alert(body.message || "Error adding room");
      }
    } catch (error) {
      alert("Error adding room");
    }
  };

  // Delete Room
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this room?")) return;
    try {
      const res = await fetch(`${API_URL}/rooms/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      if (res.ok) {
        fetchRooms();
      }
    } catch (error) {
      alert("Error deleting room");
    }
  };

  return (
    <div>
      <h2>Manage Rooms</h2>

      {/* Add Room Form */}
      <div className="form-box">
        <input
          type="text"
          placeholder="Room Name/Number"
          value={newRoom.number}
          onChange={(e) =>
            setNewRoom({ ...newRoom, number: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Room Type"
          value={newRoom.type}
          onChange={(e) =>
            setNewRoom({ ...newRoom, type: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={newRoom.price}
          onChange={(e) =>
            setNewRoom({ ...newRoom, price: e.target.value })
          }
        />

        <select
          value={newRoom.status}
          onChange={(e) =>
            setNewRoom({ ...newRoom, status: e.target.value })
          }
        >
          <option>Available</option>
          <option>Booked</option>
        </select>

        <button className="add-btn" onClick={handleAddRoom}>
          Add Room
        </button>
      </div>

      {/* Room Table */}
      <table className="table">
        <thead>
          <tr>
            <th>Room No</th>
            <th>Type</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {rooms.map((room) => (
            <tr key={room._id}>
              <td>{room.name}</td>
              <td>{room.type}</td>
              <td>₹ {room.price}</td>
              <td>{room.available ? "Available" : "Booked"}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(room._id)}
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

export default AdminRooms;