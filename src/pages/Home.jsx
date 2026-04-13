import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import "../css/Home.css";

import { searchResult, getMovies } from "../services/api";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load Movies");
        setMovies([]); // extra safety
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchQuery.trim()) {
      // If search is empty → load popular movies again
      const popularMovies = await getMovies();
      setMovies(popularMovies);
      return;
    }

    try {
      setLoading(true);
      const results = await searchResult(searchQuery);
      setMovies(results || []);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search movies"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      <div className="movies-grid">
        <div
          className={`movies-inner ${
            searchQuery ? "search-active" : "search-inactive"
          }`}
        >
          {movies.map((film, index) => (
            <MovieCard movie={film} key={`${film.imdbID}-${index}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
