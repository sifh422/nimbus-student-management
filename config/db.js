const mongoose = require('mongoose');

// MongoDB connection
const connectDB = async () => {
  try {
    // Connection string for MongoDB Compass
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/student_management');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;