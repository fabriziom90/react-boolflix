import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const {
    id,
    poster_path,
    title,
    release_date,
    vote_average,
    original_language,
    overview,
  } = movie;

  return (
    <div className="custom-card">
      <Link to={`/movies/${id}`}>
        <img
          src={`https://image.tmdb.org/t/p/w500/${poster_path}`}
          alt={title}
          className="cover"
        />
        <div className="overlay">
          <h2>{title}</h2>
          <p>{original_language}</p>
          <p>{vote_average}</p>
          <p>{release_date}</p>
          <p>{overview}</p>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
