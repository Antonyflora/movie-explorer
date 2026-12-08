const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

// படங்களைத் தேட மற்றும் Category (movie, series, episode) வடிகட்ட
export const searchMovies = async (query, type = "") => {
  try {
    const typeParam = type ? `&type=${type}` : "";
    const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}${typeParam}&apikey=${API_KEY}`);
    const data = await response.json();

    if (data.Response === "True") {
      return { movies: data.Search, error: null };
    } else {
      return { movies: [], error: data.Error || "No movies found." };
    }
  } catch (err) {
    return { movies: [], error: "Network error. Please check your connection." };
  }
};

// ஒரு குறிப்பிட்ட படத்தின் முழு விவரம் மற்றும் Rating எடுக்க
export const getMovieDetails = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}?i=${id}&plot=full&apikey=${API_KEY}`);
    const data = await response.json();

    if (data.Response === "True") {
      return { movie: data, error: null };
    } else {
      return { movie: null, error: data.Error || "Details not found." };
    }
  } catch (err) {
    return { movie: null, error: "Failed to load movie details." };
  }
};