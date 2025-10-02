import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MovieCard from "../MovieList/MovieCard";
import { AiOutlineClose } from "react-icons/ai";
import "./Search.css";

// Replace this with your valid TMDB API key
const API_KEY = "YOUR_TMDB_API_KEY"; 
const BASE_URL = "https://api.themoviedb.org/3";

const Search = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      setLoading(true);
      const res = await axios.get(
        `${BASE_URL}/search/movie`,
        {
          params: {
            api_key: API_KEY,
            query: query,
            language: "en-US",
            include_adult: false,
          },
        }
      );
      setMovies(res.data.results || []);
      setLoading(false);
    } catch (err) {
      console.error("Search error:", err);
      setLoading(false);
    }
  };

  const handleClose = () => {
    navigate("/"); // go back to home page
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <h2>Search Movies</h2>
        <AiOutlineClose className="close-icon" onClick={handleClose} />
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Enter movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p style={{ color: "#fff" }}>Loading...</p>}

      <div className="movie-grid">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          !loading && <p style={{ color: "#fff" }}>No results found.</p>
        )}
      </div>
    </div>
  );
};

export default Search;
