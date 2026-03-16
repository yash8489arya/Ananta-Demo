
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import React, { useState } from "react";

function App() {
  const [showDetails, setShowDetails] = useState(false);
  return (
    <div>

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-5">

        <a className="navbar-brand fw-bold d-flex align-items-center" style={{ letterSpacing: "2px" }}>

          <img 
            src="https://cdn-icons-png.flaticon.com/512/235/235889.png"
            alt="hotel logo"
            style={{width:"35px", marginRight:"10px"}}
                />

            <div>
    <div>HOTEL ANANTA INN</div>
    <small style={{fontSize:"11px", letterSpacing:"1px"}}>
      AC Rooms • Banquet Hall • Restaurant
    </small>
  </div>
  </a>
        <div className="collapse navbar-collapse justify-content-center">

          <ul className="navbar-nav">

            <li className="nav-item px-2">
              <a className="nav-link" href="#home">HOME</a>
            </li>

            <li className="nav-item px-2">
              <a className="nav-link" href="#about">ABOUT</a>
            </li>
            <li className="nav-item px-2">
              <a className="nav-link" href="#rooms">ROOMS</a>
            </li>
            <li className="nav-item px-2">
              <a className="nav-link" href="#amenities">AMENITIES</a>
            </li>

            

            <li className="nav-item px-2">
              <a 
              className="nav-link"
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
               href="https://wa.me/918130810918"
                target="_blank"
                 rel="noopener noreferrer"
                className="btn btn-warning px-4">
                  Book Now  </a>
                    </nav>
        <div
        id="home"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
          height: "500px",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center"
        }}
      >
        <div>
          <h1 style={{ fontSize: "50px", letterSpacing: "10px" }}>
            ANANTA HOTEL AND RESORT
          </h1>
          <p style={{ fontSize: "20px" }}>
            Luxury hotel experience
          </p>
        </div>
      </div>


    

      <div id="about" className="container text-center mt-5">

<h1 style={{letterSpacing:"3px"}}>ABOUT US</h1>

<p className="mt-3">
Welcome to Hotel Ananta Inn. We provide luxury rooms,
premium services and an unforgettable hospitality experience.
Hotel Ananta Inn has been providing exceptional hospitality for many years.
With our comfortable rooms, modern amenities and warm service,
we are committed to making every guest’s stay memorable and relaxing.
</p>


<div className="row mt-5">

<div className="col-md-3 mb-4">

<img
src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
style={{width:"50px"}}
/>

<h4 className="mt-3">5000+</h4>

<p>Happy Customers</p>

</div>


<div className="col-md-3 mb-4">

<img
src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
style={{width:"50px"}}
/>

<h4 className="mt-3">3.8 ★</h4>

<p>Google Rating</p>

</div>


<div className="col-md-3 mb-4">

<img
src="https://cdn-icons-png.flaticon.com/512/992/992700.png"
style={{width:"50px"}}
/>

<h4 className="mt-3">24×7</h4>

<p>Service Available</p>

</div>


<div className="col-md-3 mb-4">

<img
src="https://plus.unsplash.com/premium_photo-1661963239507-7bdf41a5e66b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwaG90ZWwlMjByb29tfGVufDB8fDB8fHww&ixlib=rb-4.1.0&q=60&w=3000"
style={{width:"50px"}}
/>

<h4 className="mt-3">6+</h4>

<p>Luxury Rooms</p>

</div>

</div>

</div>

      
    


      

      <div
        id="rooms"
        className="container-fluid text-center mt-5 py-5"
        style={{ background: "black", color: "white" }}
      >

        <h1 style={{ letterSpacing: "5px" }}>ROOMS & SUITES</h1>

        <p style={{ color: "#caa86a" }}>
          DISCOVER OUR EXCLUSIVE SPACES
        </p>

        <div className="container">

          <div className="row mt-5">

            <div className="col-md-4 mb-4">
              <div className="card bg-dark text-white border-0 shadow room-card">

                <img
                  src="https://images.unsplash.com/photo-1566665797739-1674de7a421a"
                  className="card-img-top room-img"
                />
                <div className="card-body">

  <h5>Deluxe Room</h5>

  <p className="small">
    Comfortable room with modern interiors, king-size bed and city view.
  </p>

                <p>1800 / Night</p>

