import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const Subject = () => {
  const [form, setForm] = useState({
    name: '',
    description: ''
  });

  const [id, setId] = useState({ id: '' });
  const [edit, setEdit] = useState(false);
  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (edit) {
        await axios.put(`http://localhost:5000/api/Subject/${id.id}`, form);
        alert("Updated Successfully");
      } else {
        await axios.post('http://localhost:5000/api/Subject', form);
        alert("Added Successfully");
      }
      setForm({ name: '', description: '' });
      setEdit(false);
      setId({ id: '' });
      handleFetch();
    } catch (er) {
      alert("Subject not Added");
      console.log(er);
    }
  };

  const handleFetch = async () => {
    const res = await axios.get('http://localhost:5000/api/Subject');
    setData(res.data);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/Subject/${id}`);
      alert("Subject Deleted Successfully");
      handleFetch();
    } catch (er) {
      alert("Sorry, try again later");
      console.log(er);
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      description: item.description
    });
    setEdit(true);
    setId({ id: item._id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Embedded custom styling */}
      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
        }

        .card {
          box-shadow: 0 4px 16px rgba(50, 142, 200, 0.1);
          border-radius: 12px;
          transition: transform 0.3s ease;
        }

        .card:hover {
          transform: translateY(-2px);
        }

        .btn-purple {
          background: linear-gradient(90deg, #3a7fb0ff, #35539fff);
          color: white;
          border: none;
          border-radius: 25px;
          padding: 8px 20px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .btn-purple:hover {
          background: linear-gradient(90deg, #153c7eff, #4782eaff);
          transform: scale(1.05);
        }

        .btn-cancel {
          background-color: #f8f9fa;
          border: 1px solid #ccc;
          color: #6c757d;
          border-radius: 25px;
          padding: 8px 20px;
          font-weight: 500;
        }

        .btn-cancel:hover {
          background-color: #e2e6ea;
          color: #343a40;
        }

        .table thead {
          background-color: #e9dcf9;
          color: #459fe4ff;
          font-weight: 600;
        }

        .form-control:focus {
          border-color: #6f42c1;
          box-shadow: 0 0 0 0.2rem rgba(111, 66, 193, 0.25);
        }
      `}</style>

      <div className="container mt-5">
        <div className="card p-4">
          <h4 className="text-center mb-3 fw-bold" style={{ color: '#40819bff' }}>
            {edit ? 'Edit Subject' : 'Add New Subject'}
          </h4>
          <form className="form-group" onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                id="name"
                name="name"
                className="form-control"
                type="text"
                placeholder="Subject Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <textarea
                id="description"
                name="description"
                onChange={handleChange}
                value={form.description}
                className="form-control"
                rows="4"
                placeholder="Subject Description"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-purple me-2">
              {edit ? 'Update' : 'Submit'}
            </button>
            {edit && (
              <button
                type="button"
                className="btn-cancel"
                onClick={() => {
                  setForm({ name: '', description: '' });
                  setEdit(false);
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>
      </div>

      <div className="container mt-5 mb-5">
        <div className="card p-4">
          <h4 className="text-center mb-4 fw-bold" style={{ color: '#40819bff' }}>Subject List</h4>
          <table className="table table-bordered text-center">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, i) => (
                <tr key={item._id}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted">No subjects available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Subject;
