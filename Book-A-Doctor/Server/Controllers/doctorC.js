const Doctor = require("../schemas/docModel");
const Appointment = require("../schemas/appointmentModel");
const User = require("../schemas/userModel");


// ==========================================
// Apply Doctor
// ==========================================

const applyDoctor = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            address,
            specialization,
            experience,
            fees,
            timings,
            about
        } = req.body;


        const alreadyApplied = await Doctor.findOne({ email });

        if (alreadyApplied) {

            return res.status(400).json({

                success: false,

                message: "Doctor application already exists"

            });

        }


        const doctor = await Doctor.create({

            userId: req.user._id,

            name,

            email,

            phone,

            address,

            specialization,

            experience,

            fees,

            timings,

            about,

            image: req.file ? req.file.filename : "",

            status: "pending"

        });


        res.status(201).json({

            success: true,

            message: "Doctor application submitted successfully",

            doctor

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ==========================================
// Doctor Profile
// ==========================================

const doctorProfile = async (req, res) => {

    try {

        const doctor = await Doctor.findOne({

            userId: req.user._id

        });

        if (!doctor) {

            return res.status(404).json({

                success: false,

                message: "Doctor not found"

            });

        }

        res.status(200).json({

            success: true,

            doctor

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
// ==========================================
// Get Doctor Appointments
// ==========================================

const getDoctorAppointments = async (req, res) => {

    try {

        const doctor = await Doctor.findOne({
            userId: req.user._id
        });

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        const appointments = await Appointment.find({
            doctorId: doctor._id
        })
        .populate("userId", "name email phone")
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


// ==========================================
// Update Appointment Status
// ==========================================

const updateAppointmentStatus = async (req, res) => {

    try {

        const { appointmentId, status } = req.body;

        if (!["approved", "rejected", "completed"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        appointment.status = status;

        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment status updated successfully",
            appointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ==========================================
// Export Controllers
// ==========================================

module.exports = {

    applyDoctor,

    doctorProfile,

    getDoctorAppointments,

    updateAppointmentStatus

};
