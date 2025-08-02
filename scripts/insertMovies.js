const mongoose = require('mongoose');
const axios = require('axios');
const Movie = require('../models/Movie');
const connectDB = require('../config/db');

const API_KEY = '50b70a8404629deefe497e6dce9b2414'; // Use sir's API key

async function fetchMovies() {
  await connectDB();

  try {
    for (let page = 1; page <= 25; page++) {
      const res = await axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&page=${page}`);
      const movies = res.data.results;

      for (let movie of movies) {
        await Movie.updateOne(
          { tmdb_id: movie.id },
          {
            tmdb_id: movie.id,
            title: movie.title,
            release_date: movie.release_date,
            genres: [], // We will populate later
            overview: movie.overview,
            vote_average: movie.vote_average,
            popularity: movie.popularity,
          },
          { upsert: true }
        );
      }

      console.log(`✅ Page ${page} inserted`);
    }

    console.log('✅ All movies inserted successfully');
    mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error inserting movies:', err.message);
    mongoose.disconnect();
  }
}

fetchMovies();
