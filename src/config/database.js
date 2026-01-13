const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect("mongodb+srv://pavankyalavarthi_db_user:BA2v5MGx54Bd7poA@selfprojects.s4ym6ez.mongodb.net/devTinder");
};

module.exports = connectDB;