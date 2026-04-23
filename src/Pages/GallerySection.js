import React from 'react';
import terace from "../Images/terace.jpg.png"
import banquet from "../Images/banquet.jpg.png"
import outside from "../Images/Outside.jpg.png"
import reception from "../Images/reception.jpg.png"
import restro from "../Images/restro.jpg.png"
import waiting from "../Images/waitinghall.jpg.png"
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const GallerySection = () => {
  return (
    <>
    <Navbar/>

    <section className="py-2" style={{ backgroundColor: "#fff" }}>
      <div className="container py-5">
        
        {/* Section Title */}
        <div className="text-center mb-3">
          <h6 className="text-uppercase mb-2" style={{ color: "#c5a059", letterSpacing: "4px", fontSize: "12px" }}>
            Visual Journey
          </h6>
          <h2 className="display-5 fw-bold" style={{ fontFamily: "serif" }}>
            The <span style={{ color: "#c5a059", fontStyle: "italic" }}>Gallery</span>
          </h2>
          <div style={{ width: "50px", height: "2px", backgroundColor: "#c5a059", margin: "15px auto" }}></div>
        </div>

        {/* New Artistic Grid Structure */}
        <div className="row g-3">
          
          {/* Column 1 */}
          <div className="col-md-4">
            <div className="gallery-item mb-3 overflow-hidden shadow-sm" style={{ height: "350px" }}>
              <img src={outside} className="w-100 h-100 object-fit-cover" alt="Outside View" />
              <div className="gallery-caption">Exterior</div>
            </div>
            <div className="gallery-item overflow-hidden shadow-sm" style={{ height: "250px" }}>
              <img src={reception} className="w-100 h-100 object-fit-cover" alt="Reception" />
              <div className="gallery-caption">Reception</div>
            </div>
          </div>

          {/* Column 2 (Center - Badi Image) */}
          <div className="col-md-4">
            <div className="gallery-item mb-3 overflow-hidden shadow-sm" style={{ height: "250px" }}>
              <img src={restro} className="w-100 h-100 object-fit-cover" alt="Restaurant" />
              <div className="gallery-caption">Fine Dining</div>
            </div>
            <div className="gallery-item overflow-hidden shadow-sm" style={{ height: "350px" }}>
              <img src={terace} className="w-100 h-100 object-fit-cover" alt="Terrace" />
              <div className="gallery-caption">Terrace View</div>
            </div>
          </div>

          {/* Column 3 */}
          <div className="col-md-4">
            <div className="gallery-item mb-3 overflow-hidden shadow-sm" style={{ height: "350px" }}>
              <img src={banquet} className="w-100 h-100 object-fit-cover" alt="Banquet" />
              <div className="gallery-caption">Banquet Hall</div>
            </div>
            <div className="gallery-item overflow-hidden shadow-sm" style={{ height: "250px" }}>
              <img src={waiting} className="w-100 h-100 object-fit-cover" alt="Waiting Area" />
              <div className="gallery-caption">Lounge</div>
            </div>
          </div>

        </div>
      </div>

      {/* Modern Royal Effects */}
      <style>{`
        .gallery-item {
          position: relative;
          cursor: pointer;
          border-radius: 4px;
        }
        .gallery-item img {
          transition: 0.8s all ease-in-out;
        }
        .gallery-item:hover img {
          transform: scale(1.1);
        }
        
        /* Glass Caption Effect */
        .gallery-caption {
          position: absolute;
          bottom: -50px;
          left: 0;
          width: 100%;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(5px);
          color: #222;
          padding: 10px;
          text-align: center;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: bold;
          transition: 0.4s ease;
        }
        
        .gallery-item:hover .gallery-caption {
          bottom: 0;
        }

        .gallery-item::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(197, 160, 89, 0.2); /* Gold tint on hover */
          opacity: 0;
          transition: 0.4s;
          z-index: 1;
        }
        
        .gallery-item:hover::before {
          opacity: 1;
        }
      `}</style>
    </section>

    <Footer/>
    </>
  );
};

export default GallerySection;