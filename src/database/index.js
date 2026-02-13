const mongoose = require("mongoose");

const connectToDatabase = () => {
  try {
    mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connected Successfully");
  } catch (err) {
    console.log("Error connecting Database");
    console.log(err.message);
  }
};

module.exports = connectToDatabase;
