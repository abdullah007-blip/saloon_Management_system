import React, { useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const servicesList = [
  "Hair Cut",
  "Beard Styling",
  "Facial",
  "Hair Coloring",
  "Hair Spa",
  "Groom Package",
];

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Get today's date for min date restriction
  const today = new Date().toISOString().split("T")[0];

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      await axios.post(`${API_URL}/bookings`, formData);
      setSuccessMsg(
        "✅ Your appointment has been booked successfully! We will contact you soon."
      );
      // Reset form
      setFormData({
        name: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        message: "",
      });
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="booking" className="booking-section py-5">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <div className="gold-divider"></div>
          <h2 className="section-heading">Book an Appointment</h2>
          <p className="section-subtext">
            Fill in your details and we'll confirm your slot
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="booking-form-box">
              {/* Success / Error Messages */}
              {successMsg && (
                <div
                  className="alert mb-4"
                  style={{
                    backgroundColor: "#16532222",
                    color: "#4caf50",
                    border: "1px solid #4caf5055",
                    borderRadius: "6px",
                    fontSize: "0.9rem",
                  }}
                >
                  {successMsg}
                </div>
              )}

              {errorMsg && (
                <div
                  className="alert mb-4"
                  style={{
                    backgroundColor: "#7f1d1d22",
                    color: "#ef5350",
                    border: "1px solid #ef535055",
                    borderRadius: "6px",
                    fontSize: "0.9rem",
                  }}
                >
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  {/* Name */}
                  <div className="col-md-6">
                    <label className="form-label">
                      Customer Name <span className="text-gold">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="col-md-6">
                    <label className="form-label">
                      Phone Number <span className="text-gold">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="e.g. 03001234567"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Service */}
                  <div className="col-md-6">
                    <label className="form-label">
                      Select Service <span className="text-gold">*</span>
                    </label>
                    <select
                      name="service"
                      className="form-select"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">-- Choose a service --</option>
                      {servicesList.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date */}
                  <div className="col-md-6">
                    <label className="form-label">
                      Appointment Date <span className="text-gold">*</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      className="form-control"
                      value={formData.date}
                      min={today}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Time */}
                  <div className="col-md-6">
                    <label className="form-label">
                      Preferred Time <span className="text-gold">*</span>
                    </label>
                    <select
                      name="time"
                      className="form-select"
                      value={formData.time}
                      onChange={handleChange}
                      required
                    >
                      <option value="">-- Choose time --</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                      <option value="06:00 PM">06:00 PM</option>
                      <option value="07:00 PM">07:00 PM</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="col-12">
                    <label className="form-label">
                      Message (Optional)
                    </label>
                    <textarea
                      name="message"
                      className="form-control"
                      rows="3"
                      placeholder="Any special request or note..."
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  {/* Submit */}
                  <div className="col-12 mt-2">
                    <button
                      type="submit"
                      className="btn btn-gold w-100 py-2"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                          ></span>
                          Booking...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-calendar2-check me-2"></i>
                          Confirm Appointment
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingForm;
