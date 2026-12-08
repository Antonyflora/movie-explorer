import { useState, useEffect } from "react";
import { searchMovies } from "../api";
import MovieCard from "../components/MovieCard";

function Home() {
  const [query, setQuery] = useState("Avengers");
  const [searchInput, setSearchInput] = useState("Avengers");
  const [category, setCategory] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      if (!query.trim()) return;
      setLoading(true);
      setError(null);

      const result = await searchMovies(query, category);
      if (result.error) {
        setError(result.error);
        setMovies([]);
      } else {
        setMovies(result.movies);
      }
      setLoading(false);
    };

    fetchMovies();
  }, [query, category]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setQuery(searchInput.trim());
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Search movies or series (e.g., Batman, Leo, Inception)..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="filters">
        <button
          className={category === "" ? "active" : ""}
          onClick={() => setCategory("")}
        >
          All
        </button>
        <button
          className={category === "movie" ? "active" : ""}
          onClick={() => setCategory("movie")}
        >
          Movies
        </button>
        <button
          className={category === "series" ? "active" : ""}
          onClick={() => setCategory("series")}
        >
          Series
        </button>
      </div>

      {loading && <div className="status-msg">⏳ Loading movies...</div>}
      {error && <div className="status-msg error">⚠️ {error}</div>}

      {!loading && !error && (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;