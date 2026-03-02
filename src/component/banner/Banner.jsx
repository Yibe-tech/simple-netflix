import Tmdb from "../../utils/Tmdb";
import Request from "../../utils/Request";
import { useEffect, useState } from "react";
import "./banner.css";

function Banner() {
  const [movie, setmovie] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await Tmdb.get(Request.fetchNetflixOriginals);

        setmovie(
          res.data.results[Math.floor(Math.random() * res.data.results.length)],
        );
      } catch {
        (error) => {
          console.error(error);
        };
      }
    })();
  }, []);

  function dotDot(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }
  //   const imageUrl = `https://image.tmdb.org/t/p/original${movie.poster_path}`;
  //   const imageUrl1 = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  // console.log(movie);
  return (
    <>
      <div
        className="banner"
        style={{
          backgroundSize: "cover",
          backgroundImage: `url("https://image.tmdb.org/t/p/original${movie?.backdrop_path}")`,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="banner_container">
          <h1 className="banner_title">
            {movie?.title || movie?.name || movie?.original_name}
          </h1>
          <div>
            <button className="banner_button play_button">Play</button>
            <button className="banner_button myList_button">My List</button>
          </div>
          <p className="banner_description">{dotDot(movie.overview, 150)}</p>
        </div>
        <div className="banner_fadeBottom" />
      </div>

      {/* <img src={imageUrl} alt={movie.title} /> */}
      {/* <img src={imageUrl1} alt={movie.title} /> */}
    </>
  );
}

export default Banner;
