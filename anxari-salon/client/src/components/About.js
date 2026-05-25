import React from "react";

function About() {
  return (
    <section id="about" className="about-section py-5">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Image side */}
          <div className="col-lg-5">
            <img
              src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=600&q=80"
              alt="ANXARI Salon"
              className="img-fluid rounded"
              style={{ border: "2px solid #333", maxHeight: "380px", objectFit: "cover", width: "100%" }}
            />
          </div>

          {/* Text side */}
          <div className="col-lg-7">
            <div className="gold-divider" style={{ margin: "0 0 12px 0" }}></div>
            <h2 className="section-heading mb-3">About ANXARI Salon</h2>

            <p style={{ color: "#aaa", lineHeight: "1.85", marginBottom: "16px" }}>
              ANXARI Salon is a premium grooming destination located in the heart of
              the city. We have been serving our valued clients for over 8 years,
              providing top-quality haircuts, beard styling, facials, and complete
              grooming packages.
            </p>

            <p style={{ color: "#aaa", lineHeight: "1.85", marginBottom: "24px" }}>
              Our team of skilled and experienced barbers and stylists are dedicated
              to making sure every client leaves looking and feeling their best.
              Whether you need a quick trim or a full grooming session, we are here
              to serve you with care and professionalism.
            </p>

            {/* Stats */}
            <div className="row g-3 mt-2">
              <div className="col-4 text-center">
                <h3 className="text-gold fw-bold mb-0">8+</h3>
                <small style={{ color: "#888" }}>Years Experience</small>
              </div>
              <div className="col-4 text-center">
                <h3 className="text-gold fw-bold mb-0">500+</h3>
                <small style={{ color: "#888" }}>Happy Clients</small>
              </div>
              <div className="col-4 text-center">
                <h3 className="text-gold fw-bold mb-0">6</h3>
                <small style={{ color: "#888" }}>Services</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
