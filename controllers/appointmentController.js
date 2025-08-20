const Appointment = require("../models/Appointment.js");

exports.bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, slot } = req.body;

    // Check if slot is already booked
    const existing = await Appointment.findOne({ doctorId, date, slot });
    if (existing) return res.status(400).json({ message: "Slot already booked" });

    const appointment = await Appointment.create({
      patientId: req.user.id,
      doctorId,
      date,
      slot
    });

    res.status(201).json({ message: "Appointment booked", appointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id })
      .populate("doctorId")
      .populate("patientId", "name email");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Not found" });

    appointment.status = status;
    await appointment.save();

    res.json({ message: "Status updated", appointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
