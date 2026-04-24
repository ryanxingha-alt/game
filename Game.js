const mongoose = require('mongoose');
const GameSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: String,
  icon: String,
  difficulty: { type: String, enum: ['easy','medium','hard'], default: 'medium' },
  active: { type: Boolean, default: true },
  dailyChallenge: { type: Boolean, default: false },
  dailyTarget: Number,
}, { timestamps: true });
module.exports = mongoose.model('Game', GameSchema);
