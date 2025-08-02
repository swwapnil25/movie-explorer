const axios = require('axios');
const mongoose = require('mongoose');
const Movie = require('../models/Movie'); // your Movie model
const connectDB = require('../config/db'); // your DB connection

const API_KEY = '50b70a8404629deefe497e6dce9b2414'; // or your personal TMDB key

const fetchMovies = async () => {
  try {
    await connectDB(); // connect to MongoDB

    let allMovies = [];

    for (let page = 1; page <= 25; page++) {
      const discoverURL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&page=${page}`;
      const res = await axios.get(discoverURL);
      const movies = res.data.results;

      // Get extra details for each movie
      for (const m of movies) {
        const detailURL = `https://api.themoviedb.org/3/movie/${m.id}?api_key=${API_KEY}`;
        const details = await axios.get(detailURL);

        allMovies.push({
          title: details.data.title,
          release_date: details.data.release_date,
          overview: details.data.overview,
          genres: details.data.genres.map(g => g.name),
          popularity: details.data.popularity,
          vote_average: details.data.vote_average,
          vote_count: details.data.vote_count,
          revenue: details.data.revenue
        });

        console.log(`✔️ Added: ${details.data.title}`);
      }
    }

    // Insert all into MongoDB
    await Movie.insertMany(allMovies);
    console.log('🎉 All movies inserted!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fetchMovies();
