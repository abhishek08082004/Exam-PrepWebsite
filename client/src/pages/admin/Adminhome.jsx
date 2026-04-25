import axios from 'axios';
import React, { useEffect, useState } from 'react';

const AdminHome = () => {


const [data , setData] = useState([]);
const handlefetch = async() =>{

  const res = await axios.get('http://localhost:5000/api/admindashboard/')
    setData(res.data);
}

  useEffect(()=>{

    handlefetch()
  },[])

  console.log(data)






  return (
    <>
      <style>{`
        .admin-home-container {
          max-width: 1000px;
          margin: 3rem auto;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #5fc2e6ff;
          padding: 0 1rem;
        }
        .hello-admin {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 2.5rem;
          text-align: center;
          background: linear-gradient(90deg, #61bad7ff, #3dcbdeff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .cards-row {
          display: flex;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: nowrap;
        }
        .admin-card {
          flex: 1 1 22%;
          background: linear-gradient(135deg, #2f7e8bff 0%, #ffffff 100%);
          border-radius: 14px;
          padding: 2rem 1.8rem;
          box-shadow: 0 8px 20px rgba(46,139,87,0.3);
          color: #114d44;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          user-select: none;
        }
        .admin-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 35px rgba(46,139,87,0.5);
        }
        .card-title {
          font-size: 1.6rem;
          font-weight: 700;
          margin-bottom: 0.7rem;
          user-select: none;
        }
        .card-value {
          font-size: 2.6rem;
          font-weight: 800;
          color: #22543d;
          margin-bottom: 0.8rem;
          user-select: none;
        }
        .card-content {
          font-size: 1rem;
          line-height: 1.4;
          color: #276749;
          user-select: none;
        }
        @media (max-width: 900px) {
          .cards-row {
            flex-wrap: wrap;
            justify-content: center;
          }
          .admin-card {
            flex: 1 1 45%;
            margin-bottom: 1.5rem;
          }
        }
        @media (max-width: 500px) {
          .admin-card {
            flex: 1 1 100%;
          }
        }
      `}</style>

      <div className="admin-home-container">
        <h1 className="hello-admin">Hello Admin 👋</h1>
        <div className="cards-row">
          <div className="admin-card">
            <div className="card-title">Total Exams</div>
            <div className="card-value">{data.totalExams}</div>
            <div className="card-content">
              Number of exams available on the platform.
            </div>
          </div>

          <div className="admin-card">
            <div className="card-title">Total Examinee</div>
            <div className="card-value">{data.totalExaminees}</div>
            <div className="card-content">
              Total number of examinees registered.
            </div>
          </div>

          <div className="admin-card">
            <div className="card-title">Total Questions</div>
            <div className="card-value">{data.totalQuestions}</div>
            <div className="card-content">
              Exams successfully conducted till date.
            </div>
          </div>

          <div className="admin-card">
            <div className="card-title"> Subjects</div>
            <div className="card-value">{data.totalSubject}</div>
            <div className="card-content">
              Exams scheduled to take place soon.
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminHome;