<div className="row text-white small mt-3">

  <div className="col-6 d-flex align-items-center mb-2">
    <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
    35m² Room
  </div>

  <div className="col-6 d-flex align-items-center mb-2">
    <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
    King Size Bed
  </div>

  <div className="col-6 d-flex align-items-center">
    <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
    Bathtub
  </div>

  <div className="col-6 d-flex align-items-center">
    <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
    Mini Bar
  </div>

</div>

<button className="btn btn-warning mt-3">
  View Details
</button>
</div>

              </div>
            </div>


            <div className="col-md-4 mb-4">
  <div className="card bg-dark text-white border-0 shadow room-card">

    <img
      src="https://images.unsplash.com/photo-1560448204-603b3fc33ddc"
      className="card-img-top room-img"
    />

    <div className="card-body">
      <h5>Luxury Suite</h5>

      <p className="small">
        Spacious suite with premium furniture, luxury bathroom and relaxing ambiance.
      </p>

      <p>2500/ Night</p>

      <div className="row text-white small mt-3">

        <div className="col-6 d-flex align-items-center mb-2">
          <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
          28m² Room
        </div>

        <div className="col-6 d-flex align-items-center mb-2">
          <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
          Queen Size Bed
        </div>

        <div className="col-6 d-flex align-items-center">
          <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
          Smart TV
        </div>

        <div className="col-6 d-flex align-items-center">
          <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
          Air conditioning
        </div>

      </div>

      <button className="btn btn-warning mt-3">
                     View Details </button>

    </div>

  </div>
</div>
            <div className="col-md-4 mb-4">
               <div className="card bg-dark text-white border-0 shadow room-card"> 
                <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
                className="card-img-top room-img" /> 
                <div className="card-body">
                   <h5>Family Room</h5> 
                   <p className="small">
                    Perfect for families with extra space, multiple beds and cozy atmosphere.</p>

                   <p>3200 / Night</p> 
                   <div className="row text-white small mt-3">

  <div className="col-6 d-flex align-items-center mb-2">
    <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
    45m² Room
  </div>

  <div className="col-6 d-flex align-items-center mb-2">
    <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
    2 Bedrooms
  </div>

  <div className="col-6 d-flex align-items-center">
    <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
    City View
  </div>

  <div className="col-6 d-flex align-items-center">
    <span style={{color:"#caa86a", marginRight:"8px"}}>• </span>
    Free WiFi
  </div>

</div>
                   <button className="btn btn-warning mt-3">
                     View Details </button>
                            </div>

              </div>
            </div>


            

    
            
           
            

          </div>


          <div id="amenities" className="container py-5">

<h2 className="text-center mb-5" style={{letterSpacing:"3px"}}>
OUR AMENITIES
</h2>

<div className="row text-center">

<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/8171/8171061.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>Toiletries</h5>

<p className="text-muted">
Premium toiletries for your comfort and hygiene.
</p>

</div>
</div>


<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/2935/2935307.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>Coffee Kit</h5>

<p className="text-muted">
Enjoy complimentary tea and coffee anytime.
</p>

</div>
</div>


<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/2740/2740039.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>Tissue Box</h5>

<p className="text-muted">
Clean and hygienic tissue boxes available in every room.
</p>

</div>
</div>


<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/10278/10278351.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>Rooftop Banquet Hall</h5>

<p className="text-muted">
Elegant rooftop banquet hall for parties and special occasions.
</p>

</div>
</div>


<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/17542/17542275.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>Breakfast & Lunch</h5>

