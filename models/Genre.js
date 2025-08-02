const mongoose = require('mongoose');

const genreSchema = new mongoose.Schema({
  tmdb_id: {
    type: Number,
    required: true,
    unique: true,
  },
  name: String,
});

module.exports = mongoose.model('Genre', genreSchema);
