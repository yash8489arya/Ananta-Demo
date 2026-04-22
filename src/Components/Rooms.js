// import React from "react";

// import rooms from "../Images/delux-room.jpg.png"
// import rooms1 from "../Images/delux-room2.jpg.png"
// import rooms2 from "../Images/delux-room3.jpg.png"
// import rooms3 from "../Images/delux-room4.jpg.png"
// import rooms4 from "../Images/non-deluxroom.jpg.png"
// import rooms5 from "../Images/non-deluxroom2.jpg.png"
// import rooms6 from "../Images/non-deluxroom3.jpg.png"


// const Rooms = () => {
//   // Data array taaki code clean rahe
//   const roomData = [
//     { title: "Deluxe Room", price: "1800", size: "35m²", bed: "King Size", img: `${rooms}` },
//     { title: "Luxury Suite", price: "2500", size: "28m²", bed: "Queen Size", img: `${rooms1}` },
//     { title: "Family Room", price: "3200", size: "45m²", bed: "2 Bedrooms", img: `${rooms2}` },
//     { title: "Deluxe Room", price: "1800", size: "35m²", bed: "King Size", img: `${rooms4}` },
//     { title: "Luxury Suite", price: "2500", size: "28m²", bed: "Queen Size", img: `${rooms5}` },
//     { title: "Induvidual Room", price: "1500", size: "45m²", bed: "2 Bedrooms", img: `${rooms6}` },
//     // Aap aur bhi rooms add kar sakte ho yahan
//   ];

//   return (
//     <div id="rooms" className="container-fluid py-5" style={{ background: "white", color: "black" }}>
//       <div className="text-center mb-5">
//         <h1 style={{ letterSpacing: "8px", fontWeight: "300" }}>Booked Your Rooms</h1>
//         <p style={{ color: "#caa86a", letterSpacing: "2px", fontSize: "14px" }}>DISCOVER OUR EXCLUSIVE SPACES</p>
//         <div style={{ width: "50px", height: "1px", backgroundColor: "#caa86a", margin: "15px auto" }}></div>
//       </div>

//       {/* Horizontal Scroll Container */}
//       <div 
//         className="d-flex flex-nowrap overflow-auto px-3 pb-4" 
//         style={{ 
//           gap: "25px", 
//           scrollbarWidth: "none", // Firefox ke liye scrollbar hide
//           msOverflowStyle: "none", // IE ke liye
//           WebkitOverflowScrolling: "touch" // iOS smooth scroll
//         }}
//       >
//         {/* Is div ko hide scrollbar karne ke liye hum CSS bhi add kar sakte hain */}
//         <style>
//           {`
//             .d-flex::-webkit-scrollbar { display: none; }
//             .room-card:hover img { transform: scale(1.05); }
//             .room-card { transition: all 0.3s ease; }
//           `}
//         </style>

//         {roomData.map((room, index) => (
//           <div 
//             key={index} 
//             style={{ minWidth: "350px", maxWidth: "400px" }} // Card ki width fixed rakhi hai scroll ke liye
//           >
//             <div className="card bg-white text-white border-0 shadow-lg room-card" style={{ borderRadius: "15px", overflow: "hidden" }}>
//               <div style={{ height: "250px", overflow: "hidden" }}>
//                 <img 
//                   src={room.img} 
//                   className="card-img-top" 
//                   alt={room.title}
//                   style={{ height: "100%", width: "100%", objectFit: "cover", transition: "0.5s" }} 
//                 />
//               </div>
              
//               <div className="card-body p-4">
//                 <div className="d-flex justify-content-between align-items-center mb-2">
//                   <h5 className="m-0" style={{ fontWeight: "400" , color:"black"}}>{room.title}</h5>
//                   <span style={{ color: "#caa86a", fontWeight: "bold" }}>₹{room.price}/N</span>
//                 </div>
                
//                 <p className="small text-muted mb-4">Experience pure luxury in our well-appointed rooms.</p>
                
//                 <div className="row g-2 mb-4">
//                   <div className="col-6 small text-dark"><span style={{color:"#caa86a"}}>•</span> {room.size}</div>
//                   <div className="col-6 small text-dark"><span style={{color:"#caa86a"}}>•</span> {room.bed}</div>
//                   <div className="col-6 small text-dark"><span style={{color:"#caa86a"}}>•</span> Free WiFi</div>
//                   <div className="col-6 small text-dark"><span style={{color:"#caa86a"}}>•</span> City View</div>
//                 </div>

//                 <button 
//                   className="btn w-100" 
//                   style={{ 
//                     border: "1px solid #caa86a", 
//                     color: "#caa86a", 
//                     borderRadius: "0", 
//                     transition: "0.3s" 
//                   }}
//                   onMouseOver={(e) => { e.target.style.background="#caa86a"; e.target.style.color="black"; }}
//                   onMouseOut={(e) => { e.target.style.background="transparent"; e.target.style.color="#caa86a"; }}
//                 >
//                   Book Now
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Rooms;

