// import React from "react";

// const About = () => {
//   return (
//     <div id="about" className="container text-center mt-5 fs-4">
//       <h1 style={{letterSpacing:"3px",fontSize:80}}>ABOUT US</h1>
//       <p className="mt-3">
//         Welcome to Hotel Ananta Inn. We provide luxury rooms,
//         premium services and an unforgettable hospitality experience.
//         Hotel Ananta Inn has been providing exceptional hospitality for many years.
//         With our comfortable rooms, modern amenities and warm service,
//         we are committed to making every guest's stay memorable and relaxing.
//       </p>

//       <div className="row mt-5">
//         <div className="col-md-3 mb-4">
//           <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" style={{width:"50px"}} />
//           <h4 className="mt-3">5000+</h4>
//           <p>Happy Customers</p>
//         </div>
//         <div className="col-md-3 mb-4">
//           <img src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png" style={{width:"50px"}} />
//           <h4 className="mt-3">3.8 ★</h4>
//           <p>Google Rating</p>
//         </div>
//         <div className="col-md-3 mb-4">
//           <img src="https://cdn-icons-png.flaticon.com/512/992/992700.png" style={{width:"50px"}} />
//           <h4 className="mt-3">24×7</h4>
//           <p>Service Available</p>
//         </div>
//         <div className="col-md-3 mb-4">
//           <img src="https://plus.unsplash.com/premium_photo-1661963239507-7bdf41a5e66b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwaG90ZWwlMjByb29tfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000" style={{width:"50px"}} />
//           <h4 className="mt-3">6+</h4>
//           <p>Luxury Rooms</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;



// import React from "react";

// const About = () => {
//   return (
//     <div id="about" className="container-fluid py-5" style={{ backgroundColor: "#fff", color: "#222" }}>
//       <div className="container mt-5">
        
//         {/* Section 1: Introduction */}
//         <div className="text-center mb-5">
//           <h6 style={{ letterSpacing: "5px", color: "#b19470", textTransform: "uppercase" }}>Discovery</h6>
//           <h1 style={{ letterSpacing: "8px", fontSize: "clamp(40px, 5vw, 70px)", fontWeight: "300", margin: "20px 0" }}>
//             ANANTA INN
//           </h1>
//           <div style={{ width: "50px", height: "1px", backgroundColor: "#b19470", margin: "0 auto" }}></div>
//         </div>

//         {/* Section 2: Split Content (Image + Text) */}
//         <div className="row align-items-center mb-5">
//           <div className="col-lg-6 p-0">
//             <img 
//               src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000" 
//               alt="Luxury Interior" 
//               style={{ width: "100%", height: "500px", objectFit: "cover" }}
//             />
//           </div>
//           <div className="col-lg-6 p-5" style={{ backgroundColor: "#f9f6f2", height: "500px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
//             <h2 style={{ fontWeight: "300", marginBottom: "30px" }}>The Art of Hospitality</h2>
//             <p style={{ fontSize: "17px", lineHeight: "1.9", color: "#555", fontWeight: "300" }}>
//               Founded on the principles of elegance and comfort, Hotel Ananta Inn is more than just a stay—it's an experience. 
//               Located in the heart of the Pink City, we offer a sanctuary where traditional Rajasthani warmth meets 
//               contemporary world-class luxury.
//             </p>
//             <p style={{ fontSize: "17px", lineHeight: "1.9", color: "#555", fontWeight: "300" }}>
//               Every corner of our inn tells a story of meticulous detail, from hand-picked linens to our signature 
//               concierge services.
//             </p>
//           </div>
//         </div>

//         {/* Section 3: Premium Features Grid (No Icons, just Text & Border) */}
//         <div className="row text-center mt-5">
//           <div className="col-md-4 mb-4">
//             <div style={{ padding: "40px", borderRight: "1px solid #eee" }}>
//               <h5 style={{ letterSpacing: "3px", textTransform: "uppercase", fontSize: "14px", color: "#b19470" }}>Refined</h5>
//               <h3 style={{ fontWeight: "300", marginTop: "10px" }}>Luxury Suites</h3>
//               <p style={{ fontSize: "14px", color: "#888", marginTop: "15px" }}>Designed for the ultimate relaxation with panoramic city views.</p>
//             </div>
//           </div>
//           <div className="col-md-4 mb-4">
//             <div style={{ padding: "40px", borderRight: "1px solid #eee" }}>
//               <h5 style={{ letterSpacing: "3px", textTransform: "uppercase", fontSize: "14px", color: "#b19470" }}>Authentic</h5>
//               <h3 style={{ fontWeight: "300", marginTop: "10px" }}>Fine Dining</h3>
//               <p style={{ fontSize: "14px", color: "#888", marginTop: "15px" }}>A culinary journey through local spices and international flavors.</p>
//             </div>
//           </div>
//           <div className="col-md-4 mb-4">
//             <div style={{ padding: "40px" }}>
//               <h5 style={{ letterSpacing: "3px", textTransform: "uppercase", fontSize: "14px", color: "#b19470" }}>Personalized</h5>
//               <h3 style={{ fontWeight: "300", marginTop: "10px" }}>Guest Service</h3>
//               <p style={{ fontSize: "14px", color: "#888", marginTop: "15px" }}>Round-the-clock attention to ensure your stay is effortless.</p>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default About;





import React from "react";
import banqeuthall from "../Images/banquet.jpg.png"
import openterace from "../Images/terace2.jpg.png"
import waitinghall from "../Images/waitinghall.jpg.png"
import reception from "../Images/reception.jpg.png"

const About = () => {
  // Aap yahan apni images ke path update kar sakte hain
  const hotelFeatures = [
    { title: "Grand Banquet Hall", img: `${banqeuthall}`, desc: "Perfect for  corporate events." },
    { title: "Open Terrace", img: `${openterace}`, desc: "Experience the Jaipur skyline under the stars." },
    { title: "Waiting Lounge", img: `${waitinghall}`, desc: "A cozy space designed for your comfort." },
    { title: "Royal Reception", img: `${reception}`, desc: "Welcoming you with traditional Rajasthani warmth." }
  ];

  return (
    <div id="about" className="container-fluid py-5" style={{ backgroundColor: "white" }}>
      <div className="container mt-6">
        
        {/* Header Section */}
        <div className="text-center mb-5">
          <h1 style={{ letterSpacing: "10px", fontWeight: "300", color: "#1a1a1a" }}>THE INN EXPERIENCE</h1>
          <p style={{ color: "#b19470", letterSpacing: "3px", textTransform: "uppercase", fontSize: "14px" }}>
            Luxury in every corner
          </p>
          <div style={{ width: "40px", height: "2px", backgroundColor: "#b19470", margin: "20px auto" }}></div>
        </div>

        {/* Premium Image Cards Grid */}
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
                {/* Background Image */}
                <img 
                  src={item.img} 
                  alt={item.title} 
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover",
                    transition: "transform 0.6s ease"
                  }} 
                  onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                  onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                />

                {/* Overlay Text */}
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

        {/* Brief Text Description Below Cards */}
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