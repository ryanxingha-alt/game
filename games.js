const express = require('express');
const router = express.Router();
const Game = require('../models/Game');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try { res.json(await Game.find({ active: true })); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/daily', async (req, res) => {
  try { res.json(await Game.findOne({ dailyChallenge: true, active: true }) || null); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', protect, adminOnly, async (req, res) => {
  try { res.status(201).json(await Game.create(req.body)); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const g = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!g) return res.status(404).json({ message: 'Not found' });
    res.json(g);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  try { await Game.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); }
  catch (err) { res.status(500).json({ message: err.message }); }
});
module.exports = router;
