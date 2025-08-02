const mongoose = require('mongoose');
const axios = require('axios');
const connectDB = require('../config/db');
const Genre = require('../models/Genre');

const API_KEY = '50b70a8404629deefe497e6dce9b2414'; // your API key

const insertGenres = async () => {
  await connectDB();

  try {
    const response = await axios.get(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`);
    const genres = response.data.genres;

    for (let genre of genres) {
      await Genre.updateOne(
        { tmdb_id: genre.id },
        { tmdb_id: genre.id, name: genre.name },
        { upsert: true }
      );
    }

    console.log('✅ Genres inserted successfully!');
  } catch (error) {
    console.error('❌ Error inserting genres:', error.message);
  }

  mongoose.disconnect();
};

insertGenres();
