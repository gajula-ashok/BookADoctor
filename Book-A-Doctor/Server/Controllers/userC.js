const User = require("../schemas/userModel");
const Doctor = require("../schemas/docModel");
const Appointment = require("../schemas/appointmentModel");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ==========================
// Register User
// ==========================

const registerUser = async (req, res) => {

    try {

        const { name, email, password, phone, address } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });

        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({

            name,
            email,
            password: hashedPassword,
            phone,
            address

        });

        res.status(201).json({

            success: true,
            message: "Registration Successful"

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ==========================
// Login User
// ==========================

const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                success: false,
                message: "Email and Password are required"

            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        const matchPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!matchPassword) {

            return res.status(401).json({

                success: false,
                message: "Invalid Password"

            });

        }

        const token = jwt.sign(

            {
                id: user._id,
                role: user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        );

        res.status(200).json({

            success: true,

            message: "Login Successful",

            token,

            user: {

                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                address: user.address

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};
// ==========================
// Get User Profile
// ==========================

const getUserProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id).select("-password");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ==========================
// Get Approved Doctors
// ==========================

const getApprovedDoctors = async (req, res) => {

    try {

        const doctors = await Doctor.find({
            status: "approved"
        }).sort({ createdAt: -1 });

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
// ==========================
// Book Appointment
// ==========================

const bookAppointment = async (req, res) => {

    try {

        const { doctorId, date, time } = req.body;

        if (!doctorId || !date || !time) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const doctor = await Doctor.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        const appointment = await Appointment.create({
            userId: req.user._id,
            doctorId: doctor._id,
            userName: req.user.name,
            doctorName: doctor.name,
            date,
            time,
            status: "pending"
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            appointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// ==========================
// Get My Appointments
// ==========================

const getMyAppointments = async (req, res) => {

    try {

        const appointments = await Appointment.find({
            userId: req.user._id
        })
        .populate("doctorId", "name specialization fees")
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
module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    getApprovedDoctors,
    bookAppointment,
    getMyAppointments
};