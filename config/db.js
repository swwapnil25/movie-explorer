const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(
      'mongodb+srv://swapnilthorat2560:HOmAc1oQ8n0OAKxr@cluster1.e7qfhnz.mongodb.net/movie-explorer?retryWrites=true&w=majority&appName=Cluster1',
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );
    console.log('✅ MongoDB Connected!');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // Exit on failure
  }
};

module.exports = connectDB;
