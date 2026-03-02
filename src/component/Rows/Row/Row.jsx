import { useEffect, useState } from "react";
import Tmdb from "../../../utils/Tmdb";
import MoviesTrailer from "movie-trailer";
import ReactYoutube from "react-youtube";
import "./row.css";
function Row({ title, fetchurl, isLargeRow }) {
  const baseUrl = "https://image.tmdb.org/t/p/original";

  const [movies, setmovies] = useState([]);
  const [trailer1, setTrailer] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const req = await Tmdb.get(fetchurl);
        setmovies(req.data.results);
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    })();
  }, [fetchurl]);

  const opts = {
    height: "400",
    width: "100%",
    playerVars: {
      autoplay: 1,
    },
  };

  function handleClick(movie) {
    if (trailer1) {
      setTrailer(null);
    } else {
      MoviesTrailer(movie?.title || movie?.name || movie?.original_name)
        .then((url) => {
          if (!url) return;

          const urlparams = new URLSearchParams(new URL(url).search);
          const videoId = urlparams.get("v");

          if (videoId) {
            setTrailer(videoId);
          }
        })
        .catch((error) => console.log("Trailer not found:", error));
    }
  }

  return (
    <>
      <div>
        <h4>
          <b>{title}</b>
        </h4>
      </div>
      <div className="row_posters">
        {movies?.map((movie) => {
          return (
            <img
              key={movie.id}
              src={`${baseUrl}${isLargeRow ? movie?.poster_path : movie?.backdrop_path}`}
              alt={movie.name || movie.title || movie.original_name}
              className={`row_poster ${isLargeRow ? "row_posterLarge" : ""}`}
              onClick={() => handleClick(movie)}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          );
        })}
      </div>
      <div>
        {trailer1 && <ReactYoutube videoId={trailer1} opts={opts} />}
      </div>
    </>
  );
}

export default Row;
