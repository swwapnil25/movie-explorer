const mongoose = require('mongoose');
const axios = require('axios');
const Movie = require('../models/Movie');
const Cast = require('../models/Cast');
const connectDB = require('../config/db');

const API_KEY = '50b70a8404629deefe497e6dce9b2414'; // your API key

async function fetchAndInsertCast() {
  await connectDB();

  const movies = await Movie.find();

  for (let movie of movies) {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${movie.tmdb_id}/credits?api_key=${API_KEY}`
      );

      const castData = res.data.cast.slice(0, 5); // only top 5 cast

      for (let person of castData) {
        await Cast.create({
          movieId: movie._id,
          name: person.name,
          character: person.character,
          profile_path: person.profile_path,
          cast_id: person.cast_id
        });
      }

      console.log(`✅ Cast inserted for movie: ${movie.title}`);
    } catch (err) {
      console.error(`❌ Failed to insert cast for movie: ${movie.title}`, err.message);
    }
  }

  mongoose.disconnect();
}

fetchAndInsertCast();
