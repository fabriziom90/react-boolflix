import React from "react";
import { NavLink } from "react-router-dom";
import { useSearch } from "../contexts/SearchContext";

const Header = () => {
  const { search, setSearch, setIsSearching } = useSearch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSearching(true);
  };

  return (
    <header className="py-3">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <h2 className="text-red">Boolflix</h2>
              <div className="d-flex align-items-center">
                <ul className="list-unstyled d-flex mb-0" id="menu">
                  <li className="me-2">
                    <NavLink to="/">Homepage</NavLink>
                  </li>
                  <li className="me-2">
                    <NavLink to="/movies">Movies</NavLink>
                  </li>
                  <li className="me-2">
                    <NavLink to="/Series">Series</NavLink>
                  </li>
                </ul>
                <form
                  className="d-flex"
                  id="search-form"
                  onSubmit={handleSubmit}
                >
                  <input
                    type="text"
                    placeholder="Cerca..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <button className="btn-search">Cerca</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
