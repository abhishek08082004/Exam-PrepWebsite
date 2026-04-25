import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Session = () => {
  const [form, setForm] = useState({
    name: '',
    description: '',
  });

  const [id, setId] = useState('');
  const [edit, setEdit] = useState(false);
  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (edit) {
        await axios.put(`http://localhost:5000/api/Session/${id}`, form);
        alert('Updated Successfully');
      } else {
        await axios.post('http://localhost:5000/api/Session', form);
        alert('Added Successfully');
      }
      setForm({ name: '', description: '' });
      setEdit(false);
      setId('');
      fetchSessions();
    } catch (error) {
      alert('Session not Added/Updated');
      console.error(error);
    }
  };

  const fetchSessions = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/Session');
      setData(res.data);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleDelete = async (delId) => {
    try {
      await axios.delete(`http://localhost:5000/api/Session/${delId}`);
      alert('Session Deleted Successfully');
      fetchSessions();
    } catch (error) {
      alert('Sorry, try again later');
      console.error(error);
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      description: item.description,
    });
    setEdit(true);
    setId(item._id);
  };

  return (
    <>
      <style>{`
        .container {
          max-width: 900px;
          margin: 2rem auto;
          padding: 0 1rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
        }
        .card {
          background: white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          border-radius: 8px;
          padding: 2rem;
          margin-bottom: 2rem;
        }
        h2 {
          font-weight: 600;
          margin-bottom: 1.5rem;
          color: #4eb2e0ff; /* seagreen shade */
        }
        form input, form textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1.5px solid #cbd5e0;
          border-radius: 6px;
          font-size: 1rem;
          margin-bottom: 1rem;
          transition: border-color 0.3s ease;
        }
        form input:focus, form textarea:focus {
          outline: none;
          border-color: #47a2dfff; /* seagreen */
          box-shadow: 0 0 8px rgba(71, 171, 213, 0.3);
        }
        button {
          background: linear-gradient(135deg, #195a74ff, #1f7891ff);
          color: white;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        button:hover {
          background: linear-gradient(135deg, #1e4556ff, #42a1c7ff);
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        th, td {
          text-align: left;
          padding: 0.75rem 1rem;
          border-bottom: 1px solid #e2e8f0;
        }
        th {
          background: #e6fffa; /* light seagreen */
          color: #4ba2c4ff;
          font-weight: 600;
        }
        tr:hover {
          background-color: #f0fff4; /* subtle green */
        }
        .action-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-weight: 600;
          padding: 0;
          margin-right: 1rem;
          font-size: 0.9rem;
        }
        .edit-btn {
          color: #2e6d7dff;
        }
        .edit-btn:hover {
          text-decoration: underline;
        }
        .delete-btn {
          color: #e53e3e;
        }
        .delete-btn:hover {
          text-decoration: underline;
        }
        @media (max-width: 600px) {
          .card {
            padding: 1rem;
          }
          form input, form textarea {
            font-size: 0.9rem;
          }
          button {
            width: 100%;
          }
        }
      `}</style>

      <div className="container">
        {/* Form Card */}
        <div className="card">
          <h2>{edit ? 'Edit Session' : 'Create Session'}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Session Name"
              required
            />
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              rows="3"
              required
            />
            <button type="submit">{edit ? 'Update' : 'Add'} Session</button>
          </form>
        </div>

        {/* Table Card */}
        <div className="card">
          <h2>Sessions List</h2>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.length ? (
                  data.map((s, i) => (
                    <tr key={s._id}>
                      <td>{i + 1}</td>
                      <td>{s.name}</td>
                      <td>{s.description}</td>
                      <td>
                        <button
                          className="action-btn edit-btn"
                          onClick={() => handleEdit(s)}
                        >
                          Edit
                        </button>
                        <button
                          className="action-btn btn-success delete-btn"
                          onClick={() => handleDelete(s._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', color: '#718096' }}>
                      No sessions available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Session;
