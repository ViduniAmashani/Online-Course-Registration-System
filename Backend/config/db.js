// Backend/config/db.js
const mongoose = require('mongoose'); // ✅ import first

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // stop the app if cannot connect
  }
};

module.exports = connectDB;
