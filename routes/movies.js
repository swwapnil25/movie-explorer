const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const Cast = require('../models/Cast');

// GET /movies?search=batman&year=2023&genres=Action&without_genres=Horror&sort=popularity&order=desc&page=1&limit=10
router.get('/', async (req, res) => {
  try {
    let {
      search,
      year,
      genres,
      without_genres,
      sort,
      order = 'desc',
      page = 1,
      limit = 10
    } = req.query;

    const query = {};

    // 🔍 Search by movie title
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    // 🎬 Filter by release year
    if (year) {
      query.release_date = { $regex: `^${year}` };
    }

    // 🎯 Genre filters
    if (genres || without_genres) {
      query.genres = {};
      if (genres) query.genres.$in = [genres];
      if (without_genres) query.genres.$nin = [without_genres];
    }

    // 🔀 Sorting
    const sortField = sort || 'popularity'; // default
    const sortOrder = order === 'asc' ? 1 : -1;

    // 📃 Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const movies = await Movie.find(query)
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(parseInt(limit));

    res.json(movies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

// GET /movies/by-cast?name=Tom
router.get('/by-cast', async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({ error: 'Cast name is required' });
    }

    const castMembers = await Cast.find({
      name: { $regex: name, $options: 'i' },
    });

    const movieIds = castMembers.map(cast => cast.movieId);

    const movies = await Movie.find({ _id: { $in: movieIds } });

    res.json(movies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;
