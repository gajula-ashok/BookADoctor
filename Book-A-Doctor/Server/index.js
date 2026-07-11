const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectToDB = require("./config/connectToDB");

dotenv.config();

connectToDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

app.use("/api/user", require("./routes/userRoutes"));

app.use("/api/doctor", require("./routes/doctorRoutes"));

app.use("/api/admin", require("./routes/adminRoutes"));

app.get("/", (req, res) => {

    res.send("Book Doctor API Running");

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server Running on Port ${PORT}`);

});