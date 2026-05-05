// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// // import navbarBanner from "../Images/Outside.jpg.png"; // Iski ab zaroorat nahi hai

// const Navbar = () => {
//   const location = useLocation();

//   const isActive = (path) => {
//     return location.pathname === path || (path === "/home" && location.pathname === "/");
//   };

//   return (
//     <>
//       <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 px-lg-5 py-3">
//         <Link className="navbar-brand fw-bold d-flex align-items-center" style={{ letterSpacing: "2px" }} to="/">
//           <img 
//             src="https://cdn-icons-png.flaticon.com/512/235/235889.png"
//             alt="hotel logo"
//             style={{width:"35px", marginRight:"10px"}}
//           />
//           <div>
//             <div className="text-muted">HOTEL ANANTA INN</div>
//           </div>
//         </Link>
        
//         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
//           <ul className="navbar-nav">
//             <li className="nav-item px-2">
//               <Link className={`nav-link ${isActive("/home") || isActive("/") ? "active-link" : "text-muted"}`} to="/">HOME</Link>
//             </li>
//             <li className="nav-item px-2">
//               <Link className={`nav-link ${isActive("/about") ? "active-link" : "text-muted"}`} to="/about">ABOUT</Link>
//             </li>
//             <li className="nav-item px-2">
//               <Link className={`nav-link ${isActive("/rooms") ? "active-link" : "text-muted"}`} to="/rooms">ROOMS</Link>
//             </li>
//             <li className="nav-item px-2">
//               <Link className={`nav-link ${isActive("/gallery") ? "active-link" : "text-muted"}`} to="/gallery">GALLERY</Link>
//             </li>
//             <li className="nav-item px-2">
//               <Link 
//                 className={`nav-link ${isActive("/contact") ? "active-link" : "text-muted"}`}
//                 to="/contact"
//               >
//                 CONTACT
//               </Link>
//             </li>
//             {/* Mobile View Book Now Button */}
//             <li className="nav-item px-2 d-lg-none">
//                  <a 
//                     href={`https://wa.me/918130810918?text=${encodeURIComponent(`Hello, I would like to book the room at night. Please provide more details. `)}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="btn-book-now text-uppercase text-decoration-none d-inline-block"
//                     >
//                       Book Now
//                     </a>
//             </li>
//           </ul>
//         </div>

        
//         <Link to="/rooms" className="btn px-4 custom-btn d-none d-lg-inline-flex ms-auto">
//           Book Now
//         </Link>
//       </nav>

      
//     </>
//   );
// };

// export default Navbar;


import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || (path === "/home" && location.pathname === "/");
  };

  // Professional WhatsApp Message
  const whatsappMsg = encodeURIComponent(
    "Dear Reservations Team,\n\nI would like to request a booking at Hotel Ananta Inn. Please provide details regarding room availability and rates.\n\nThank you!"
  );

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 px-lg-5 py-3">
        <Link className="navbar-brand fw-bold d-flex align-items-center" style={{ letterSpacing: "2px" }} to="/">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/235/235889.png"
            alt="hotel logo"
            style={{width:"35px", marginRight:"10px"}}
          />
          <div>
            <div className="text-muted" style={{ fontSize: '14px' }}>HOTEL ANANTA INN</div>
          </div>
        </Link>
        
        <button className="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* text-center and mt-3 added for mobile view alignment */}
          <ul className="navbar-nav mx-auto text-center mt-3 mt-lg-0">
            <li className="nav-item py-2 py-lg-0 px-lg-2">
              <Link className={`nav-link ${isActive("/") ? "active-link" : "text-muted"}`} to="/">HOME</Link>
            </li>
            <li className="nav-item py-2 py-lg-0 px-lg-2">
              <Link className={`nav-link ${isActive("/about") ? "active-link" : "text-muted"}`} to="/about">ABOUT</Link>
            </li>
            <li className="nav-item py-2 py-lg-0 px-lg-2">
              <Link className={`nav-link ${isActive("/rooms") ? "active-link" : "text-muted"}`} to="/rooms">ROOMS</Link>
            </li>
            <li className="nav-item py-2 py-lg-0 px-lg-2">
              <Link className={`nav-link ${isActive("/gallery") ? "active-link" : "text-muted"}`} to="/gallery">GALLERY</Link>
            </li>
            <li className="nav-item py-2 py-lg-0 px-lg-2">
              <Link className={`nav-link ${isActive("/contact") ? "active-link" : "text-muted"}`} to="/contact">CONTACT</Link>
            </li>
            
            {/* Mobile View Book Now Button (Black Background) */}
            <li className="nav-item d-lg-none mt-4">
                 <a 
                    href={`https://wa.me/918130810918?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-book-btn"
                  >
                    BOOK NOW
                  </a>
            </li>
          </ul>
        </div>

        {/* Desktop View Button */}
        <Link to="/rooms" className="btn px-4 custom-btn d-none d-lg-inline-flex ms-auto">
          Book Now
        </Link>
      </nav>

      <style>{`
        /* Active Link Color (Teal from your image) */
        .active-link {
          color: #20b2aa !important; 
          font-weight: 600;
        }

        .nav-link {
          letter-spacing: 1px;
          font-size: 15px;
          transition: 0.3s;
        }

        /* Toggler Icon Style */
        .custom-toggler {
          border: 2px solid #555 !important;
          border-radius: 8px;
        }

        /* Mobile "BOOK NOW" Button matching your image */
        .mobile-book-btn {
          background-color: #1a1a1a;
          color: white !important;
          padding: 12px 40px;
          display: inline-block;
          width: 80%;
          text-decoration: none;
          font-weight: bold;
          letter-spacing: 2px;
          font-size: 14px;
        }

        /* Desktop Button Style */
        .custom-btn {
          background-color: lightseagreen;
          color: white;
          border-radius: 0;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        @media (max-width: 991px) {
          .navbar-collapse {
            padding-bottom: 20px;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;