<p className="text-muted">
Enjoy freshly prepared breakfast, lunch and dinner with a variety of tasty dishes.
</p>

</div>
</div>
<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/2642/2642651.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>CCTV Security</h5>

<p className="text-muted">
Enhanced security with 24/7 CCTV monitoring.
</p>

</div>
</div>
<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/1973/1973044.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>Fire Safety</h5>

<p className="text-muted">
Modern fire safety system for emergency protection.
</p>

</div>
</div>
<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/18091/18091294.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>Rooftop Projector</h5>

<p className="text-muted">
Enjoy stunning views with our rooftop projector.
</p>

</div>
</div>


<div className="col-md-4 mb-4">
<div className="p-4 shadow rounded bg-light amenity-card">

<img
src="https://cdn-icons-png.flaticon.com/512/93/93158.png"
style={{width:"50px"}}
/>

<h5 className="mt-3" style={{color:"black"}}>Free WiFi</h5>

<p className="text-muted">
Enjoy fast and reliable WiFi access throughout your stay.
</p>

</div>
</div>

</div>

</div>
        </div>

      </div>
      
    <div className="bg-dark text-white mt-5 p-4">

  <div className="container">

    {/* First Row */}

    <div className="d-flex justify-content-between align-items-center">

      {/* Left Side */}

      <div>

        <p className="mb-2 fw-bold">Follow Us</p>

        <div style={{fontSize:"22px"}}>

          <a href="https://www.facebook.com" target="_blank" className="text-white me-3">
            <i className="bi bi-facebook"></i>
          </a>

          <a href="https://www.instagram.com" target="_blank" className="text-white me-3">
            <i className="bi bi-instagram"></i>
          </a>

          <a href="https://wa.me/918130810918" target="_blank" className="text-white me-3">
            <i className="bi bi-whatsapp"></i>
          </a>

          <a href="https://www.google.com/search?q=Hotel+Ananta+Inn+Lalkothi" target="_blank" className="text-white">
            <i className="bi bi-google"></i>
          </a>

        </div>

      </div>
      <div className="col-md-4 text-center">

        <p className="fw-bold mb-2">Contact Us</p>

        <p className="mb-1">🏠 Opp. Moti Sons Jewellers Lal Kothi, Tank Road, Jaipur</p>
<p className="mb-1">✉️ yashhotels2020@gmail.com</p>
        <p className="mb-0">📞 +91 8130810918</p>

      </div>


      {/* Right Side */}

      <div className="text-end">

        <h5 className="mb-1">Hotel Ananta Inn</h5>

        <p className="mb-0">Luxury Stay Experience</p>

      </div>

    </div>


    {/* Second Row */}

    <div className="mt-4 text-start">

      <p className="mb-0">© 2026 All Rights Reserved</p>

    </div>

  </div>

</div>
    
             
<div className="modal fade" id="contactModal" tabIndex="-1">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content">

      <div className="modal-header bg-dark text-white">
        <h5 className="modal-title">Contact Hotel Ananta Inn</h5>
        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
      </div>

      <div className="modal-body">

        <form>

          <div className="row">

            <div className="col-md-6 mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="First Name"
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Last Name"
              />
            </div>

          </div>

          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email Address"
            />
          </div>

          <div className="mb-3">
            <textarea
              className="form-control"
              rows="4"
              placeholder="Your Message"
            ></textarea>
          </div>

          <div className="text-center">
            <button className="btn btn-warning px-5">
              Submit
            </button>
          </div>

        </form>

      </div>

    </div>
  </div>
</div>

      
       
    

      
        


      <style>
        {`

        html{
          scroll-behavior:smooth;
        }

        .room-card{
          overflow:hidden;
        }

        .room-img{
          transition:0.5s;
          height:250px;
          object-fit:cover;
        }

        .room-card:hover .room-img{
          transform:scale(1.1);
        }

        `}
      </style>

    </div>
  );
}

export default App;