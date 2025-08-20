const express = require("express");
const { createOrUpdateDoctorProfile, getAllDoctors } = require("../controllers/doctorController");
const protect = require("../middleware/authMiddleware");
const roleCheck = require("../middleware/roleMiddleware")
const router = express.Router();

router.post("/profile", protect,roleCheck("doctor"), createOrUpdateDoctorProfile); // Doctor only
router.get("/", getAllDoctors); 


module.exports = router;
