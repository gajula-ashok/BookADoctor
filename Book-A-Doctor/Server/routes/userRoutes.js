const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getUserProfile,
    getApprovedDoctors,
    bookAppointment,
    getMyAppointments
} = require("../controllers/userC");

const { authMiddleware } = require("../middlewares/authMiddleware");

// Authentication
router.post("/register", registerUser);
router.post("/login", loginUser);

// User Profile
router.get("/profile", authMiddleware, getUserProfile);

// Doctors
router.get("/doctors", getApprovedDoctors);

// Appointments
router.post("/book-appointment", authMiddleware, bookAppointment);
router.get("/appointments", authMiddleware, getMyAppointments);

module.exports = router;