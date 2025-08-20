const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  specialization: { type: String, required: true },
  experience: { type: Number, required: true },
  availableDays: [{ type: String, required: true }], // e.g. ["Monday", "Tuesday"]
  availableTime: { type: String, required: true } // e.g. "10:00 AM - 4:00 PM"
}, { timestamps: true });

module.exports = mongoose.model("Doctor", doctorSchema);
