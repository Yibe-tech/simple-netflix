import requests from "../../../utils/Request";
import Row from "../Row/Row";

function RowList() {
  return (
    <>
      <Row
        title={"Netflix Originals"}
        fetchurl={requests.fetchNetflixOriginals}
        isLargeRow={true}
      />
      <Row fetchurl={requests.fetchTrending} title={"Trending"} />
      <Row fetchurl={requests.fetchTopRatedMovies} title={"Top Rated Movies"} />
      <Row fetchurl={requests.fetchDocumentaries} title={"Documentaries"} />
      <Row fetchurl={requests.fetchComedyMovies} title={"Comedy Movies"} />
      <Row fetchurl={requests.fetchRomanceMovies} title={"Romance Movies"} />
      <Row fetchurl={requests.fetchActionMovies} title={"ActionMovies"} />
      <Row fetchurl={requests.fetchHorrorMovies} title={"HorrorMovies"} />
      <Row fetchurl={requests.fetchTvShow} title={"Tv Show"} />
    </>
  );
}

export default RowList;
