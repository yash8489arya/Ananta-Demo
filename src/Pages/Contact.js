import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import terace from "../Images/terace.jpg.png"

const Contact = () => {
  return (
   <>
   <Navbar/>
   {/* Full Width Contact Banner */}
<div className="position-relative w-100 overflow-hidden" style={{ height: "300px" }}>
  {/* Background Image */}
  <img 
    src={terace}
    alt="Contact Us Banner" 
    className="w-100 h-100" 
    style={{ objectFit: "cover", filter: "brightness(0.6)" }}
  />
  
  {/* Overlay Text */}
  <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
    <h1 className="display-4 fw-bold text-uppercase" style={{ letterSpacing: "3px" }}>
      Contact Us
    </h1>
    <nav aria-label="breadcrumb">
      
    </nav>
  </div>
</div>
<section className="py-5 bg-light">
  <div className="container">
    <div className="row g-4 align-items-stretch">
      
      {/* 1. Left Side: Interactive Map */}
      <div className="col-lg-7">
        <div className="rounded-4 overflow-hidden shadow-sm border h-100">
          <iframe
            title="Hotel Ananta Inn Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.4109221616436!2d75.8017993752235!3d26.890450876660438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4272f9e1efd%3A0xc1a279eecf93c768!2sHotel%20Ananta%20Inn!5e0!3m2!1sen!2sin!4v1777902920652!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: '0', minHeight: '450px' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* 2. Right Side: Contact Info Card */}
      <div className="col-lg-5">
        <div className="card rounded-4 shadow-sm border-0 h-100 overflow-hidden">
          {/* Header */}
          <div id='ContactInfo' className="  p-4 fw-bold fs-4">
            Contact Info
          </div>
          
          <div className="card-body p-4">
            {/* Phone Section */}
            <div className="d-flex align-items-center mb-4">
              <div className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                <i className="ri-phone-fill"></i>
              </div>
              <div>
                <p className="mb-0 fw-bold">Phone</p>
                <p className="mb-0 text-muted">+91 81308 10918</p>
                <p className="mb-0 text-muted">+91 90018 91900</p>
              </div>
            </div>

            <hr className="opacity-10" />

            {/* Email Section */}
            <div className="d-flex align-items-center mb-4 mt-4">
              <div className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                <i className="ri-mail-fill"></i>
              </div>
              <div>
                <p className="mb-0 fw-bold">Email</p>
                <p className="mb-0 text-muted">booking@hotelanantainnjaipur.online</p>
              </div>
            </div>

            <hr className="opacity-10" />

            {/* Address Section */}
            <div className="d-flex align-items-start mt-4">
              <div className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                <i className="ri-map-pin-2-fill"></i>
              </div>
              <div>
                <p className="mb-0 fw-bold">Address</p>
                <address className="mb-0 text-muted" style={{ fontStyle: 'normal' }}>
                  Plot No. 1-A, Everest Colony, Lalkothi,<br />
                  Near Motisons Jewellers, Tonk Road,<br />
                  Jaipur, Rajasthan 302015
                </address>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
   <Footer/>
   </>
  )
}

export default Contact