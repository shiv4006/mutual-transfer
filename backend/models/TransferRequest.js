const mongoose = require('mongoose');

const transferRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  desiredSchool: { type: String, required: true },
  desiredCity: { type: String, required: true },
  desiredDistrict: { type: String, required: true },
  status: { type: String, enum: ['open', 'accepted', 'closed'], default: 'open' },
  acceptedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  // Add more fields as needed
}, { timestamps: true });

module.exports = mongoose.model('TransferRequest', transferRequestSchema);
