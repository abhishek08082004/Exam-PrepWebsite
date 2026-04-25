
import axios from 'axios';
import React, { useEffect, useState } from 'react';

const MyResult = () => {
  const [data, setData] = useState([]);
  const userId = localStorage.getItem('userId');

  const handleFetch = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/exams/exams/${userId}`);
      console.log('Fetched Data:', res.data);
      const result = Array.isArray(res.data.message) ? res.data.message : [res.data.message];
      setData(result);
    } catch (error) {
      console.error('Fetch Error:', error);
    }
  };

  useEffect(() => {
    handleFetch();
  }, []);

  return (
    <div className="container my-5">
      <div className="card custom-card shadow-sm rounded-4 p-4">
        <h3 className="text-center fw-bold mb-4" style={{ color: '#6f42c1' }}>
          🧾 My Exam Results
        </h3>

        <div className="table-responsive">
          <table className="table stylish-table align-middle text-center">
            <thead className="table-header text-uppercase">
              <tr>
                <th>S.N.</th>
                <th>Exam</th>
                <th>Name</th>
                <th>Total</th>
                <th>Score</th>
                <th>Passing</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.filter(item => item && item.examId)
                .map((item, i) => (
                  <tr key={item._id}>
                    <td>{i + 1}</td>
                    <td>{item.examId?.title || 'N/A'}</td>
                    <td>{item.examineeId?.name || item.examineeId}</td>
                    <td>{item.totalMarks}</td>
                    <td>{item.score}</td>
                    <td>{item.passingMarks}</td>
                    <td>
                      <span
                        className={`badge status-badge ${
                          item.status === 'Pass' ? 'bg-success' : 'bg-danger'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-muted py-4">
                    <div className="empty-state">
                      <p className="mb-0">📭 No results found.</p>
                      <small>Check back after taking some exams.</small>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Embedded CSS */}
      <style>{`
        .custom-card {
          background: #fff;
          border: 1px solid #e0e0e0;
        }

        .table-header {
          background-color: #f3f0ff;
          color: #5e35b1;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .stylish-table th,
        .stylish-table td {
          vertical-align: middle;
          font-size: 0.95rem;
        }

        .status-badge {
          font-size: 0.85rem;
          padding: 0.45em 0.8em;
          border-radius: 1rem;
          font-weight: 600;
        }

        .empty-state {
          text-align: center;
          font-size: 1.1rem;
          color: #888;
        }

        .empty-state small {
          display: block;
          font-size: 0.85rem;
          margin-top: 4px;
          color: #aaa;
        }
      `}</style>
    </div>
  );
};

export default MyResult;

