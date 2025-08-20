const express = require("express");
const { bookAppointment, getMyAppointments, updateAppointmentStatus } = require("../controllers/appointmentController");
const protect = require("../middleware/authMiddleware");
const router = express.Router();
const roleCheck = require("../middleware/roleMiddleware");
router.post("/book", protect,roleCheck("patient"), bookAppointment);
router.get("/my", protect, getMyAppointments);
router.put("/:id/status", protect,roleCheck("doctor"), updateAppointmentStatus); // Doctor only

module.exports = router;

