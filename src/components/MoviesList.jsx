import React from "react";
import MovieCard from "./MovieCard";
const MoviesList = ({ movies }) => {
  return (
    <>
      {movies.map((movie) => {
        return (
          <div className="col-4" key={movie.id}>
            <MovieCard movie={movie} />
          </div>
        );
      })}
    </>
  );
};

export default MoviesList;
