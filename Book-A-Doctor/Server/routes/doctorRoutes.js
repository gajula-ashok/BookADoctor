const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
    applyDoctor,
    doctorProfile,
    getDoctorAppointments,
    updateAppointmentStatus
} = require("../controllers/doctorC");

const {
    authMiddleware,
    doctorMiddleware
} = require("../middlewares/authMiddleware");

// Multer Storage
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }

});

const upload = multer({ storage });

// Apply Doctor
router.post(
    "/apply",
    authMiddleware,
    upload.single("image"),
    applyDoctor
);

// Doctor Profile
router.get(
    "/profile",
    authMiddleware,
    doctorMiddleware,
    doctorProfile
);

// Doctor Appointments
router.get(
    "/appointments",
    authMiddleware,
    doctorMiddleware,
    getDoctorAppointments
);

// Update Appointment Status
router.put(
    "/appointment-status",
    authMiddleware,
    doctorMiddleware,
    updateAppointmentStatus
);

module.exports = router;