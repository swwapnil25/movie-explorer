const axios = require('axios');
const fs = require('fs');

const API_KEY = '50b70a8404629deefe497e6dce9b2414';
const BASE_URL = `https://api.themoviedb.org/3/discover/movie`;

async function fetchMovies() {
  let allMovies = [];

  for (let page = 1; page <= 5; page++) {
    const url = `${BASE_URL}?api_key=${API_KEY}&page=${page}`;
    const response = await axios.get(url);
    const movies = response.data.results;

    allMovies.push(...movies);
  }

  fs.writeFileSync('./data/movies.json', JSON.stringify(allMovies, null, 2));
  console.log('✅ Movies saved to movies.json');
}

fetchMovies().catch(err => console.error('❌ Error:', err.message));
