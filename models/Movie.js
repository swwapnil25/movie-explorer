const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  tmdb_id: {
    type: Number,
    required: true,
    unique: true,
  },
  title: String,
  release_date: String,
  genres: [String],
  overview: String,
  vote_average: Number,
  popularity: Number
});

module.exports = mongoose.model('Movie', movieSchema);
