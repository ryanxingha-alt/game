const express = require('express');
const router = express.Router();
const Score = require('../models/Score');
const { protect } = require('../middleware/auth');

router.post('/', protect, async (req, res) => {
  try {
    const score = await Score.create({ user: req.user._id, ...req.body });
    await score.populate('user', 'username');
    if (global.broadcast) global.broadcast({ type: 'NEW_SCORE', data: score });
    res.status(201).json(score);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/leaderboard', async (req, res) => {
  try {
    const { game = 'all', limit = 20 } = req.query;
    const match = game === 'all' ? {} : { game };
    const lb = await Score.aggregate([
      { $match: match },
      { $group: { _id: '$user', totalScore: { $sum: '$score' }, gamesPlayed: { $sum: 1 }, best: { $max: '$score' } } },
      { $sort: { totalScore: -1 } }, { $limit: parseInt(limit) },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $project: { username: '$user.username', totalScore: 1, gamesPlayed: 1, best: 1 } }
    ]);
    res.json(lb);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/my', protect, async (req, res) => {
  try {
    const { game, limit = 50 } = req.query;
    const filter = { user: req.user._id };
    if (game && game !== 'all') filter.game = game;
    res.json(await Score.find(filter).sort({ createdAt: -1 }).limit(parseInt(limit)));
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/stats', protect, async (req, res) => {
  try {
    const stats = await Score.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$game', totalScore: { $sum: '$score' }, gamesPlayed: { $sum: 1 }, bestScore: { $max: '$score' }, avgScore: { $avg: '$score' } } }
    ]);
    res.json(stats);
  } catch (err) { res.status(500).json({ message: err.message }); }
});
module.exports = router;
