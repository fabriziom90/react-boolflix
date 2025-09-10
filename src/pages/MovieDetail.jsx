import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=88a62fe87ce6ed19cc30b29605b0f4c4`
      )
      .then((resp) => {
        setMovie(resp.data);
      });
  }, [id]);
  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          {movie ? (
            <div className="detail-card d-flex">
              <img
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                alt={movie.title}
                className="cover"
              />
              <div className="px-4 pt-3">
                <h2>{movie.title}</h2>
                <p>{movie.original_language}</p>
                <p>{movie.vote_average}</p>
                <p>{movie.release_date}</p>
                <p>{movie.overview}</p>
              </div>
            </div>
          ) : (
            <h2>Caricamento...</h2>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
