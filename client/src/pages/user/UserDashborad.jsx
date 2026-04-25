import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom'; // Correct import
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const UserDashborad = () => {



const role = localStorage.getItem('userRole')
if(role == "user"){
  var email = localStorage.getItem('userEmail')
}else{
  window.location.href = '/'
}

const getGreeting = () =>{

  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';

};

const handlelogout = ()=>{

  localStorage.removeItem('userEmail')
  localStorage.removeItem('userRole')
  localStorage.removeItem('userId')
  window.location.href='/'
}











  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      
      {/* Sidebar */}
      <div className="color text-white p-2" style={{ width: '250px' }}>
        <h4 className="text-center mb-4 fw-bold">
          <i className="fas fa-user-shield me-2 mt-3"></i> User Panel
        </h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-2 mt-5 ">
            <Link to="/UserDashboard/Myexams" className="nav-link text-white">
              <i className="fas fa-calendar-alt me-2"></i> My Exam
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/UserDashboard/Myresult" className="nav-link text-white">
              <i className="fas fa-book me-2"></i> My Result
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/UserDashboard/Changepassword" className="nav-link text-white">
              <i className="fas fa-user me-2"></i> change Password
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/UserDashboard/Message" className="nav-link text-white">
              <i className="fas fa-file-alt me-2"></i> message
            </Link>
          </li>
         
          
          
          <li className="nav-item mt-3">
            <Link to="#" className="nav-link text-dark fw-bold" onClick={()=>{handlelogout()}}>
              <i className="fas fa-sign-out-alt me-2"></i> Logout
            </Link>
          </li>
          <br/><br/><br/><br/><br/>
                    <li className="nav-item  mt-5" >
                    
                                </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 ">
        {/* Topbar */}
        <nav className="navbar navbar-expand-lg navbar-dark color px-4">
          <div className="navbar-brand ms-auto">
            <i className="fas fa-user-cog " ></i>    
                                                  User Dashboard
          </div>
        </nav>

           <Outlet/>
            </div>
          </div>
        

      
    
  );
};

export default UserDashborad;
