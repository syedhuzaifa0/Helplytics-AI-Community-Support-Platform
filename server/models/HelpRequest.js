const mongoose = require('mongoose');

const helpRequestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: String,
  urgency: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  tags: [String],
  location: String,
  status: { type: String, enum: ['open', 'in_progress', 'solved'], default: 'open' },
  helper: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  aiSummary: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HelpRequest', helpRequestSchema);
