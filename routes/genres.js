const express = require('express');
const router = express.Router();
const Genre = require('../models/Genre');

// GET /genres → returns all genres
router.get('/', async (req, res) => {
  try {
    const genres = await Genre.find();
    res.json(genres);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
