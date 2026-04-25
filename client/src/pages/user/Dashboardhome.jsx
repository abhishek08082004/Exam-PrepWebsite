import React from 'react';

const Dashboardhome = () => {
  return (
    <>
      <style>{`
        .modern-dashboard {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
        }
        .page-title {
          font-weight: 700;
          font-size: 2.5rem;
          color: #222;
        }
        .subtitle {
          font-size: 1.1rem;
          color: #666;
        }
        .row {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
        .col-md-6, .col-lg-6 {
          flex: 1 1 calc(50% - 1.5rem);
          box-sizing: border-box;
        }
        .modern-card {
          display: flex;
          align-items: center;
          background: #fff;
          border-radius: 12px;
          padding: 1.6rem 2rem;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          transition: transform 0.2s ease;
        }
        .modern-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.12);
        }
        .wide-card {
          width: 100%;
        }
        .card-icon {
          flex-shrink: 0;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
          font-size: 2rem;
          margin-right: 1.5rem;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .bg-blue {
          background-color: #3b82f6;
          box-shadow: 0 4px 8px rgba(59,130,246,0.4);
        }
        .bg-green {
          background-color: #22c55e;
          box-shadow: 0 4px 8px rgba(34,197,94,0.4);
        }
        .bg-yellow {
          background-color: #eab308;
          box-shadow: 0 4px 8px rgba(234,179,8,0.4);
        }
        .bg-red {
          background-color: #ef4444;
          box-shadow: 0 4px 8px rgba(239,68,68,0.4);
        }
        .text-dark {
          color: #333 !important;
        }
        .shadow-blue {
          border-left: 6px solid #3b82f6;
        }
        .shadow-green {
          border-left: 6px solid #22c55e;
        }
        .shadow-yellow {
          border-left: 6px solid #eab308;
        }
        .shadow-red {
          border-left: 6px solid #ef4444;
        }
        h3 {
          font-size: 2.2rem;
          margin: 0 0 0.3rem 0;
          color: #111;
        }
        p {
          font-weight: 600;
          font-size: 1.1rem;
          margin: 0 0 0.3rem 0;
          color: #444;
        }
        small {
          color: #666;
          font-size: 0.9rem;
          line-height: 1.4;
        }
        .motivation-card {
          background: linear-gradient(135deg, #54afecff, #4fcde0ff);
          color: white;
          border-radius: 14px;
          padding: 2rem 2.5rem;
          box-shadow: 0 10px 30px rgba(147, 51, 234, 0.4);
          text-align: center;
        }
        .fw-bold {
          font-weight: 700;
        }
        .mt-5 {
          margin-top: 3rem;
        }
        .mb-0 {
          margin-bottom: 0;
        }
        .mb-2 {
          margin-bottom: 0.5rem;
        }
        @media (max-width: 768px) {
          .col-md-6, .col-lg-6 {
            flex: 1 1 100%;
          }
          .modern-card {
            justify-content: flex-start;
          }
        }
      `}</style>

      <div className="modern-dashboard container my-5">
        <h1 className="page-title mb-4">Welcome Back 👋</h1>
        <p className="subtitle mb-5">Here's a quick overview of your platform performance.</p>

        <div className="row g-4">
          {/* Total Exams */}
          <div className="col-md-6 col-lg-6">
            <div className="modern-card wide-card shadow-blue">
              <div className="card-icon bg-blue">
                <i className="fas fa-user-graduate"></i>
              </div>
              <div>
                <h3>6</h3>
                <p>Total Exams</p>
                <small>You've attempted 6 exams this month. Great job keeping up the pace!</small>
              </div>
            </div>
          </div>

          {/* Passed */}
          <div className="col-md-6 col-lg-6">
            <div className="modern-card wide-card shadow-green">
              <div className="card-icon bg-green">
                <i className="fas fa-check-circle"></i>
              </div>
              <div>
                <h3>4</h3>
                <p>Exams Passed</p>
                <small>You're improving! Keep up your study routine for even better results.</small>
              </div>
            </div>
          </div>

          {/* Failed */}
          <div className="col-md-6 col-lg-6">
            <div className="modern-card wide-card shadow-yellow">
              <div className="card-icon bg-yellow text-dark">
                <i className="fas fa-times-circle"></i>
              </div>
              <div>
                <h3>2</h3>
                <p>Exams Failed</p>
                <small>Don't worry! Learn from mistakes and prepare for the next test!</small>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="col-md-6 col-lg-6">
            <div className="modern-card wide-card shadow-red">
              <div className="card-icon bg-red">
                <i className="fas fa-chart-line"></i>
              </div>
              <div>
                <h3>10%</h3>
                <p>Overall Progress</p>
                <small>You're on your way. Keep practicing to boost this number!</small>
              </div>
            </div>
          </div>
        </div>

        {/* Motivational Banner */}
        <div className="motivation-card mt-5">
          <h2 className="fw-bold mb-2">Keep it up! 🎯</h2>
          <p className="mb-0">
            Every step you take brings you closer to your goals.  
            Stay focused, keep practicing, and don't let temporary setbacks stop your progress.  
            You're building the future — one test at a time!
          </p>
        </div>
      </div>
    </>
  );
};

export default Dashboardhome;
