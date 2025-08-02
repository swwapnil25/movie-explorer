const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Movie = require('./models/Movie');

const run = async () => {
  await connectDB();

  const sampleMovie = new Movie({
    title: 'Inception',
    release_date: '2010-07-16',
    genres: ['Action', 'Sci-Fi'],
    overview: 'A skilled thief leads a team into people’s dreams.',
    vote_average: 8.8,
    popularity: 90
  });

  await sampleMovie.save();
  console.log('🎉 Sample movie inserted!');
  process.exit();
};

run();
