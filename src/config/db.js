const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const MONGO_URI = process.env.MONGO_URI;
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MONGO DATABASE CONNECTED");
  } catch (error) {
    console.log(`Database could not connect : ${error}`);
  }
};

module.exports = connectDB;
