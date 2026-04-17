const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
  },
  fromDate: String,
  toDate: String,
  totalAmount: Number,
});

module.exports = mongoose.model("Booking", bookingSchema);