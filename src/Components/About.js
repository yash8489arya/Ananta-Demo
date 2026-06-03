import React from "react";
import banqeuthall from "../Images/banquet.jpg.png"
import openterace from "../Images/terace2.jpg.png"
import waitinghall from "../Images/waitinghall.jpg.png"
import reception from "../Images/reception.jpg.png"

const About = () => {

  const hotelFeatures = [
    { title: "Grand Banquet Hall", img: `${banqeuthall}`, desc: "Perfect for  corporate events." },
    { title: "Open Terrace", img: `${openterace}`, desc: "Experience the Jaipur skyline under the stars." },
    { title: "Waiting Lounge", img: `${waitinghall}`, desc: "A cozy space designed for your comfort." },
    { title: "Royal Reception", img: `${reception}`, desc: "Welcoming you with traditional Rajasthani warmth." }
  ];

  return (
    <div id="about" className="container-fluid py-5" style={{ backgroundColor: "white" }}>
      <div className="container mt-6">
        
       
        <div className="text-center mb-5">
          <h1 style={{ letterSpacing: "10px", fontWeight: "300", color: "#1a1a1a" }}>THE INN EXPERIENCE</h1>
          <p style={{ color: "#b19470", letterSpacing: "3px", textTransform: "uppercase", fontSize: "14px" }}>
            Luxury in every corner
          </p>
          <div style={{ width: "40px", height: "2px", backgroundColor: "#b19470", margin: "20px auto" }}></div>
        </div>

       
        <div className="row g-4">
          {hotelFeatures.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div 
                className="card-container" 
                style={{ 
                  position: "relative", 
                  overflow: "hidden", 
                  borderRadius: "15px",
                  height: "400px",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                  cursor: "pointer"
                }}
              >
            
                <img 
                  src={item.img} 
                  alt={item.title} 
                  loading="lazy"
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover",
                    transition: "transform 0.6s ease"
                  }} 
                  onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                  onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                />

              
                <div style={{
                  position: "absolute",
                  bottom: "0",
                  left: "0",
                  width: "100%",
                  padding: "25px",
                  background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
                  color: "white"
                }}>
                  <h4 style={{ fontWeight: "400", fontSize: "20px", marginBottom: "5px" }}>{item.title}</h4>
                  <p style={{ fontSize: "13px", opacity: "0.8", fontWeight: "300", margin: "0" }}>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5 pt-4 justify-content-center">
          <div className="col-lg-8 text-center">
            <p style={{ fontSize: "18px", color: "#666", lineHeight: "1.8", fontStyle: "italic" }}>
              "Whether it's a peaceful evening on our terrace or a grand celebration in our banquet hall, 
              Ananta Inn is dedicated to making every moment special."
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;