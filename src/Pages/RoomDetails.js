import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { roomsData } from './Rooms'; // Yahan humne data import kar liya

const RoomDetails = () => {
  const { id } = useParams();
  
  // URL ki ID ke hisaab se sahi room dhundhna
  const room = roomsData.find((r) => r.id.toString() === id);

  // Agar galti se galat ID daal di, toh error dikhayenge
  if (!room) {
    return (
      <div className="text-center py-5 mt-5">
        <h2>Room Not Found</h2>
        <Link to="/rooms" className="btn btn-dark mt-3">Back to Rooms</Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      
      <main className="container py-5 mt-5">
        <div className="row mt-4">
          {/* Left Side: Photo */}
          <div className="col-md-6 mb-4">
            <img 
              src={room.image} 
              alt={room.name} 
              className="img-fluid rounded shadow-lg" 
              style={{ width: "100%", height: "400px", objectFit: "cover" }} 
            />
          </div>

          {/* Right Side: Details */}
          <div className="col-md-6">
            <h6 style={{ color: "#c5a059", letterSpacing: "2px" }}>HOTEL ANANTA INN</h6>
            <h1 className="fw-bold mb-3">{room.name}</h1>
            <h3 className="mb-4" style={{ color: "#1a1a1a" }}>₹{room.price} <span style={{fontSize:"14px", color:"#888"}}>/ Night</span></h3>
            
            <p className="text-muted" style={{ lineHeight: "1.8" }}>
              Experience luxury and comfort in our {room.name}. This room comes with {room.features}. Perfect for a relaxing stay in the heart of the city.
            </p>

            <ul className="list-unstyled mt-4 mb-4 text-muted">
              <li className="mb-2">✓ Free High-Speed WiFi</li>
              <li className="mb-2">✓ Air Conditioning</li>
              <li className="mb-2">✓ 24/7 Room Service</li>
              <li className="mb-2">✓ Daily Housekeeping</li>
            </ul>
            
            <a 
              href={`https://wa.me/918130810918?text=${encodeURIComponent(`Dear Reservations Team,\n\nI am interested in booking the *${room.name}*.\n\nPlease let me know the availability.\n\nThank you!`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark px-5 py-3 text-uppercase"
              style={{ letterSpacing: "1px", backgroundColor: "#c5a059", border: "none" }}
            >
              Book This Room
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default RoomDetails;
