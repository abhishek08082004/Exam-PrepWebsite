import axios from 'axios';
import React, { useState, useEffect } from 'react';

const Examinee = () => {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    number: '',
    address: '',
    college: '',
    qualification: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [editFormVisible, setEditFormVisible] = useState(false);

  useEffect(() => {
    handlefetch();
  }, []);

  const handlefetch = async () => {
    const res = await axios.get('http://localhost:5000/api/examinee');
    setData(res.data);
  };

  const handleDelete = async (id) => {
    const res = await axios.delete(`http://localhost:5000/api/examinee/${id}`);
    if (res) {
      alert("Deleted Successfully");
    } else {
      alert("Try Again Later");
    }
    handlefetch();
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      email: item.email,
      number: item.number,
      address: item.address,
      college: item.college,
      qualification: item.qualification,
    });
    setEditingId(item._id);
    setEditFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingId) return;
    try {
      await axios.put(`http://localhost:5000/api/examinee/${editingId}`, form);
      alert('Examinee Updated Successfully');
      setForm({
        name: '',
        email: '',
        number: '',
        address: '',
        college: '',
        qualification: ''
      });
      setEditingId(null);
      setEditFormVisible(false);
      handlefetch();
    } catch (error) {
      console.error("Error updating examinee:", error);
      alert("Error updating examinee");
    }
  };

  return (
    <>
      {/* Embedded Styles */}
      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
        }

        .card {
          box-shadow: 0 4px 8px rgba(111, 66, 193, 0.2);
          border-radius: 8px;
          transition: transform 0.3s ease;
        }

        .card:hover {
          transform: translateY(-2px);
        }

        .btn-primary-custom {
          background: linear-gradient(to right, #6f42c1, #9b59b6);
          border: none;
          color: white;
          font-weight: 500;
          border-radius: 25px;
          padding: 8px 18px;
          transition: background 0.3s ease, transform 0.2s ease;
        }

        .btn-primary-custom:hover {
          background: linear-gradient(to right, #5e35b1, #8e44ad);
          transform: scale(1.05);
        }

        .btn-cancel {
          background: #f8f9fa;
          border: 1px solid #ccc;
          color: #6c757d;
          border-radius: 25px;
          padding: 8px 18px;
          font-weight: 500;
          margin-left: 10px;
        }

        .btn-cancel:hover {
          background: #e2e6ea;
          color: #343a40;
        }

        .thead-light-purple {
          background-color: #e9dcf9;
          color: #6f42c1;
          font-weight: 600;
        }

        .table-striped > tbody > tr:nth-of-type(odd) {
          background-color: #f4f1fa;
        }

        .form-control:focus {
          border-color: #6f42c1;
          box-shadow: 0 0 0 0.2rem rgba(111, 66, 193, 0.25);
        }
      `}</style>

      <div className='container-fluid p-0'>
        {editFormVisible && (
          <div className="card mb-3">
            <div className="card-body">
              <h3 className="fw-bold" style={{ color: "#6f42c1" }}>Edit Examinee</h3>
              <form className="border p-3 rounded" onSubmit={handleSubmit}>
                <div className="row mb-3">
                  <div className="col-sm-4">
                    <input className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
                  </div>
                  <div className="col-sm-4">
                    <input className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
                  </div>
                  <div className="col-sm-4">
                    <input className="form-control" name="number" value={form.number} onChange={handleChange} placeholder="Number" required />
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-sm-4">
                    <input className="form-control" name="address" value={form.address} onChange={handleChange} placeholder="Address" />
                  </div>
                  <div className="col-sm-4">
                    <input className="form-control" name="college" value={form.college} onChange={handleChange} placeholder="College" />
                  </div>
                  <div className="col-sm-4">
                    <input className="form-control" name="qualification" value={form.qualification} onChange={handleChange} placeholder="Qualification" />
                  </div>
                </div>
                <button type="submit" className="btn-primary-custom mb-1 me-2">Update</button>
                <button type="button" className="btn-cancel" onClick={() => setEditFormVisible(false)}>Cancel</button>
              </form>
            </div>
          </div>
        )}

        <div className="card">
          <div className="card-body">
            <div className="row">
              <div className="col-sm-12">
                <h3 className="fw-bold" style={{ color: "#2c6c86ff" }}>Examinee Details</h3>
              </div>
            </div>
            <div className="row mt-3">
              <div className="col-sm-12">
                <table className="table table-bordered table-striped text-center">
                  <thead className="thead-light-purple">
                    <tr>
                      <th>S.No.</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>College</th>
                      <th>Course</th>
                      <th>Branch</th>
                      <th>Phone</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((item, i) => (
                      <tr key={item._id}>
                        <td>{i + 1}</td>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.college}</td>
                        <td>{item.course}</td>
                        <td>{item.branch}</td>
                        <td>{item.phone}</td>
                        <td>
                          <button className="btn-primary-custom me-2" onClick={() => handleEdit(item)}>Edit</button>
                          <button className="btn-cancel" onClick={() => handleDelete(item._id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {data.length === 0 && <p className="text-center mt-3">No examinee data found.</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Examinee;