// import rooms from "../Images/delux-room.jpg.png"
// import rooms1 from "../Images/delux-room2.jpg.png"
// import rooms2 from "../Images/delux-room3.jpg.png"
// import rooms3 from "../Images/delux-room4.jpg.png"
// import rooms4 from "../Images/non-deluxroom.jpg.png"
// import rooms5 from "../Images/non-deluxroom2.jpg.png"
// import rooms6 from "../Images/non-deluxroom3.jpg.png"




// import React, { useState } from "react";

// const Rooms = () => {
//   // State for Filter
//   const [filter, setFilter] = useState("All");

//   const roomData = [
//     { title: "Double Bed", price: "1500", type: "Double", img: `${rooms2}` },
//     { title: "Double Bed", price: "1500", type: "Double", img: `${rooms2}` },
//     { title: "Double Bed - Single", price: "1800", type: "Single", img: `${rooms2}` },
//     { title: "Double Bed - Single", price: "1800", type: "Single", img: `${rooms2}` },
//     { title: "Double + Double", price: "2300", type: "Combo", img: `${rooms2}` },
//     { title: "Double + Double", price: "2300", type: "Combo", img: `${rooms2}` },
//     { title: "Family Room", price: "2800", type: "Family", img: `${rooms2}` },
//     { title: "Family Room", price: "2800", type: "Family", img: `${rooms2}` },
//     { title: "Family Room", price: "2800", type: "Family", img: `${rooms2}` },
//   ];

//   // Logic: Agar 'All' hai toh starting ke 4, warna filtered list
//   const filteredRooms = filter === "All" 
//     ? roomData.slice(0, 4) 
//     : roomData.filter(room => room.type === filter);

//   return (
//     <div id="rooms" className="container-fluid py-5" style={{ background: "white", color: "black" }}>
//       <div className="text-center mb-4">
//         <h1 style={{ letterSpacing: "8px", fontWeight: "300" }}>ROOMS & SUITES</h1>
//         <div style={{ width: "50px", height: "1px", backgroundColor: "#caa86a", margin: "15px auto" }}></div>
        
//         {/* Filter Buttons */}
//         <div className="d-flex justify-content-center flex-wrap gap-2 mt-4">
//           {["All", "Double", "Single", "Combo", "Family"].map((cat) => (
//             <button 
//               key={cat}
//               onClick={() => setFilter(cat)}
//               style={{
//                 background: filter === cat ? "#caa86a" : "transparent",
//                 color: filter === cat ? "black" : "#caa86a",
//                 border: "1px solid #caa86a",
//                 padding: "8px 20px",
//                 fontSize: "12px",
//                 letterSpacing: "2px",
//                 transition: "0.3s",
//                 textTransform: "uppercase"
//               }}
//             >
//               {cat === "Combo" ? "Double + Double" : cat === "Single" ? "Double - Single" : cat}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Cards Display */}
//       <div className="container mt-5">
//         <div className="row g-4 justify-content-center">
//           {filteredRooms.map((room, index) => (
//             <div className="col-md-6 col-lg-3" key={index}>
//               <div className="card bg-white text-white border-0 shadow-lg" style={{ borderRadius: "15px", overflow: "hidden" }}>
//                 <div style={{ height: "220px", overflow: "hidden" }}>
//                   <img 
//                     src={room.img} 
//                     className="card-img-top" 
//                     alt={room.title}
//                     style={{ height: "100%", width: "100%", objectFit: "cover" }
//                      .room-card:hover img { transform: scale(1.05); }
//                       .room-card { transition: all 0.3s ease; }
                  
//                   } 
//                   />
//                 </div>
                
//                 <div className="card-body p-4">
//                   <h5 style={{ fontWeight: "400", fontSize: "18px" }}>{room.title}</h5>
//                   <p style={{ color: "#caa86a", fontWeight: "bold", fontSize: "16px" }}>₹{room.price} / Night</p>
                  
//                   <div className="small text-muted mb-3">
//                     <span className="me-2">• WiFi</span>
//                     <span className="me-2">• AC</span>
//                     <span>• Room Service</span>
//                   </div>

//                   <button 
//                     className="btn btn-sm w-100" 
//                     style={{ 
//                       border: "1px solid #caa86a", 
//                       color: "#caa86a", 
//                       borderRadius: "0"
//                     }}
//                   >
//                     BOOK NOW
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Rooms;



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

                  <button 
                    className="btn btn-sm w-100" 
                    style={{ 
                      border: "1px solid #caa86a", 
                      color: "#caa86a", 
                      borderRadius: "0",
                      fontWeight: "500",
                      transition: "0.3s"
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
                  </button>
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