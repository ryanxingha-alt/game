const mongoose = require('mongoose');
const ScoreSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  game: { type: String, enum: ['memory','math','sudoku'], required: true },
  score: { type: Number, required: true, min: 0 },
  timeTaken: { type: Number },
  metadata: { type: Object },
}, { timestamps: true });
ScoreSchema.index({ game: 1, score: -1 });
ScoreSchema.index({ user: 1, game: 1 });
module.exports = mongoose.model('Score', ScoreSchema);
