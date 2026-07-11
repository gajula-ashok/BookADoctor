const mongoose = require("mongoose");

const connectToDB = async () => {

    try {

        await mongoose.connect(process.env.MONGO_URL);

        console.log("MongoDB Connected Successfully");

    } catch (error) {

        console.log(error.message);

        process.exit(1);

    }

};

module.exports = connectToDB;