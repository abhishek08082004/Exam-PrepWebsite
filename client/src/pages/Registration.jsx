import axios from "axios";
import React, { useState, useEffect } from "react";

const Registration = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    course: "",
    branch: "",
    session: "",
    phone: "",
  });

  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/examinee", form);
      alert("Registered Successfully");
      window.location.href = "/";
    } catch (er) {
      console.log(er);
      alert("Sorry, try again later");
    }
  };

  const handleFetch = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/session");
      setData(res.data);
    } catch (er) {
      console.log(er);
    }
  };

  useEffect(() => {
    handleFetch();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h2 style={{ margin: 0 }}>🎓 Student Registration</h2>
          <p style={styles.subtitle}>Join and explore your learning journey</p>
        </div>

        {/* Form */}
        <form style={styles.body} onSubmit={handleSubmit}>
          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Full Name</label>
              <input
                type="text"
                name="name"
                onChange={handleChange}
                placeholder="Abhishek Singh"
                style={styles.input}
                required
              />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                placeholder="yourname@example.com"
                style={styles.input}
                required
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                placeholder="Enter password"
                style={styles.input}
                required
              />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Phone</label>
              <input
                type="tel"
                name="phone"
                onChange={handleChange}
                placeholder="9876543210"
                style={styles.input}
                required
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>College</label>
              <select
                name="college"
                onChange={handleChange}
                style={styles.input}
                required
              >
                <option value="">Select College</option>
                <option value="Amabalika Institute">Amabalika Institute</option>
                <option value="SMS College">SMS College</option>
                <option value="BBD University">BBD University</option>
                <option value="SRMU">SRMU</option>
                <option value="Integral University">Integral University</option>
              </select>
            </div>

            <div style={styles.col}>
              <label style={styles.label}>Course</label>
              <select
                name="course"
                onChange={handleChange}
                style={styles.input}
                required
              >
                <option value="">Select Course</option>
                <option value="btech">B.Tech</option>
                <option value="bsc">B.Sc</option>
                <option value="bcom">B.Com</option>
                <option value="mba">MBA</option>
                <option value="mca">MCA</option>
              </select>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Branch</label>
              <input
                type="text"
                name="branch"
                onChange={handleChange}
                placeholder="CSE / ECE / MBA..."
                style={styles.input}
                required
              />
            </div>
            <div style={styles.col}>
              <label style={styles.label}>Session</label>
              <select
                name="session"
                onChange={handleChange}
                style={styles.input}
                required
              >
                <option value="">Select Session</option>
                {data.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginTop: "20px" }}>
            <button type="submit" style={styles.button}>
              ✅ Register Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ✅ Integrated CSS Styles
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f8fafc",
    padding: "30px",
  },
  card: {
    width: "100%",
    maxWidth: "720px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
    overflow: "hidden",
  },
  header: {
    background: "linear-gradient(135deg, #0d6efd, #4e9eff)",
    color: "white",
    padding: "25px",
    textAlign: "center",
  },
  subtitle: {
    fontSize: "0.9rem",
    opacity: 0.9,
    marginTop: "5px",
  },
  body: {
    padding: "25px",
  },
  row: {
    display: "flex",
    gap: "20px",
    marginBottom: "15px",
  },
  col: {
    flex: 1,
  },
  label: {
    fontWeight: 600,
    fontSize: "0.9rem",
    marginBottom: "5px",
    display: "block",
  },
  input: {
    width: "100%",
    borderRadius: "8px",
    padding: "10px",
    border: "1px solid #ced4da",
    outline: "none",
    transition: "all 0.3s ease",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg, #0d6efd, #4e9eff)",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: 600,
    color: "white",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default Registration;
