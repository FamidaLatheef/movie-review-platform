import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  fetch("http://localhost:5000/api/movies")
    .then(res => res.json())
    .then(data => {
      console.log("Fetched movies:", data); // 👀 check browser console
      setMovies(data); // ✅ set directly, since backend returns an array
      setLoading(false);
    })
    .catch(err => {
      console.error("Fetch error:", err);
      setLoading(false);
    });
}, []);


  if (loading) return <p>Loading movies...</p>;

  return (
    <div>
      <h2>Home Page</h2>
      <h3>Featured Movies</h3>
      {movies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <ul>
          {movies.map(movie => (
            <li key={movie._id}>
              <Link to={`/movies/${movie._id}`}>
                <strong>{movie.title}</strong> ({movie.releaseYear})
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home;

