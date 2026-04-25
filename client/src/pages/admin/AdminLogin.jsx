import React, { useState } from "react";
import axios from "axios";

const AdminLogin = () => {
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
      const res = await axios.post("http://localhost:5000/api/admin/login", form);


      if (res.data.message === "Login Successfully") {
        alert("Login Successfully");
        localStorage.setItem("adminEmail", res.data.admin.email);
        localStorage.setItem("id", res.data.admin.id);
        localStorage.setItem("role", res.data.admin.role);
        window.location.href = "/adminDashboard";
      } else {
        alert("Invalid Credentials");
      }
    } catch (err) {
      alert("Error while logging in");
    }
  };

  return (
    <div className="login-wrapper">
      {/* Background Decorative Circles */}
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>
      <div className="circle circle3"></div>

      {/* Login Card */}
      <div className="login-card">
        {/* Left Panel */}
        <div className="left-panel">
          {/* Logo */}
          <div className="logo">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
              alt="logo"
            />
          </div>
          <h2>Welcome Admin</h2>
          <p>Access your dashboard and manage the portal securely.</p>
        </div>

        {/* Right Panel */}
        <div className="right-panel">
          <h3>Admin Login</h3>
          <form method="POST" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                placeholder="Enter admin email"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </div>

            <div className="form-options">
              <label>
                <input type="checkbox" /> Remember Me
              </label>
              <a href="#">Forgot Password?</a>
            </div>

            <button type="submit" className="btn-primary">
              Sign In
            </button>
          </form>
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .login-wrapper {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #1a73e8, #0052cc);
          position: relative;
          overflow: hidden;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        /* Background Circles */
        .circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
        }

        .circle1 { width: 220px; height: 220px; bottom: -60px; left: -80px; }
        .circle2 { width: 180px; height: 180px; top: -70px; right: -60px; }
        .circle3 { width: 120px; height: 120px; bottom: 50px; right: 100px; }

        /* Login Card */
        .login-card {
          display: flex;
          background: #fff;
          border-radius: 14px;
          overflow: hidden;
          width: 750px;
          box-shadow: 0px 8px 30px rgba(0,0,0,0.15);
          z-index: 1;
        }

        /* Left Panel */
        .left-panel {
          flex: 1;
          background: linear-gradient(135deg, #0a47a9, #2563eb);
          color: #fff;
          padding: 50px 30px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }

        .logo img {
          width: 70px;
          height: 70px;
          margin-bottom: 20px;
        }

        .left-panel h2 {
          font-size: 26px;
          margin-bottom: 10px;
        }

        .left-panel p {
          font-size: 14px;
          line-height: 1.6;
          opacity: 0.9;
          max-width: 250px;
        }

        /* Right Panel */
        .right-panel {
          flex: 1;
          padding: 40px 30px;
        }

        .right-panel h3 {
          font-size: 22px;
          margin-bottom: 20px;
          color: #333;
          text-align: center;
        }

        .form-group {
          margin-bottom: 18px;
          text-align: left;
        }

        .form-group label {
          font-size: 14px;
          margin-bottom: 6px;
          display: block;
          color: #444;
          font-weight: 500;
        }

        .form-group input {
          width: 100%;
          padding: 10px 12px;
          font-size: 14px;
          border: 1px solid #ccc;
          border-radius: 8px;
          background: #f9f9f9;
          transition: 0.3s;
        }

        .form-group input:focus {
          border-color: #2563eb;
          outline: none;
          box-shadow: 0 0 6px rgba(37, 99, 235, 0.25);
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          font-size: 13px;
        }

        .form-options a {
          color: #2563eb;
          text-decoration: none;
          font-weight: 500;
        }

        .form-options a:hover { text-decoration: underline; }

        .btn-primary {
          width: 100%;
          background: #2563eb;
          color: #fff;
          border: none;
          padding: 12px;
          font-size: 15px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .btn-primary:hover { background: #1744a3; }
      `}</style>
    </div>
  );
};

export default AdminLogin;
