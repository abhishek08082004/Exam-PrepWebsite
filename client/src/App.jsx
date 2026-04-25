
import './App.css'
import React from 'react'
import {BrowserRouter as Router , Routes , Route} from 'react-router';
import Login from './pages/Login';
import AdminLogin from './pages/admin/AdminLogin';
import Registration from './pages/Registration';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserDashborad from './pages/user/UserDashborad';
import Session from './pages/admin/Session';
import Examinee from './pages/admin/Examinee';
import Subject from './pages/admin/Subject';
import Examination from './pages/admin/Examination';
import QuestionBank from './pages/admin/QuestionBank';
import Myexams from './pages/user/Myexams';
import Myresult from './pages/user/Myresult';
import Getexams from './pages/user/Getexams';
import Message from './pages/user/Message';
import Changepassword from './pages/user/Changepassword';
import Dashboardhome from './pages/user/Dashboardhome';
import Adminhome from './pages/admin/Adminhome';
import ReportGenertatin from './pages/admin/ReportGenertatin';
import AdminChangepassword from './pages/admin/AdminChangepassword';
import MessageReply from './pages/admin/MessageReply';




function App() {
  

  return (
    <>
     
   <Router>
    <Routes>
      <Route path='/' element={<Login/>}> </Route>
      <Route path='/AdminLogin' element={<AdminLogin/>}> </Route>
      <Route path='/Registration' element={<Registration/>}> </Route>
      <Route path='/AdminDashboard' element={<AdminDashboard/>}>


      <Route path='MessageReply' element={<MessageReply/>}></Route>
       <Route path='ReportGeneration' element={<ReportGenertatin/>}></Route>
       <Route index element={<Adminhome/>}></Route> 
        <Route path='AdminChangepassword' element={<AdminChangepassword/>}></Route>    
        <Route path='session' element={<Session/>}></Route>
        <Route path='Examinee' element={<Examinee/>}></Route>
        <Route path='Subject' element={<Subject/>}></Route>
         <Route path='Examination' element={<Examination/>}></Route>
          <Route path='QuestionBank' element={<QuestionBank/>}></Route>
      </Route>
      {/* <Route path='/UserDashboard' element={<UserDashborad/>}></Route> */}
      {/* <Route path='/Session' element={<Session/>}></Route> */}
      <Route path='/Examinee' element={<Examinee/>}></Route>
       
             <Route path='/Examinee' element={<Examinee/>}></Route>
            <Route path='/Subject' element={<Subject/>}></Route>

             <Route path='/Examination' element={<Examination/>}></Route>
            


          {/* userRoutes Starts */}

           <Route path='/UserDashboard' element={<UserDashborad/>}>
              <Route index element={<Dashboardhome/>}></Route>        
             <Route path='Myexams' element={<Myexams/>}></Route>
              <Route path='Myresult' element={<Myresult/>}></Route>
               <Route path='getexam/:id' element={<Getexams/>}></Route>
              <Route path='Message' element={<Message/>}></Route>
               <Route path='Changepassword' element={<Changepassword/>}></Route>
              
           </Route>

                  {/* userRoute Ends */}

    </Routes>
   </Router>
       





    </>
  )
}

export default App
