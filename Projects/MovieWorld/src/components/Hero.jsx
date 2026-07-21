import React from "react";
import { MovieCard } from "./MovieCard";

export const Hero = () => {
  const movieStyle = {
    backgroundImage: `url(
      https://www.omdbapi.com/src/poster.jpg)`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    height: "60vh",
  };
  return (
    <div>
      <nav className=" py-3 fixed-top ">
        <h2 className="container text-danger">BingeList</h2>
      </nav>
      <div>
        <div
          className="hero d-flex justify-content-center align-items-center text-light"
          style={movieStyle}
        >
          <div className="hero-content">
            <div className="form-center">
              <div className="text-center">
                <h1>Search Millions of Movies</h1>
                <p>Find More details about the movies before binging them...</p>
              </div>
            </div>
            <div className="input-group my-5">
              <input
                type="text"
                className="form-control"
                placeholder="Recipient's username"
                aria-label="Recipient's username"
                aria-describedby="button-addon2"
              />
              <div className="input-group-append mx-2">
                <button className="btn btn-outline-danger" type="button">
                  Button
                </button>
              </div>
            </div>
            <div className="movie-card-display">
              <MovieCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
