const Doctor = require("../models/Doctor.js");

exports.createOrUpdateDoctorProfile = async (req, res) => {
  try {
    const { specialization, experience, availableDays, availableTime } = req.body;
    let doctor = await Doctor.findOne({ userId: req.user.id });

    if (doctor) {
      doctor.specialization = specialization;
      doctor.experience = experience;
      doctor.availableDays = availableDays;
      doctor.availableTime = availableTime;
      await doctor.save();
      return res.json({ message: "Profile updated", doctor });
    }

    doctor = await Doctor.create({
      userId: req.user.id,
      specialization,
      experience,
      availableDays,
      availableTime
    });

    res.status(201).json({ message: "Profile created", doctor });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate("userId", "name email");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
