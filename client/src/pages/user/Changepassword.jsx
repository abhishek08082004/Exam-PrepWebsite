import axios from 'axios'
import React, { useState } from 'react'

const Changepassword = () => {
  const id = localStorage.getItem('userId');
  const [form, setForm] = useState({
    op: '',
    np: '',
    cnp: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:5000/api/examinee/Change/${id}`, form);
      alert(res.data.message);
    } catch (er) {
      console.log(er);
    }
  };

  // Inline style objects
  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #eef2f3, #d9e4ec)",
      padding: "20px",
    },
    card: {
      background: "#fff",
      borderRadius: "15px",
      padding: "35px 30px",
      width: "100%",
      maxWidth: "450px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
      transition: "transform 0.2s ease-in-out",
    },
    title: {
      fontSize: "1.6rem",
      fontWeight: "700",
      textAlign: "center",
      background: "linear-gradient(45deg, #4e73df, #1cc88a)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "5px",
    },
    subtitle: {
      textAlign: "center",
      color: "#6c757d",
      marginBottom: "20px",
      fontSize: "0.95rem",
    },
    input: {
      borderRadius: "10px",
      padding: "10px 12px",
      border: "1px solid #ced4da",
      marginBottom: "15px",
      width: "100%",
      transition: "all 0.2s ease-in-out",
    },
    button: {
      background: "linear-gradient(45deg, #4e73df, #1cc88a)",
      border: "none",
      padding: "12px",
      fontWeight: "600",
      borderRadius: "10px",
      color: "#fff",
      width: "100%",
      cursor: "pointer",
      transition: "all 0.3s ease",
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🔒 Change Password</h2>
        <p style={styles.subtitle}>Update your account password securely</p>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Current Password</label>
            <input
              type="password"
              name="op"
              style={styles.input}
              placeholder="Enter current password"
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>New Password</label>
            <input
              type="password"
              name="np"
              style={styles.input}
              placeholder="Enter new password"
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Confirm New Password</label>
            <input
              type="password"
              name="cnp"
              style={styles.input}
              placeholder="Re-enter new password"
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) =>
              (e.target.style.background =
                "linear-gradient(45deg, #1cc88a, #4e73df)")
            }
            onMouseOut={(e) =>
              (e.target.style.background =
                "linear-gradient(45deg, #4e73df, #1cc88a)")
            }
          >
            🔄 Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default Changepassword;
