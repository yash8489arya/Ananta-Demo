import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Rooms from "./Pages/Rooms";
import GallerySection from "./Pages/GallerySection";
import ContactModal from "./Components/ContactModal";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/gallery" element={<GallerySection />} />
      </Routes>
      <ContactModal />
      
      <style>{`
        html{
          scroll-behavior:smooth;
        }
        .room-card{
          overflow:hidden;
        }
        .room-img{
          transition:0.5s;
          height:250px;
          object-fit:cover;
        }
        .room-card:hover .room-img{
          transform:scale(1.1);
        }
      `}</style>
    </BrowserRouter>
  );
}

export default App;