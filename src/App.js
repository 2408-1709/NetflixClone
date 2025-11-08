import React from "react";
import "../src/css/App.css"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import { NavbarNf } from "./Movies/navbarNf";
import { BannerSlider } from "./Movies/BannerSlider";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { Collection } from "./Movies/collection";
import { MoviesCollection } from "./Movies/MovieCollection";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<NavbarNf/>}/>
          <Route path="/BannerSlider" element={<BannerSlider/>}/>
          <Route path="/coll" element={<Collection/>}/>
          <Route path="./MoviesCollection" element={<MoviesCollection/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
