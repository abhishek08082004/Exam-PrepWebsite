import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/examinee/Login",
        form
      );
      if (res.data.message === "Login Successfully") {
        localStorage.setItem("userEmail", res.data.user.email);
        localStorage.setItem("userId", res.data.user.id);
        localStorage.setItem("userRole", res.data.user.role);
        window.location.href = "/UserDashboard";
      }
    } catch (er) {
      console.log("Sorry, please try again");
    }
  };

  return (
    <div
      className="login-page d-flex min-vh-100"
      style={{
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Abstract Shapes */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          left: "-100px",
          width: "300px",
          height: "300px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "50%",
          filter: "blur(80px)",
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          bottom: "-120px",
          right: "-120px",
          width: "350px",
          height: "350px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "50%",
          filter: "blur(100px)",
        }}
      ></div>

      {/* Left Section */}
      <div
        className="left-section d-flex flex-column justify-content-center text-white p-5"
        style={{ flex: 1 }}
      >
        <h1 className="fw-bold mb-3" style={{ fontSize: "42px" }}>
          Welcome to <span style={{ color: "#ffdd57" }}>Exam prep</span>
        </h1>
        <p
          style={{
            maxWidth: "420px",
            fontSize: "16px",
            lineHeight: "1.7",
            opacity: "0.9",
          }}
        >
          Learn smarter, grow faster. Access world-class courses, expert mentors,
          and a community of learners just like you. Your journey to success starts here.
        </p>
      </div>

      {/* Right Section */}
      <div
        className="right-section d-flex align-items-center justify-content-center"
        style={{ flex: 1 }}
      >
        <div
          className="card shadow-lg border-0 p-4"
          style={{
            width: "100%",
            maxWidth: "400px",
            borderRadius: "18px",
            backdropFilter: "blur(15px)",
            background: "rgba(255,255,255,0.92)",
          }}
        >
          {/* Logo */}
          <div className="text-center mb-3">
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "linear-gradient(135deg,#6a11cb,#2575fc)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto",
                color: "white",
                fontWeight: "bold",
                fontSize: "22px",
              }}
            >
              EP
            </div>
          </div>

          <h3 className="text-center fw-bold text-dark mb-2">User Login</h3>
          <p className="text-center text-muted mb-4" style={{ fontSize: "14px" }}>
            Enter your credentials to continue
          </p>

          <form method="POST" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="form-group mb-3">
              <label htmlFor="email" className="fw-semibold">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                className="form-control"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Password */}
            <div className="form-group mb-3">
              <label htmlFor="password" className="fw-semibold">
                Password
              </label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                className="form-control"
                id="password"
                placeholder="Enter password"
                required
              />
            </div>

            {/* Remember Me */}
            <div className="form-check mb-3">
              <input type="checkbox" className="form-check-input" id="remember" />
              <label className="form-check-label" htmlFor="remember">
                Remember Me
              </label>
            </div>

            {/* Button */}
            <div className="d-grid mb-3">
              <button
                type="submit"
                className="btn fw-semibold"
                style={{
                  borderRadius: "10px",
                  background: "linear-gradient(90deg,#6a11cb,#2575fc)",
                  color: "white",
                  fontSize: "16px",
                  padding: "10px",
                  border: "none",
                  transition: "0.3s",
                }}
                onMouseOver={(e) =>
                  (e.target.style.background =
                    "linear-gradient(90deg,#5a0fb6,#1f66e2)")
                }
                onMouseOut={(e) =>
                  (e.target.style.background =
                    "linear-gradient(90deg,#6a11cb,#2575fc)")
                }
              >
                Login
              </button>
            </div>

            {/* Links */}
            <div className="text-center">
              <small className="d-block mb-2">
                <a href="#" className="text-decoration-none text-primary">
                  Forgot Password?
                </a>
              </small>
              <small className="d-block mb-2">
                Are you an admin?{" "}
                <Link
                  to="/AdminLogin"
                  className="text-danger fw-semibold text-decoration-none"
                >
                  Admin Login
                </Link>
              </small>
              <small className="d-block">
                Don’t have an account?{" "}
                <Link
                  to="/Registration"
                  className="text-success fw-semibold text-decoration-none"
                >
                  Register
                </Link>
              </small>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
