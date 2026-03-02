import { ClassNames } from "@emotion/react";
import Footer from "./component/footer/Footer";
import Header from "./component/header/Header";
import "./index.css";
import Banner from "./component/banner/Banner";
import RowList from "./component/Rows/RowList/RowList";

function App() {
  return (
    <>
      <Header />
      <Banner />
      <RowList />
      <Footer />
    </>
  );
}

export default App;
