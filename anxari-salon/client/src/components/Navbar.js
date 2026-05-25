import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Navbar() {

  const navigate = useNavigate();

  // MODAL STATE
  const [showLogin, setShowLogin] = useState(false);

  // FORM STATES
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);


  // =========================================
  // LOGIN FUNCTION 
  // =========================================

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      // SUCCESS
      if (data.success) {

        // SAVE TOKEN
        localStorage.setItem(
          "adminToken",
          data.token
        );

        // alert("✅ Login Successful");
        toast.success("Login Successful");

        setShowLogin(false);

        // RESET FORM
        setEmail("");
        setPassword("");

        // REDIRECT
        navigate("/admin");

      } else {

        // alert(data.message);
        toast.error(data.message);
      }

    } catch (error) {

      console.log("LOGIN ERROR =>", error);

      // alert("❌ Server Error");
      toast.error("Server Error");
    }

    setLoading(false);
  };


  return (
    <>
      {/* =========================================
          NAVBAR
      ========================================= */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-black sticky-top border-bottom border-secondary-subtle">
        <div className="container">
          {/* LOGO */}
          <Link
            to="/"
            className="navbar-brand fw-bold fs-3"
            style={{
              color: "#c9a84c",
              letterSpacing: "2px",
            }}
          >
            ✂ ANXARI
          </Link>
          {/* MOBILE TOGGLE */}
          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMain"
          >
            <i
              className="bi bi-list fs-2"
              style={{ color: "#c9a84c" }}
            ></i>
          </button>
          {/* NAV LINKS */}
          <div
            className="collapse navbar-collapse"
            id="navbarMain"
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li className="nav-item">
                <a
                  href="#home"
                  className="nav-link text-light"
                >
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#services"
                  className="nav-link text-light"
                >
                  Services
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#booking"
                  className="nav-link text-light"
                >
                  Booking
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#contact"
                  className="nav-link text-light"
                >
                  Contact
                </a>
              </li>
              {/* LOGIN BUTTON */}
              <li className="nav-item mt-2 mt-lg-0">
                <button
                  className="btn px-4 fw-semibold"
                  style={{
                    backgroundColor: "#c9a84c",
                    color: "#000",
                    borderRadius: "10px",
                  }}
                  onClick={() => setShowLogin(true)}
                >
                  Login
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      {/* =========================================
          LOGIN MODAL
      ========================================= */}
      {showLogin && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{
            background: "rgba(0,0,0,0.75)",
          }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div
              className="modal-content bg-dark text-light border border-secondary"
              style={{
                borderRadius: "20px",
              }}
            >
              {/* HEADER */}
              <div className="modal-header border-0 pb-0">
                <h3
                  className="modal-title fw-bold"
                  style={{
                    color: "#c9a84c",
                  }}
                >
                  Welcome Back
                </h3>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowLogin(false)}
                ></button>
              </div>
              {/* BODY */}
              <div className="modal-body px-4 py-3">
                <p className="text-secondary mb-4">
                  Login to continue to your dashboard
                </p>
                {/* FORM */}
                <form onSubmit={handleLogin}>
                  {/* EMAIL */}
                  <div className="mb-3">
                    <label className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control bg-black text-light border-secondary py-2"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      required
                    />
                  </div>
                  {/* PASSWORD */}
                  <div className="mb-4">
                    <label className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control bg-black text-light border-secondary py-2"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      required
                    />
                  </div>
                  {/* BUTTON */}
                  <button
                    type="submit"
                    className="btn w-100 fw-semibold py-2"
                    style={{
                      backgroundColor: "#c9a84c",
                      color: "#000",
                      borderRadius: "10px",
                    }}
                    disabled={loading}
                  >
                    {
                      loading
                        ? "Logging in..."
                        : "Login"
                    }
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default Navbar;