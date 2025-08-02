const express = require('express');
const router = express.Router();
const Cast = require('../models/Cast');

router.get('/', async (req, res) => {
  const { movieId } = req.query;

  if (!movieId) {
    return res.status(400).json({ error: 'movieId is required' });
  }

  try {
    const cast = await Cast.find({ movieId: movieId });
    res.json(cast);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
