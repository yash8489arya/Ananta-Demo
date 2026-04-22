import React from "react";

import terraceImg from "../Images/terace.jpg.png"; 

const Home = () => {
  return (
    <div
      id="home"
      style={{
    
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${terraceImg})`,
        
        height: "100vh", // "500px" ki jagah poorii screen use karein premium feel ke liye
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        textAlign: "center"
      }}
    >
      <div style={{ padding: "20px" }}> {/* Text ke liye thoda space */}
        <h1 
          style={{ 
            fontSize: "60px", // Size thoda badhaya hai
            letterSpacing: "10px", // Spacing zyada premium lagti hai
            textTransform: "uppercase",
            fontWeight: "bold",
            margin: "0 0 10px 0" // Text ke beech mein gap
          }}
        >
          Welcome to Ananta Inn 
        </h1>
        <p 
          style={{ 
            fontSize: "22px", 
            letterSpacing: "3px",
            textTransform: "uppercase",
            fontWeight: "300", // Thoda patla font description ke liye
            opacity: "0.9" // Pure white se thoda kam dim takki h1 par focus rahe
          }}
        >
          Luxury hotel experience
        </p>
      </div>
    </div>
  );
};

export default Home;