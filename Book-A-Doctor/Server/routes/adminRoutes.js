const express = require("express");
const router = express.Router();

const {
    adminDashboard,
    getAllUsers,
    getAllDoctors,
    approveDoctor,
    rejectDoctor,
    deleteUser,
    deleteDoctor,
    getAllAppointments
} = require("../controllers/adminC");

const {
    authMiddleware,
    adminMiddleware
} = require("../middlewares/authMiddleware");

// Dashboard
router.get(
    "/dashboard",
    authMiddleware,
    adminMiddleware,
    adminDashboard
);

// Users
router.get(
    "/users",
    authMiddleware,
    adminMiddleware,
    getAllUsers
);

router.delete(
    "/user/:userId",
    authMiddleware,
    adminMiddleware,
    deleteUser
);

// Doctors
router.get(
    "/doctors",
    authMiddleware,
    adminMiddleware,
    getAllDoctors
);

router.put(
    "/approve-doctor",
    authMiddleware,
    adminMiddleware,
    approveDoctor
);

router.put(
    "/reject-doctor",
    authMiddleware,
    adminMiddleware,
    rejectDoctor
);

router.delete(
    "/doctor/:doctorId",
    authMiddleware,
    adminMiddleware,
    deleteDoctor
);

// Appointments
router.get(
    "/appointments",
    authMiddleware,
    adminMiddleware,
    getAllAppointments
);

module.exports = router;