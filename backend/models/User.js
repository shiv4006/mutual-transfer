const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String },
  city: { type: String },
  district: { type: String },
  school: { type: String },
  // Add more fields as needed
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
