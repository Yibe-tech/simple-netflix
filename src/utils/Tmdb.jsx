import axios from "axios";

const Tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export default Tmdb;
