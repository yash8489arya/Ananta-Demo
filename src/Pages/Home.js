import React from 'react'


import Navbar from "../Components/Navbar";
import Hero from '../Components/Hero';
import About from "../Components/About";
import Rooms from "../Components/Rooms";
import Places from "../Components/Places";
import Amenities from "../Components/Amenities";
import Footer from "../Components/Footer";





const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero/>
      <About />
      <Rooms />
      <Places />
      <Amenities />
      
      <Footer />
      
    </div>
  )
}

export default Home;