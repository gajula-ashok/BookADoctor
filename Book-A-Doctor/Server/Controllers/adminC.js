const User = require("../schemas/userModel");
const Doctor = require("../schemas/docModel");
const Appointment = require("../schemas/appointmentModel");


// ======================================
// Admin Dashboard
// ======================================

const adminDashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments({
            role: "user"
        });

        const totalDoctors = await Doctor.countDocuments();

        const totalAppointments = await Appointment.countDocuments();

        res.status(200).json({

            success: true,

            dashboard: {

                totalUsers,

                totalDoctors,

                totalAppointments

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================
// Get All Users
// ======================================

const getAllUsers = async (req, res) => {

    try {

        const users = await User.find({
            role: "user"
        }).select("-password");

        res.status(200).json({

            success: true,

            users

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ======================================
// Get All Doctors
// ======================================

const getAllDoctors = async (req, res) => {

    try {

        const doctors = await Doctor.find().sort({
            createdAt: -1
        });

        res.status(200).json({

            success: true,

            doctors

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
// ======================================
// Approve Doctor
// ======================================

const approveDoctor = async (req, res) => {

    try {

        const { doctorId } = req.body;

        const doctor = await Doctor.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        doctor.status = "approved";
        await doctor.save();

        await User.findByIdAndUpdate(
            doctor.userId,
            {
                role: "doctor"
            }
        );

        res.status(200).json({
            success: true,
            message: "Doctor approved successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ======================================
// Reject Doctor
// ======================================

const rejectDoctor = async (req, res) => {

    try {

        const { doctorId } = req.body;

        const doctor = await Doctor.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        doctor.status = "rejected";

        await doctor.save();

        res.status(200).json({
            success: true,
            message: "Doctor rejected successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ======================================
// Delete User
// ======================================

const deleteUser = async (req, res) => {

    try {

        const { userId } = req.params;

        await User.findByIdAndDelete(userId);

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ======================================
// Delete Doctor
// ======================================

const deleteDoctor = async (req, res) => {

    try {

        const { doctorId } = req.params;

        await Doctor.findByIdAndDelete(doctorId);

        res.status(200).json({
            success: true,
            message: "Doctor deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ======================================
// Get All Appointments
// ======================================

const getAllAppointments = async (req, res) => {

    try {

        const appointments = await Appointment.find()
            .populate("userId", "name email")
            .populate("doctorId", "name specialization")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            appointments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ======================================
// Export Controllers
// ======================================

module.exports = {
    adminDashboard,
    getAllUsers,
    getAllDoctors,
    approveDoctor,
    rejectDoctor,
    deleteUser,
    deleteDoctor,
    getAllAppointments
};