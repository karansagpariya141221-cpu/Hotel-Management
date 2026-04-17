const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// Create booking
router.post("/", protect, async (req, res) => {
  try {
    // If admin is creating booking, they can specify userId in body
    const userId = (req.user.isAdmin && req.body.userId) ? req.body.userId : req.user._id;
    
    // Check if room exists and is available
    const Room = require("../models/Room");
    const room = await Room.findById(req.body.roomId);
    
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    
    if (!room.available) {
      return res.status(400).json({ message: "Room is already booked" });
    }

    const booking = new Booking({
      ...req.body,
      userId,
    });
    await booking.save();

    // Mark room as booked automatically!
    room.available = false;
    await room.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get bookings
router.get("/", protect, async (req, res) => {
  try {
    // If admin, show all bookings, otherwise show user's bookings
    const filter = req.user.isAdmin ? {} : { userId: req.user._id };
    const bookings = await Booking.find(filter).populate("userId roomId");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Delete booking
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    
    // Mark room as available again!
    if (booking.roomId) {
      const Room = require("../models/Room");
      const room = await Room.findById(booking.roomId);
      if (room) {
        room.available = true;
        await room.save();
      }
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted and room is now available" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;