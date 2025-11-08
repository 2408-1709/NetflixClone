import React, { useEffect, useState } from "react";
import axios from "axios";

function MoviesCollection() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/popular?api_key=b8c685b5857c31a593ee9ea51da16852"
        );
        setMovies(response.data.results);
      } catch (error) {
        console.error("Error fetching popular movies:", error);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="CollectionScroll">
      {movies.map((movie) => (
        <div key={movie.id} className="collection-images">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        </div>
      ))}
    </div>
  );
}

export { MoviesCollection };
