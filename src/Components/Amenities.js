import React from "react";

const Amenities = () => {
  return (
    <div id="amenities" className="container py-5">
      <h2 className="text-center mb-5" style={{ letterSpacing: "3px" }}>OUR AMENITIES</h2>
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/8171/8171061.png" alt="Toiletries" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>Toiletries</h5>
            <p className="text-muted">Premium toiletries for your comfort and hygiene.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2935/2935307.png" alt="coffee kit" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>Coffee Kit</h5>
            <p className="text-muted">Enjoy complimentary tea and coffee anytime.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2740/2740039.png" alt="tissue box" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>Tissue Box</h5>
            <p className="text-muted">Clean and hygienic tissue boxes available in every room.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/10278/10278351.png" alt="rooftop banquet hall" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>Rooftop Banquet Hall</h5>
            <p className="text-muted">Elegant rooftop banquet hall for parties and special occasions.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/17542/17542275.png" alt="breakfast and lunch" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>Breakfast & Lunch</h5>
            <p className="text-muted">Enjoy freshly prepared breakfast, lunch and dinner with a variety of tasty dishes.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2642/2642651.png" alt="cctv security" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>CCTV Security</h5>
            <p className="text-muted">Enhanced security with 24/7 CCTV monitoring.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/1973/1973044.png" alt="fire safety" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>Fire Safety</h5>
            <p className="text-muted">Modern fire safety system for emergency protection.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/18091/18091294.png" alt="rooftop projector" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>Rooftop Projector</h5>
            <p className="text-muted">Enjoy stunning views with our rooftop projector.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="p-4 shadow rounded bg-light amenity-card">
            <img src="https://cdn-icons-png.flaticon.com/512/93/93158.png" alt="free wifi" style={{ width: "50px" }} />
            <h5 className="mt-3" style={{ color: "black" }}>Free WiFi</h5>
            <p className="text-muted">Enjoy fast and reliable WiFi access throughout your stay.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Amenities;