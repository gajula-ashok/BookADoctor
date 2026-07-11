const jwt = require("jsonwebtoken");
const User = require("../schemas/userModel");

// Verify JWT Token
const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

// Admin Authorization
const adminMiddleware = (req, res, next) => {

    if (req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Admin access only"
        });
    }

    next();
};

// Doctor Authorization
const doctorMiddleware = (req, res, next) => {

    if (req.user.role !== "doctor") {
        return res.status(403).json({
            success: false,
            message: "Doctor access only"
        });
    }

    next();
};

module.exports = {
    authMiddleware,
    adminMiddleware,
    doctorMiddleware
};