import React from "react";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            {/* Tagline */}
            <p className="text-gold mb-2" style={{ letterSpacing: "3px", fontSize: "0.8rem", fontWeight: 600 }}>
              PREMIUM SALON SERVICES
            </p>

            <h1 className="hero-title mb-3">
              Welcome to <br />
              <span className="text-gold">ANXARI</span> Salon
            </h1>

            <p className="hero-subtitle mb-4">
              Experience the finest grooming and styling in town. From classic
              cuts to modern looks — we bring out the best in you.
            </p>

            <div className="d-flex gap-3 flex-wrap">
              <a href="#booking" className="btn btn-gold px-4 py-2">
                <i className="bi bi-calendar2-check me-2"></i>
                Book Appointment
              </a>
              <a href="#services" className="btn btn-outline-gold px-4 py-2">
                Our Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
