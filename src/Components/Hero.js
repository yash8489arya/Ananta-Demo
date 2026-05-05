import React from "react";

import terraceImg from "../Images/terace.jpg.png"; 

const Hero = () => {
  return (
    <div
      id="home"
      style={{
    
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${terraceImg})`,
        
        height: "100vh", 
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        textAlign: "center"
      }}
    >
      <div style={{ padding: "20px" }}> 
        <h1 
          style={{ 
            fontSize: "60px", 
            letterSpacing: "10px", 
            textTransform: "uppercase",
            fontWeight: "bold",
            margin: "0 0 10px 0" 
          }}
        >
          Welcome to Ananta Inn 
        </h1>
        <p 
          style={{ 
            fontSize: "22px", 
            letterSpacing: "3px",
            textTransform: "uppercase",
            fontWeight: "300", 
            opacity: "0.9" 
          }}
        >
          Luxury hotel experience
        </p>
      </div>
    </div>
  );
};

export default Hero;