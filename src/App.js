import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import React from "react";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Rooms from "./Components/Rooms";
import Amenities from "./Components/Amenities";
import Footer from "./Components/Footer";
import ContactModal from "./Components/ContactModal";

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <Rooms />
      <Amenities />
      <Footer />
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
    </div>
  );
}

export default App;