const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected (Atlas)");
  } catch (err) {
    console.log("DB Connection Error:", err.message);
  }
};

module.exports = connectDB;
