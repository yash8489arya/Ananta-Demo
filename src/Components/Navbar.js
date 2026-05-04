import React from "react";
import { Link, useLocation } from "react-router-dom";
// import navbarBanner from "../Images/Outside.jpg.png"; // Iski ab zaroorat nahi hai

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || (path === "/home" && location.pathname === "/");
  };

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
            <div className="text-muted">HOTEL ANANTA INN</div>
          </div>
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item px-2">
              <Link className={`nav-link ${isActive("/home") || isActive("/") ? "active-link" : "text-muted"}`} to="/">HOME</Link>
            </li>
            <li className="nav-item px-2">
              <Link className={`nav-link ${isActive("/about") ? "active-link" : "text-muted"}`} to="/about">ABOUT</Link>
            </li>
            <li className="nav-item px-2">
              <Link className={`nav-link ${isActive("/rooms") ? "active-link" : "text-muted"}`} to="/rooms">ROOMS</Link>
            </li>
            <li className="nav-item px-2">
              <Link className={`nav-link ${isActive("/gallery") ? "active-link" : "text-muted"}`} to="/gallery">GALLERY</Link>
            </li>
            <li className="nav-item px-2">
              <Link 
                className={`nav-link ${isActive("/contact") ? "active-link" : "text-muted"}`}
                to="/contact"
              >
                CONTACT
              </Link>
            </li>
            {/* Mobile View Book Now Button */}
            <li className="nav-item px-2 d-lg-none">
              <Link to="/contact" className="btn px-4 custom-btn w-100 text-center">
                Book Now
              </Link>
            </li>
          </ul>
        </div>

        
        <Link to="/rooms" className="btn px-4 custom-btn d-none d-lg-inline-flex ms-auto">
          Book Now
        </Link>
      </nav>

      
    </>
  );
};

export default Navbar;