const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Score = require('../models/Score');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/profile', protect, async (req, res) => {
  try {
    const stats = await Score.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: null, totalScore: { $sum: '$score' }, gamesPlayed: { $sum: 1 } } }
    ]);
    res.json({ user: req.user, stats: stats[0] || { totalScore: 0, gamesPlayed: 0 } });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/profile', protect, async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.user._id, req.body, { new: true }).select('-password');
    res.json(updated);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/', protect, adminOnly, async (req, res) => {
  try { res.json(await User.find().select('-password').sort({ createdAt: -1 })); }
  catch (err) { res.status(500).json({ message: err.message }); }
});
module.exports = router;
