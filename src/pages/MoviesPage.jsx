import { useSearch } from "../contexts/SearchContext";
import { useEffect, useState } from "react";
import axios from "axios";

import MoviesList from "../components/MoviesList";

const MoviesPage = () => {
  const { search, isSearching, setIsSearching } = useSearch();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (isSearching) {
      axios
        .get(
          `https://api.themoviedb.org/3/search/movie?api_key=API_KEY&query=${search}`
        )
        .then((resp) => {
          setMovies(resp.data.results);
          setIsSearching(false);
        });
    }
  }, [isSearching]);

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/popular?api_key=API_KEY`)
      .then((resp) => {
        setMovies(resp.data.results);
      });
  }, []);

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <h1>Movies</h1>
        </div>
        <MoviesList movies={movies} />
      </div>
    </div>
  );
};

export default MoviesPage;
