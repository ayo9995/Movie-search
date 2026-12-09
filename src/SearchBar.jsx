function SearchBar({ search, setSearch, onSearch }) {
  return (
    <section className="search-section">
      <h1>Movie Search App</h1>
      <p>Search for your favourite movies</p>

      <form className="search-bar" onSubmit={onSearch}>
        <input
          type="text"
          placeholder="Enter movie title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">
          Search Movie
        </button>
      </form>
    </section>
  );
}

export default SearchBar;