const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");
const Room = require("./models/Room");
const Booking = require("./models/Booking");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hotel-management";

mongoose.connect(MONGO_URI);

const seedData = async () => {
  try {
    // Clear old data
    await User.deleteMany();
    await Room.deleteMany();
    await Booking.deleteMany();

const bcrypt = require("bcryptjs");

    // Insert Users
    const adminEmail = process.env.ADMIN_EMAIL || "admin@gmail.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "123";
    const adminHash = await bcrypt.hash(adminPassword, 10);
    
    const plainRoomsPass = await bcrypt.hash("123", 10);
    const users = await User.insertMany([
      { name: "Admin", email: adminEmail, password: adminHash, isAdmin: true },
      { name: "Karan", email: "karan@gmail.com", password: plainRoomsPass },
      { name: "Rahul", email: "rahul@gmail.com", password: plainRoomsPass },
      { name: "Priya", email: "priya@gmail.com", password: plainRoomsPass }
    ]);

    // Insert Rooms
    const rooms = await Room.insertMany([
      {
        name: "Deluxe Room",
        type: "AC",
        price: 2000,
        image: "/deluxe.avif",
        available: true
      },
      {
        name: "Luxury Suite",
        type: "AC",
        price: 4000,
        image: "/double.jpg",
        available: true
      },
      {
        name: "Standard Room",
        type: "Non-AC",
        price: 1000,
        image: "/single1.avif",
        available: true
      }
    ]);

    // Insert Bookings (using real IDs)
    await Booking.insertMany([
      {
        userId: users[1]._id,
        roomId: rooms[0]._id,
        fromDate: "2026-04-10",
        toDate: "2026-04-12",
        totalAmount: 4000
      },
      {
        userId: users[2]._id,
        roomId: rooms[1]._id,
        fromDate: "2026-04-15",
        toDate: "2026-04-18",
        totalAmount: 12000
      }
    ]);

    console.log("✅ All data inserted successfully");
    process.exit();
  } catch (error) {
    console.log("❌ Error:", error);
    process.exit(1);
  }
};

seedData();