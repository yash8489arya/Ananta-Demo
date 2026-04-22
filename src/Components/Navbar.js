import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-light px-5">
      <a className="navbar-brand fw-bold d-flex align-items-center" style={{ letterSpacing: "2px" }}>
        <img 
          src="https://cdn-icons-png.flaticon.com/512/235/235889.png"
          alt="hotel logo"
          style={{width:"35px", marginRight:"10px"}}
        />
        <div>
          <div className="text-muted">HOTEL ANANTA INN</div>

        </div>
      </a>
      <div className="collapse navbar-collapse justify-content-center">

        <ul className="navbar-nav">
  <li className="nav-item px-2">
    <a className="nav-link text-muted" href="#home">HOME</a>
  </li>
  <li className="nav-item px-2">
    <a className="nav-link text-muted" href="#about">ABOUT</a>
  </li>
  <li className="nav-item px-2">
    <a className="nav-link text-muted" href="#rooms">ROOMS</a>
  </li>
  <li className="nav-item px-2">
    <a className="nav-link text-muted" href="#amenities">AMENITIES</a>
  </li>
  <li className="nav-item px-2">
    <a 
      className="nav-link text-muted"
      href="#contact"
      data-bs-toggle="modal"
      data-bs-target="#contactModal"
    >
      CONTACT
    </a>
  </li>
</ul>
      </div>
      <a
     
        target="_blank"
        rel="noopener noreferrer"
        className="btn px-4 custom-btn" 
     
        
      >
        Book Now
      </a>
    </nav>
  );
};

export default Navbar;