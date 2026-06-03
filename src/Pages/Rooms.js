import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';


import rooms from "../Images/delux-room.jpg.png"
import rooms1 from "../Images/delux-room2.jpg.png"
import rooms2 from "../Images/delux-room3.jpg.png"
import rooms3 from "../Images/delux-room4.jpg.png"
import rooms4 from "../Images/non-deluxroom.jpg.png"
import rooms5 from "../Images/non-deluxroom2.jpg.png"
import rooms6 from "../Images/non-deluxroom3.jpg.png"
import Tripplebed1 from "../Images/tripplebed.jpg.png"

export const roomsData = [
  {
    id: 1,
    type: "double-bed",
    name: "Royal Heritage Double",
    price: 1500,
    image: rooms,
    features: "King Size Bed • City View • Premium Decor"
  },
  {
    id: 2,
    type: "double-bed",
    name: "Royal Heritage Double",
    price: 1500,
    image: rooms1,
    features: "King Size Bed • City View • Premium Decor"
  },
  {
    id: 3,
    type: "double-bed",
    name: "Royal Heritage Double",
    price: 1500,
    image: rooms2,
    features: "King Size Bed • City View • Premium Decor"
  },
  {
    id: 4,
    type: "double-bed",
    name: "Royal Heritage Double",
    price: 1500,
    image: rooms3,
    features: "King Size Bed • City View • Premium Decor"
  },
  {
    id: 5,
    type: "double-bed",
    name: "Royal Heritage Double",
    price: 1500,
    image: rooms4,
    features: "King Size Bed • City View • Premium Decor"
  },
  {
    id: 6,
    type: "double+single",
    name: "Classic Triple Suite",
    price: 1800,
    image: rooms5,
    features: "1 Double + 1 Single • Garden View • Wifi"
  },
  {
    id: 7,
    type: "double+double",
    name: "Premium Quad Retreat",
    price: 2300,
    image: rooms6,
    features: "Two Double Beds • Extra Space • Balcony"
  },
  {
    id: 8,
    type: "family-room",
    name: "Ananta Grand Family",
    price: 2800,
    image: Tripplebed1,
    features: "Interconnecting Rooms • Luxury Bath • 5+ Guests"
  }
];

const filterButtons = [
  { name: "All Suites", value: "all" },
  { name: "Double Bed", value: "double-bed" },
  { name: "Double + Single", value: "double+single" },
  { name: "Double + Double", value: "double+double" },
  { name: "Family Room", value: "family-room" }
];

const Rooms = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredRooms = selectedFilter === "all"
    ? roomsData
    : roomsData.filter(room => room.type === selectedFilter);

  return (
    <><Helmet>
      <title>Our Luxury Rooms | Anantha Inn</title>
      <meta name="description" content="Explore our deluxe and luxury rooms. Enjoy a comfortable stay with modern amenities." />
        
      {/* Open Graph Tags */}
      <meta property="og:title" content="Our Luxury Rooms | Anantha Inn" />
      <meta property="og:description" content="Explore our deluxe and luxury rooms. Enjoy a comfortable stay with modern amenities." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.ananthainn.com/rooms" />
      <meta property="og:image" content="https://www.ananthainn.com/logo192.png" />
    </Helmet>
      <div style={{ backgroundColor: "#fff" }}>
        <Navbar />

        <main className="py-5 mt-4">
          <div className="container">

            <div className="text-center mb-5">
              <h6 className="text-uppercase mb-2" style={{ color: "#c5a059", letterSpacing: "4px", fontSize: "13px" }}>
                Our Accommodation
              </h6>
              <h2 className="display-4 fw-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a1a" }}>
                Luxury <span style={{ color: "#c5a059", fontStyle: "italic" }}>Living</span>
              </h2>
              <div style={{ width: "60px", height: "2px", backgroundColor: "#c5a059", margin: "20px auto" }}></div>
            </div>

            <div className="d-flex flex-wrap gap-3 justify-content-center mb-5">
              {filterButtons.map((btn, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedFilter(btn.value)}
                  className="btn"
                  style={{
                    fontSize: '12px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    borderRadius: "0",
                    padding: "10px 25px",
                    borderBottom: selectedFilter === btn.value ? "2px solid #c5a059" : "2px solid transparent",
                    color: selectedFilter === btn.value ? "#c5a059" : "#888",
                    backgroundColor: "transparent",
                    fontWeight: "600",
                    transition: "0.3s"
                  }}
                >
                  {btn.name}
                </button>
              ))}
            </div>

            <div className="row g-5">
              {filteredRooms.map((room) => (
                <div key={room.id} className="col-lg-4 col-md-6">
                  <div className="room-card-premium shadow-lg border-0 h-100 position-relative">

                    <div style={{
                      position: "absolute",
                      top: "20px",
                      left: "20px",
                      backgroundColor: "rgba(255,255,255,0.9)",
                      padding: "5px 15px",
                      zIndex: 2,
                      fontSize: "14px",
                      fontWeight: "bold",
                      color: "#c5a059",
                      boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
                    }}>
                      ₹{room.price} <small className="text-muted" style={{ fontSize: "10px" }}>/ NIGHT</small>
                    </div>

                    <div className="overflow-hidden position-relative" style={{ height: "350px" }}>
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-100 h-100 room-img"
                        loading="lazy"
                        style={{ objectFit: "cover", transition: "0.8s" }} />
                    </div>

                    <div className="p-4 text-center bg-white">
                      <h4 className="fw-bold mb-2" style={{ fontFamily: "serif", letterSpacing: "1px" }}>{room.name}</h4>
                      <p className="text-muted small mb-4" style={{ letterSpacing: "1px" }}>{room.features}</p>

                      <Link
                        to={`/rooms/${room.id}`}
                        className="btn btn-dark w-100 mb-2"
                        style={{ borderRadius: "0", fontWeight: "500", letterSpacing: "1px" }}
                      >
                        VIEW DETAILS
                      </Link>

                      <a
                        href={`https://wa.me/918130810918?text=${encodeURIComponent(`Dear Reservations Team,\n\nI am interested in booking the *${room.name}* (${room.features}).\n\n*Price:* ₹${room.price}/night\n\nPlease let me know the availability and the next steps to confirm my booking.\n\nThank you!`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-book-now text-uppercase text-decoration-none w-100 d-inline-block"
                      >
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        <Footer />

        <style>{`
        .room-card-premium {
          transition: all 0.4s ease;
          background: #fff;
        }
        .room-card-premium:hover {
          transform: translateY(-15px);
        }
        .room-card-premium:hover .room-img {
          transform: scale(1.1);
        }
        .btn-book-now {
          background-color: #1a1a1a;
          color: #fff;
          border: none;
          padding: 12px 35px;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: bold;
          transition: 0.3s;
          position: relative;
        }
        .btn-book-now:hover {
          background-color: #c5a059;
          letter-spacing: 4px;
        }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&display=swap');
      `}</style>
      </div></>
  );
};

export default Rooms;