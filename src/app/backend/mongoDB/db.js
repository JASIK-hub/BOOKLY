const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/BooklyDB');
    console.log('db connected');
  } catch (error) {
    console.log('db connection error',error);
  }
};

module.exports = connectDB;