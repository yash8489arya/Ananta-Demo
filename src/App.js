import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Rooms from "./Pages/Rooms";
import GallerySection from "./Pages/GallerySection";
import Contact from "./Pages/Contact";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/gallery" element={<GallerySection />} />
        <Route path = "/contact" element={<Contact />} />
      </Routes>
      {/* <Contact/> */}
      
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
        /* Navbar responsiveness */
        @media (max-width: 991px) {
          .navbar {
            padding-left: 15px;
            padding-right: 15px;
          }
          .navbar-brand img {
            width: 30px;
          }
          .navbar-brand div {
            font-size: 14px;
          }
          .navbar-nav .nav-item {
            text-align: center;
            margin-bottom: 10px;
          }
          .navbar-nav .nav-item .btn {
            width: 100%;
            margin-top: 10px;
          }
        }
        @media (max-width: 576px) {
          .navbar-brand div {
            font-size: 12px;
          }
          .navbar-toggler {
            border: none;
            padding: 0.25rem 0.5rem;
          }
        }
      `}</style>
    </BrowserRouter>
  );
}

export default App;