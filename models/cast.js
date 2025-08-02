const mongoose = require('mongoose');

const castSchema = new mongoose.Schema({
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  name: String,
  character: String,
  profile_path: String,
  cast_id: Number
});

module.exports = mongoose.model('Cast', castSchema);
