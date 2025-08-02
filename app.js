const express = require('express');
const app = express();
const moviesRoute = require('./routes/movies');
const genreRoutes = require('./routes/genres');
const castRoutes = require('./routes/casts')
const connectDB = require('./config/db');
connectDB(); 


app.use(express.json());

// Register the /movies route
app.use('/movies', moviesRoute);
app.use('/genres', genreRoutes); 
app.use('/casts', castRoutes); 


// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
