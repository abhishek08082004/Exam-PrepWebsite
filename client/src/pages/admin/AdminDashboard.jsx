import React from 'react';
import { Link, Outlet } from 'react-router'; // Correct import
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';


const AdminDashboard = () => {





// const role = localStorage.getItem('adminRole')
// if(role == "admin"){
//   var email = localStorage.getItem('adminEmail')
// }else{
//   window.location.href = '/'
// }

document.addEventListener('DOMContentLoaded', () => {
  const role = localStorage.getItem('adminRole');
  if (role === 'admin') {
    const email = localStorage.getItem('adminEmail');
    console.log('Welcome, admin:', email);
  } else {
    window.location.href = '/';
  }
});



const getGreeting = () =>{

  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';

};

const handlelogout = ()=>{
    
  localStorage.removeItem('adminEmail')
  localStorage.removeItem('adminRole')
  localStorage.removeItem('id')
  window.location.href='/'
}




















  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      
      {/* Sidebar */}
      <div className="cols text-white p-3" style={{ width: '250px' }}>
        <h4 className="text-center mb-4 fw-bold">
          <i className="fas fa-user-shield me-2"></i> Admin Panel
        </h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link to="/AdminDashboard/Session" className="nav-link text-white">
              <i className="fas fa-calendar-alt me-2"></i> Session
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/AdminDashboard/Subject" className="nav-link text-white">
              <i className="fas fa-book me-2"></i> Subject
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/AdminDashboard/Examinee" className="nav-link text-white">
              <i className="fas fa-user me-2"></i> Examinee
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/AdminDashboard/Examination" className="nav-link text-white">
              <i className="fas fa-file-alt me-2"></i> Examination
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/AdminDashboard/QuestionBank" className="nav-link text-white">
              <i className="fas fa-question-circle me-2"></i> Question Bank
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/AdminDashboard/ReportGeneration" className="nav-link text-white">
              <i className="fas fa-chart-line me-2"></i> Reports
            </Link>
          </li>
             
             <li className="nav-item mb-2">
            <Link to="/AdminDashboard/MessageReply" className="nav-link text-white">
              <i className="fas fa-chart-line me-2"></i> Message
            </Link>
          </li>




          <li className="nav-item mb-2">
            <Link to="/AdminDashboard/AdminChangepassword" className="nav-link text-white">
              <i className="fas fa-key me-2"></i> Change Password
            </Link>
          </li>
          <li className="nav-item mt-3">
            <Link to="#" className="nav-link text-danger" onClick={()=>{handlelogout()}}>
              <i className="fas fa-sign-out-alt me-2"></i> Logout
            </Link>
          </li><br/><br/><br/><br/><br/>
          <li className="nav-item  mt-5" >
           
                      </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1">
        {/* Topbar */}
        <nav className="navbar navbar-expand-lg navbar-dark cols px-4" style={{width:'100%'}}>
          <div className="navbar-brand ms-auto">
            <i className="fas fa-user-cog " ></i> 
                                                  Admin Dashboard
          </div>
        </nav>

        
         <Outlet/>
       
            </div>
          </div>
        

      
    
  );
};

export default AdminDashboard;
