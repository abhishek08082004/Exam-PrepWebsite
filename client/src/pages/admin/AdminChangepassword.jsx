import React, { useState } from "react";
import axios from "axios";

const AdminChangepassword = () => {
  const id = localStorage.getItem("id");
  const [form, setForm] = useState({
    op: "",
    np: "",
    cnp: "",
  });

  const [show, setShow] = useState({
    op: false,
    np: false,
    cnp: false,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleShow = (field) => {
    setShow({ ...show, [field]: !show[field] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.np !== form.cnp) {
      alert("New Password & Confirm Password do not match");
      return;
    }
    try {
      const res = await axios.put(
        `http://localhost:5000/api/admin/Change/${id}`,
        form
      );
      alert(res.data.message);
    } catch (er) {
      console.log(er);
      alert("Something went wrong, try again.");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center min-vh-100"
      style={{ backgroundColor: "#f5f7fb" }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{ width: "100%", maxWidth: "420px", borderRadius: "20px" }}
      >
        <div className="text-center mb-4">
          <i
            className="fa-solid fa-lock mb-3"
            style={{ fontSize: "40px", color: "#32687aff" }}
          ></i>
          <h4 className="fw-bold" style={{ color: "#2c6388ff" }}>
            Reset Password
          </h4>
          <p className="text-muted small">Please enter your credentials</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Old Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">
              Old Password
            </label>
            <div className="input-group">
              <input
                type={show.op ? "text" : "password"}
                className="form-control"
                name="op"
                placeholder="Enter old password"
                onChange={handleChange}
                required
              />
              <span
                className="input-group-text"
                style={{ cursor: "pointer" }}
                onClick={() => toggleShow("op")}
              >
                <i className={`fa-solid ${show.op ? "fa-eye-slash" : "fa-eye"}`}></i>
              </span>
            </div>
          </div>

          {/* New Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">
              New Password
            </label>
            <div className="input-group">
              <input
                type={show.np ? "text" : "password"}
                className="form-control"
                name="np"
                placeholder="Enter new password"
                onChange={handleChange}
                required
              />
              <span
                className="input-group-text"
                style={{ cursor: "pointer" }}
                onClick={() => toggleShow("np")}
              >
                <i className={`fa-solid ${show.np ? "fa-eye-slash" : "fa-eye"}`}></i>
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary">
              Confirm Password
            </label>
            <div className="input-group">
              <input
                type={show.cnp ? "text" : "password"}
                className="form-control"
                name="cnp"
                placeholder="Confirm new password"
                onChange={handleChange}
                required
              />
              <span
                className="input-group-text"
                style={{ cursor: "pointer" }}
                onClick={() => toggleShow("cnp")}
              >
                <i className={`fa-solid ${show.cnp ? "fa-eye-slash" : "fa-eye"}`}></i>
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <div className="d-grid mt-4">
            <button
              type="submit"
              className="btn text-white fw-semibold"
              style={{
                backgroundColor:  "#325c79ff",
                borderRadius: "30px",
                padding: "10px",
                transition: "0.3s",
              }}
            >
              <i className="fa-solid fa-key me-2"></i> Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminChangepassword;
