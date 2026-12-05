
const API_KEY = "8b04300c4c9959f87c396ee598264dd7";

// Popular Hindi Movies
export const PopularMovies = async () => {
  const response = await fetch(
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi&sort_by=popularity.desc&page=1`
  );

  const data = await response.json();
  return data.results;
};

// Latest Hindi Movies
export const NewMovies = async () => {
  const response = await fetch(
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi&sort_by=release_date.desc&page=1`
  );

  const data = await response.json();
  return data.results;
};

// Upcoming Hindi Movies
export const UpcomingMovies = async () => {
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&with_original_language=hi&region=IN&page=1`
  );

  const data = await response.json();

  return data.results.filter(
    (movie) => movie.original_language === "hi"
  );
};

// Top Rated Hindi Movies
export const TopRatedMovies = async () => {
  const response = await fetch(
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi&sort_by=vote_average.desc&vote_count.gte=100&page=1`
  );

  const data = await response.json();
  return data.results;
};
export const Horror = async () => {
  const response = await fetch(
    `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi&with_genres=27&sort_by=vote_average.desc&vote_count.gte=100&page=1`
  );

  const data = await response.json();
  return data.results;
};
// Get Category Movies
export const GetCategoryMovies = async (genreId) => {
  const url = genreId === "popular"
    ? `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi&sort_by=popularity.desc&page=1`
    : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=hi&with_genres=${genreId}&sort_by=vote_average.desc&vote_count.gte=100&page=1`;

  const response = await fetch(url);
  const data = await response.json();

  return data.results;
};
// Search Hindi Movies
export async function SearchMovies(query) {

    const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=hi-IN&page=1`
    );

    const data = await response.json();

    return data.results || [];
}