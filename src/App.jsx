import { useState } from "react";
import SearchBar from "./SearchBar.jsx";
function App() {
  // Stores what the user types
  const [search, setSearch] = useState("");

  // Stores the movies returned by the API
  const [movies, setMovies] = useState([]);

  // Controls the loading message
  const [loading, setLoading] = useState(false);

  // Stores error messages
  const [error, setError] = useState("");

  // Your TMDB API key
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // Function that searches for movies
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter a movie title.");
      setMovies([]);
      return;
    }

    setLoading(true);
    setError("");
    setMovies([]);

    try {
      // Connect to TMDB API
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(search)}`
      );

      if (!response.ok) {
        throw new Error("Could not fetch movies. Check your API key.");
      }

      // Convert response to JSON
      const data = await response.json();

      // Save movies in state
      setMovies(data.results);

      if (data.results.length === 0) {
        setError("No movies found. Try another title.");
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* Your search bar */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
      />

      {/* Loading message */}
      {loading && <p>Searching for movies...</p>}

      {/* Error message */}
      {error && <p className="error">{error}</p>}

      {/* Display movie results */}
      <div className="movie-container">

        {movies.map((movie) => (

          <div className="movie-card" key={movie.id}>

            {movie.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
            ) : (
              <div className="no-poster">
                No poster available
              </div>
            )}

            <div className="movie-info">

              <h2>{movie.title}</h2>

              <p>
                Release Date: {movie.release_date || "Unknown"}
              </p>

              <p>
                ⭐ Rating: {movie.vote_average?.toFixed(1) ?? "N/A"}/10
              </p>

              <p>
                {movie.overview || "No description available."}
              </p>

            </div>

          </div>

        ))}

      </div>

      <footer>
        This product uses the TMDB API but is not endorsed or
        certified by TMDB.
      </footer>

    </div>
  );
}

export default App;