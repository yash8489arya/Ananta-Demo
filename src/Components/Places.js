import React, { useState, useEffect } from "react";
import 'remixicon/fonts/remixicon.css';

// Images imports
import amerfort from "../Near Places/AmerFort.jpg.png";
import nahargarh from "../Near Places/NargarhFort.jpg.png";
import jalMahal from "../Near Places/JalMahel.jpg.png";
import hawaMahal from "../Near Places/HawaMahel.jpg.png";
import cityPalace from "../Near Places/CityPalace.jpg.png";
import albertHall from "../Near Places/Alberthall.jpg.png";
import jantarMantar from "../Near Places/JantarMantar.jpg.png";
import birlaMandir from "../Near Places/BirlaMandir.jpg.png";
import sisodiaRani from "../Near Places/SisodiyaRaniBagh.jpg.png";

const Places = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const places = [
    { title: "Amer Fort", img: amerfort, dist: "11.5 km", desc: "A majestic UNESCO World Heritage site known for its artistic Hindu style elements." },
    { title: "Nahargarh Fort", img: nahargarh, dist: "14.2 km", desc: "Perched on the edge of the Aravalli Hills, offering breathtaking panoramic views." },
    { title: "Jal Mahal", img: jalMahal, dist: "9.8 km", desc: "An architectural marvel appearing to float in the center of Man Sagar Lake." },
    { title: "Hawa Mahal", img: hawaMahal, dist: "5.2 km", desc: "The iconic 'Palace of Winds' featuring 953 intricate windows for royal ladies." },
    { title: "City Palace", img: cityPalace, dist: "4.8 km", desc: "The historic seat of the Maharaja of Jaipur, blending Mughal and Rajput architecture." },
    { title: "Albert Hall", img: albertHall, dist: "3.5 km", desc: "The oldest museum of Rajasthan, a fine example of Indo-Saracenic architecture." },
    { title: "Jantar Mantar", img: jantarMantar, dist: "4.9 km", desc: "An astronomical observatory featuring the world’s largest stone sundial." },
    { title: "Birla Mandir", img: birlaMandir, dist: "2.1 km", desc: "A stunning white marble temple dedicated to Lord Vishnu and Goddess Lakshmi." },
    { title: "Sisodia Rani Bagh", img: sisodiaRani, dist: "8.5 km", desc: "A beautiful multi-tiered garden retreat featuring cascading fountains." }
  ];

  // Automatic Sliding Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        // Loop back to start if at the end (3 items visible on desktop)
        return prevIndex >= places.length - 3 ? 0 : prevIndex + 1;
      });
    }, 4000); 

    return () => clearInterval(interval); 
  }, [places.length]);

  const scrollNext = () => {
    if (currentIndex < places.length - 3) setCurrentIndex(prev => prev + 1);
    else setCurrentIndex(0); // Optional: Loop next manually too
  };

  const scrollPrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
    else setCurrentIndex(places.length - 3); // Optional: Loop back manually too
  };

  return (
    <>
<style>{`
  .places-section { 
    background-color: #ffffff; 
    padding: 60px 0; 
    overflow: hidden; 
  }

  .places-slider-container {
    width: 100%;
    overflow: hidden;
    position: relative;
    padding: 20px 0;
  }
  
  /* Header Container */
  .places-header {
    margin-bottom: 50px;
    position: relative;
  }

  /* Chhota Top Label: Luxury branding ka sign */
  .places-header .subtitle {
    color: #c59252;
    text-transform: uppercase;
    letter-spacing: 6px; 
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 12px;
    display: block;
  }

  /* Main Royal Title */
  .places-header h2 { 
    font-family: 'Playfair Display', serif; /* Royal touch ke liye serif font use karein */
    font-size: 3rem;
    font-weight: 300; 
    color: #1a1a1a; 
    text-transform: capitalize;
    letter-spacing: 1px;
    margin-bottom: 0;
  }

  /* Title ke beech ka special word (italic aur gold) */
  .places-header h2 span {
    font-style: italic;
    color: #b19470;
    font-weight: 500;
    margin-left: 10px;
  }

  /* Premium Divider with Pulsing Icon */
  .gold-divider { 
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    margin: 25px auto;
  }

  .gold-divider::before,
  .gold-divider::after {
    content: '';
    width: 80px;
    height: 1px;
    background: linear-gradient(to right, transparent, #b19470, transparent);
  }

  .gold-divider i {
    color: #b19470;
    font-size: 20px;
    animation: goldGlow 2.5s infinite ease-in-out;
  }

  /* Niche wala Description */
  .places-header p.description { 
    color: #666; 
    letter-spacing: 1px; 
    font-size: 16px; 
    max-width: 650px;
    margin: 0 auto;
    font-style: italic;
    line-height: 1.6;
    font-weight: 300;
  }

  /* Star Glowing Animation */
  @keyframes goldGlow {
    0% { transform: scale(1); opacity: 0.4; text-shadow: 0 0 0px #b19470; }
    50% { transform: scale(1.3); opacity: 1; text-shadow: 0 0 10px #b19470; }
    100% { transform: scale(1); opacity: 0.4; text-shadow: 0 0 0px #b19470; }
  }

  /* Responsive font adjustments */
  @media (max-width: 768px) {
    .places-header h2 { font-size: 2.2rem; }
    .gold-divider::before, .gold-divider::after { width: 50px; }
  }


  /* --- INFINITY ANIMATION LOGIC --- */
  .places-track {
    display: flex;
    width: calc(300px * 18); /* Cards ki width ke hisaab se track lamba kiya */
    animation: scroll 200s linear infinite; /* 40s speed control karega - aur slow chahiye toh 60s kar do */
  }

  .places-track:hover {
    animation-play-state: paused; /* User hover karega toh animation ruk jayegi */
  }

  @keyframes scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(calc(-300px * 9)); } /* Aadhe cards move hone par reset */
  }

  .place-card-wrapper {
    width: 300px; /* Fixed width for smooth scrolling */
    padding: 10px;
    flex-shrink: 0;
  }

  /* --- ROYAL COMPACT CARD --- */
  .place-card { 
    position: relative; 
    height: 400px; 
    border-radius: 15px; 
    overflow: hidden; 
    border: 1px solid rgba(177, 148, 112, 0.2); 
    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
    transition: all 0.5s ease;
  }
  
  .place-card:hover { 
    border-color: #b19470;
    box-shadow: 0 15px 30px rgba(177, 148, 112, 0.2);
  }

  .place-img { width: 100%; height: 100%; object-fit: cover; }

  .distance-tag { 
    position: absolute; top: 15px; left: 15px; 
    background: white; padding: 5px 12px; border-radius: 5px; 
    font-size: 11px; font-weight: 700; color: #1a1a1a; 
    z-index: 5; border: 1px solid #c59252;
  }

  .place-overlay { 
    position: absolute; bottom: 0; left: 0; width: 100%; padding: 20px; 
    background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%); 
    color: white; 
  }

  .place-overlay h4 { font-size: 18px; font-weight: 500; margin: 0; letter-spacing: 1px; }
`}</style>

      <section id="places" className="places-section">
        <div className="container">
          
          <div className="text-center mb-5 places-header">
  <span className="subtitle">Heritage & Culture</span>
  <h2>Nearby <span>Attractions</span></h2>
  
  <div className="gold-divider">
    <i className="ri-shining-2-fill"></i> {/* Remix Icon star use karein */}
  </div>
  
  <p className="description">
    "Experience the timeless heritage of Jaipur, just a short drive from the comfort of Ananta Inn."
  </p>
</div>

          <div className="position-relative">
            <div className="places-slider-container">
              <div 
                className="places-track" 
                style={{ transform: `translateX(-${currentIndex * (100 / (window.innerWidth <= 576 ? 1 : window.innerWidth <= 992 ? 2 : 3))}%)` }}
              >
                {places.map((place, index) => (
                  <div className="place-card-wrapper" key={index}>
                    <div className="place-card">
                      <div className="distance-tag">
                        <i className="ri-map-pin-2-fill"></i> {place.dist} 
                      </div>
                      <img src={place.img} alt={place.title} className="place-img" />
                      <div className="place-overlay">
                        <h4>{place.title}</h4>
                        <p className="place-info">{place.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>


          </div>
        </div>
      </section>
    </>
  );
};

export default Places;