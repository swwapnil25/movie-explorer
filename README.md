🎬 Movie Explorer - Backend API
A Node.js + Express backend application that fetches, filters, and serves movie data using the TMDB API and MongoDB. Built as part of the LiveInTech backend assessment.

Features
✅ Fetches and stores 500+ movies from TMDB API

✅ MongoDB Atlas integration using Mongoose

✅ Filter movies by:

Title (search)

Release Year (year)

Genres (genres, without_genres)

Cast (by-cast)

✅ Pagination and Sorting:

Sort by popularity, vote_average, vote_count, release_date, revenue, title

Pagination using page and limit

✅ API endpoints for Movies, Genres, and Casts

✅ Bonus: Search by Cast name

✅ Bonus: Genre and Cast Models with separate collections


movie-explorer/
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   ├── Movie.js           # Movie schema
│   ├── Genre.js           # Genre schema
│   └── Cast.js            # Cast schema
├── routes/
│   ├── movies.js          # /movies API with filtering, sorting, cast-search
│   ├── genres.js          # /genres API
│   └── casts.js           # /casts API
├── scripts/
│   ├── insertMovies.js    # Fetch & insert movies from TMDB
│   ├── insertGenres.js    # Insert genre data
│   └── insertCast.js      # Fetch & insert cast data
├── app.js                 # Main Express server
└── package.json

| Method | Endpoint                | Description                         |
| ------ | ----------------------- | ----------------------------------- |
| GET    | `/movies`               | Filter by title, year, genres, etc. |
| GET    | `/movies/by-cast?name=` | Search movies by cast name          |
| GET    | `/genres`               | Get all genres                      |
| GET    | `/casts?movieId=`       | Get cast by movie ID                |


# Get top 10 action movies from 2023 sorted by popularity
/movies?year=2023&genres=Action&sort=popularity&page=1&limit=10

# Exclude Horror movies and sort by vote_average
/movies?without_genres=Horror&sort=vote_average

# Search for movies with "batman" in title
/movies?search=batman

# Search movies by cast name "Tom"
/movies/by-cast?name=Tom


🛠️ Tech Stack
Node.js

Express.js

MongoDB Atlas

Mongoose

Axios (for fetching from TMDB)

TMDB API

👤 Author
Swapnil Thorat
Backend Developer | Node.js + MongoDB