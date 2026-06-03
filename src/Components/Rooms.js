import rooms from "../Images/delux-room.jpg.png"
import rooms1 from "../Images/delux-room2.jpg.png"
import rooms2 from "../Images/delux-room3.jpg.png"
import rooms3 from "../Images/delux-room4.jpg.png"
import rooms4 from "../Images/non-deluxroom.jpg.png"
import rooms5 from "../Images/non-deluxroom2.jpg.png"
import rooms6 from "../Images/non-deluxroom3.jpg.png"
import Tripplebed1 from "../Images/tripplebed.jpg.png"

import React, { useState } from "react";

const Rooms = () => {
  const [filter, setFilter] = useState("All");

  const roomData = [
    { title: "Double Bed", price: "1500", type: "Double", img: rooms },
    { title: "Double Bed", price: "1500", type: "Double", img: rooms1 },
    { title: "Double Bed - Single", price: "1800", type: "Single", img: rooms2 },
    { title: "Double Bed - Single", price: "1800", type: "Single", img: rooms3 },
    { title: "Double + Double", price: "2300", type: "Combo", img: rooms4 },
    { title: "Double + Double", price: "2300", type: "Combo", img: rooms5 },
    { title: "Family Room", price: "2800", type: "Family", img: Tripplebed1 },
    { title: "Family Room", price: "2800", type: "Family", img: rooms },
    { title: "Family Room", price: "2800", type: "Family", img: rooms1 },
  ];

  const filteredRooms = filter === "All" 
    ? roomData.slice(0, 4) 
    : roomData.filter(room => room.type === filter);

  return (
    <div id="rooms" className="container-fluid py-5" style={{ background: "white", color: "black" }}>
      <div className="text-center mb-4">
        <h1 style={{ letterSpacing: "8px", fontWeight: "300" }}>ROOMS & SUITES</h1>
        <div style={{ width: "50px", height: "1px", backgroundColor: "#caa86a", margin: "15px auto" }}></div>
        
        <div className="d-flex justify-content-center flex-wrap gap-2 mt-4">
          {["All", "Double", "Single", "Combo", "Family"].map((cat) => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                background: filter === cat ? "#caa86a" : "transparent",
                color: filter === cat ? "black" : "#caa86a",
                border: "1px solid #caa86a",
                padding: "8px 20px",
                fontSize: "12px",
                letterSpacing: "2px",
                transition: "0.3s",
                textTransform: "uppercase",
                cursor: "pointer"
              }}
            >
              {cat === "Combo" ? "Double + Double" : cat === "Single" ? "Double - Single" : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="container mt-5">
        <div className="row g-4 justify-content-center">
          {filteredRooms.map((room, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div 
                className="card bg-white border-0 shadow-lg" 
                style={{ borderRadius: "15px", overflow: "hidden", transition: "all 0.3s ease" }}
              >
                {/* Image Container with Zoom Effect */}
                <div style={{ height: "220px", overflow: "hidden" }}>
                  <img 
                    src={room.img} 
                    className="card-img-top" 
                    alt={room.title}
                    loading="lazy"
                    style={{ 
                        height: "100%", 
                        width: "100%", 
                        objectFit: "cover", 
                        transition: "transform 0.5s ease" 
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                    onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                  />
                </div>
                
                <div className="card-body p-4 text-center">
                  <h5 style={{ fontWeight: "500", fontSize: "18px", color: "#333" }}>{room.title}</h5>
                  <p style={{ color: "#caa86a", fontWeight: "bold", fontSize: "16px" }}>₹{room.price} / Night</p>
                  
                  <div className="small text-muted mb-3 d-flex justify-content-center gap-2">
                    <span>• WiFi</span>
                    <span>• AC</span>
                    <span>• Service</span>
                  </div>

      <a 
        href={`https://wa.me/918130810918?text=${encodeURIComponent(
          `Dear Reservations Team,\n\nI would like to request a booking for the room.Please let me know the availability for my stay. Thank you!`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-sm w-100" 
        style={{ 
          border: "1px solid #caa86a", 
          color: "#caa86a", 
          borderRadius: "0",
          fontWeight: "500",
          transition: "0.3s",
          display: "block",      // Ensures it fills the width like a button
          textDecoration: "none" // Removes the default link underline
        }}
        onMouseEnter={(e) => {
            e.target.style.background = "#caa86a";
            e.target.style.color = "white";
        }}
        onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#caa86a";
        }}
      >
        BOOK NOW
      </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rooms;