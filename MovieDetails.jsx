import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "./api";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      const result = await getMovieDetails(id);
      if (result.error) {
        setError(result.error);
      } else {
        setMovie(result.movie);
      }
      setLoading(false);
    };

    fetchDetails();
  }, [id]);

  if (loading) return <div className="status-msg">⏳ Loading details...</div>;
  if (error) return <div className="status-msg error">⚠️ {error}</div>;
  if (!movie) return null;

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Poster";

  return (
    <div className="container">
      <Link to="/" className="back-btn">
        ← Back to Search
      </Link>

      <div className="details-card">
        <img src={poster} alt={movie.Title} />
        <div className="details-info">
          <h1>
            {movie.Title} <span>({movie.Year})</span>
          </h1>
          <p className="genre">
            <strong>Genre:</strong> {movie.Genre} | <strong>Runtime:</strong>{" "}
            {movie.Runtime}
          </p>
          <div className="rating-box">
            ⭐ IMDb Rating: <strong>{movie.imdbRating} / 10</strong> (
            {movie.imdbVotes} votes)
          </div>
          <p className="plot">{movie.Plot}</p>
          <p>
            <strong>Director:</strong> {movie.Director}
          </p>
          <p>
            <strong>Cast:</strong> {movie.Actors}
          </p>
          <p>
            <strong>Language:</strong> {movie.Language}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
