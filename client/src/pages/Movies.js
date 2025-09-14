import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/movies")
      .then(res => res.json())
      .then(data => {
        setMovies(data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching movies:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading movies...</p>;

  return (
    <div>
      <h2>Movies Page</h2>
      {movies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <ul>
          {movies.map(movie => (
           <li key={movie._id}>
  <Link to={`/movies/${movie._id}`}>
    <strong>{movie.title}</strong> ({movie.releaseYear}) - {movie.genre.join(", ")}
  </Link>
</li>

          ))}
        </ul>
      )}
    </div>
  );
}

export default Movies;


