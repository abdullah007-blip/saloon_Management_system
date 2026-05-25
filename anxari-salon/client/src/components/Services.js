import React from "react";

const services = [
  {
    id: 1,
    title: "Hair Cut",
    description: "Precision cuts tailored to your face shape and style preference by our expert barbers.",
    price: "Rs. 300",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80",
    icon: "bi-scissors",
  },
  {
    id: 2,
    title: "Beard Styling",
    description: "Clean shaping and styling of your beard to give you a sharp, well-groomed look.",
    price: "Rs. 200",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&q=80",
    icon: "bi-brush",
  },
  {
    id: 3,
    title: "Facial",
    description: "Deep cleansing facial treatment to refresh and rejuvenate your skin.",
    price: "Rs. 600",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80",
    icon: "bi-emoji-smile",
  },
  {
    id: 4,
    title: "Hair Coloring",
    description: "Vibrant, long-lasting hair coloring using premium quality hair dyes.",
    price: "Rs. 1500",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=400&q=80",
    icon: "bi-palette",
  },
  {
    id: 5,
    title: "Hair Spa",
    description: "Relaxing and nourishing hair spa treatment to restore shine and strength.",
    price: "Rs. 1000",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
    icon: "bi-flower1",
  },
  {
    id: 6,
    title: "Groom Package",
    description: "Complete groom package including haircut, beard, facial, and styling for special occasions.",
    price: "Rs. 2500",
    image: "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?w=400&q=80",
    icon: "bi-star",
  },
];

function Services() {
  return (
    <section id="services" className="py-5" style={{ backgroundColor: "#1e1e1e" }}>
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <div className="gold-divider"></div>
          <h2 className="section-heading">Our Services</h2>
          <p className="section-subtext">
            We offer a wide range of grooming and styling services
          </p>
        </div>

        {/* Service Cards */}
        <div className="row g-4">
          {services.map((service) => (
            <div className="col-sm-6 col-lg-4" key={service.id}>
              <div className="salon-card h-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-img"
                />
                <div className="p-3">
                  <div className="d-flex align-items-center mb-2">
                    <i
                      className={`bi ${service.icon} text-gold me-2`}
                      style={{ fontSize: "1.1rem" }}
                    ></i>
                    <h5 className="mb-0" style={{ color: "#f0f0f0", fontSize: "1rem" }}>
                      {service.title}
                    </h5>
                  </div>
                  <p style={{ color: "#aaa", fontSize: "0.85rem", lineHeight: "1.6" }}>
                    {service.description}
                  </p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="text-gold fw-semibold">{service.price}</span>
                    <a href="#booking" className="btn btn-sm btn-outline-gold">
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
