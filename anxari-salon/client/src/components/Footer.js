import React from "react";

function Footer() {
  return (
    <footer className="anxari-footer" id="contact">
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Brand */}
          <div className="col-md-4">
            <div className="footer-brand mb-2">✂ ANXARI</div>
            <p style={{ color: "#888", fontSize: "0.88rem", lineHeight: "1.7" }}>
              Your trusted grooming partner since 2016. We believe every man
              deserves to look his best.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h6 className="text-gold mb-3" style={{ letterSpacing: "1px", fontSize: "0.85rem" }}>
              QUICK LINKS
            </h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#home" className="footer-link">
                  <i className="bi bi-chevron-right me-1" style={{ fontSize: "0.7rem" }}></i>
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a href="#services" className="footer-link">
                  <i className="bi bi-chevron-right me-1" style={{ fontSize: "0.7rem" }}></i>
                  Our Services
                </a>
              </li>
              <li className="mb-2">
                <a href="#booking" className="footer-link">
                  <i className="bi bi-chevron-right me-1" style={{ fontSize: "0.7rem" }}></i>
                  Book Appointment
                </a>
              </li>
              <li className="mb-2">
                <a href="#about" className="footer-link">
                  <i className="bi bi-chevron-right me-1" style={{ fontSize: "0.7rem" }}></i>
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4">
            <h6 className="text-gold mb-3" style={{ letterSpacing: "1px", fontSize: "0.85rem" }}>
              CONTACT US
            </h6>
            <ul className="list-unstyled">
              <li className="mb-2" style={{ color: "#888", fontSize: "0.88rem" }}>
                <i className="bi bi-telephone me-2 text-gold"></i>
                +92 300 1234567
              </li>
              <li className="mb-2" style={{ color: "#888", fontSize: "0.88rem" }}>
                <i className="bi bi-envelope me-2 text-gold"></i>
                anxari.salon@gmail.com
              </li>
              <li className="mb-2" style={{ color: "#888", fontSize: "0.88rem" }}>
                <i className="bi bi-geo-alt me-2 text-gold"></i>
                Main Market, Gulberg III, Lahore
              </li>
              <li className="mb-2" style={{ color: "#888", fontSize: "0.88rem" }}>
                <i className="bi bi-clock me-2 text-gold"></i>
                Mon–Sat: 10:00 AM – 8:00 PM
              </li>
            </ul>

            {/* Social Icons */}
            <div className="mt-3">
              <a href="#!" className="social-icon">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#!" className="social-icon">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#!" className="social-icon">
                <i className="bi bi-whatsapp"></i>
              </a>
              <a href="#!" className="social-icon">
                <i className="bi bi-tiktok"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <hr style={{ borderColor: "#333", margin: "20px 0" }} />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p style={{ color: "#666", fontSize: "0.82rem", marginBottom: 0 }}>
            © 2024 ANXARI Salon. All rights reserved.
          </p>
          <p style={{ color: "#555", fontSize: "0.8rem", marginBottom: 0 }}>
            Developed as FYP Project
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
