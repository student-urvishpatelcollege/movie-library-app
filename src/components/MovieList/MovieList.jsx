import React, { useEffect, useState, useMemo } from "react";
import _ from "lodash";

import "./MovieList.css";
import MovieCard from "./MovieCard";
import FilterGroup from "./FilterGroup";

const MovieList = ({ type, title, emoji }) => {
  const [movies, setMovies] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState({
    by: "default",
    order: "asc",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${type}?api_key=${
            import.meta.env.VITE_TMDB_API_KEY
          }`
        );

        if (!response.ok) throw new Error("Failed to fetch movies");

        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [type]);

  // Filter + Sort (computed dynamically)
  const visibleMovies = useMemo(() => {
    let filtered = [...movies];

    if (minRating > 0) {
      filtered = filtered.filter((movie) => movie.vote_average >= minRating);
    }

    if (sort.by !== "default") {
      filtered = _.orderBy(filtered, [sort.by], [sort.order]);
    }

    return filtered;
  }, [movies, minRating, sort]);

  // Handle filter click
  const handleFilter = (rate) => {
    setMinRating(rate === minRating ? 0 : rate);
  };

  // Handle sort change
  const handleSort = (e) => {
    const { name, value } = e.target;
    setSort((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="movie_list" id={type}>
      <header className="align_center movie_list_header">
        <h2 className="align_center movie_list_heading">
          {title}{" "}
          <img src={emoji} alt={`${title} icon`} className="navbar_emoji" />
        </h2>

        <div className="align_center movie_list_fs">
          {/* Rating Filter */}
          <FilterGroup
            minRating={minRating}
            onRatingClick={handleFilter}
            ratings={[8, 7, 6]}
          />

          {/* Sort By */}
          <select
            name="by"
            onChange={handleSort}
            value={sort.by}
            className="movie_sorting"
          >
            <option value="default">Sort By</option>
            <option value="release_date">Date</option>
            <option value="vote_average">Rating</option>
          </select>

          {/* Sort Order */}
          {/* {sort.by !== "default" && (
            <select
              name="order"
              onChange={handleSort}
              value={sort.order}
              className="movie_sorting"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          )} */}
        </div>
      </header>

      {/* Loading & Error Handling */}
      {loading && <p className="loading">Loading movies...</p>}
      {error && <p className="error">⚠️ {error}</p>}

      <div className="movie_cards">
        {!loading && !error && visibleMovies.length === 0 && (
          <p className="no_results">No movies found.</p>
        )}
        {visibleMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
