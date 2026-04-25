import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ReportGeneration = () => {
  const [data, setData] = useState([]);

  const handlefetch = async () => {
    const res = await axios.get('http://localhost:5000/api/exams/report');
    setData(Array.isArray(res.data) ? res.data : [res.data]);
  };

  useEffect(() => {
    handlefetch();
  }, []);

  const handlePrint = (item) => {
    const printWindow = window.open('', '', 'width=900,height=650');
    printWindow.document.write(`
      <html>
        <head>
          <title>Exam Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h2 { color: #6f42c1; margin-bottom: 20px; }
            table { border-collapse: collapse; width: 100%; margin-top: 20px; }
            td, th { border: 1px solid #6f42c1; padding: 10px; text-align: left; }
            th { background-color: #f3e8ff; }
          </style>
        </head>
        <body>
          <h2>Exam Report - ${item.examTitle}</h2>
          <table>
            <tr><th>Examinee Name</th><td>${item.examineeName}</td></tr>
            <tr><th>Email</th><td>${item.examineeEmail}</td></tr>
            <tr><th>Total Marks</th><td>${item.totalMarks}</td></tr>
            <tr><th>Passing Marks</th><td>${item.passingMarks}</td></tr>
            <tr><th>Score</th><td>${item.score}</td></tr>
            <tr><th>Status</th><td>${item.status}</td></tr>
            <tr><th>Date of Exam</th><td>${item.attemptedAt}</td></tr>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="row py-4 px-3">
        <div className="col-sm-10 mx-auto">
          <div className="d-flex align-items-center mb-3">
            <i
              className="fa-solid fa-file-lines"
              style={{ fontSize: '28px', color: '#6f42c1', marginRight: '12px' }}
            ></i>
            <h2 className="fw-bold text-dark m-0" style={{color:'#2c6c86ff'}}>Report Generation</h2>
          </div>

          {/* Card */}
          <div className="card shadow-lg border-0 rounded-3">
            <div className="card-body">
              <table className="table align-middle table-hover">
                <thead className="table-light">
                  <tr>
                    <th>S.N</th>
                    <th>Exam Name</th>
                    <th>Examinee</th>
                    <th>Total Marks</th>
                    <th>Score</th>
                    <th>Passing</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, i) => (
                    <tr key={item._id}>
                      <td className="fw-semibold">{i + 1}</td>
                      <td>{item.examTitle}</td>
                      <td>{item.examineeName}</td>
                      <td>{item.totalMarks}</td>
                      <td>
                        <span
                          className={`badge px-3 py-2 ${
                            item.score >= item.passingMarks
                              ? 'bg-success'
                              : 'bg-danger'
                          }`}
                        >
                          {item.score}
                        </span>
                      </td>
                      <td>{item.passingMarks}</td>
                      <td>
                        <span
                          className={`badge rounded-pill ${
                            item.status === 'Pass'
                              ? 'bg-success'
                              : 'bg-danger'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>
                        {new Date(item.attemptedAt).toLocaleString()}
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary d-flex align-items-center"
                          onClick={() => handlePrint(item)}
                        >
                          <i className="fa-solid fa-print me-2"></i>
                          Generate
                        </button>
                      </td>
                    </tr>
                  ))}
                  {data.length === 0 && (
                    <tr>
                      <td colSpan="9" className="text-center text-muted py-4">
                        <i className="fa-solid fa-circle-info me-2"></i>
                        No Reports Available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportGeneration;
