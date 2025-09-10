import { useState, useEffect } from "react";
import axios from "axios";
import MoviesList from "../components/MoviesList";

const HomePage = () => {
  const getPopularMovies = () => {
    axios
      .get(`https://api.themoviedb.org/3/movie/popular?api_key=API_KEY`)
      .then((resp) => {
        setPopularMovies(resp.data.results);
      });
  };
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularSeries, setPopularSeries] = useState([]);

  useEffect(getPopularMovies, []);
  return (
    <div className="container">
      <div className="row gy-3">
        <div className="col-12">
          <h1>Boolflix</h1>
        </div>
        <div className="col-12">
          <h2>Film più popolari</h2>
        </div>
        <MoviesList movies={popularMovies} />
      </div>
    </div>
  );
};

export default HomePage;
