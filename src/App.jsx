import React, { useState } from "react";

const App = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState([]);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!query.trim()) {
      setError("Enter a valid movie title.");
      return;
    }
    setReloading(true);
    setError("");

    try {
      const domain = "api." + "tvmaze.com";
      const path = "/search/shows?q=";
      const response = await fetch("https://" + domain + path + query);

      if (!response.ok) {
        throw new Error("Failed To Fetch Movies");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Error Fetching Movies. Please Try Again");
    } finally {
      setReloading(false);
    }
  };

  return (
    <section className="search-section">
      <h1>Movie Search</h1>

      <p>Search your favorite movies in real time</p>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter Movie Title"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch} disabled={reloading}>
          {reloading ? "Searching..." : "Search Movie"}
        </button>
      </div>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {result.length > 0 && !error && (
        <div className="results">
          {result.map((item) => (
            <div className="movie-card" key={item.show.id}>
              {item.show.image ? (
                <img src={item.show.image.medium} alt={item.show.name} />
              ) : (
                <div className="no-poster">No Poster</div>
              )}
              <h3>{item.show.name}</h3>
              <span>
                {item.show.premiered ? item.show.premiered.slice(0, 4) : "N/A"}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default App;