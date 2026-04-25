import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router';

const Myexams = () => {

 const [data, setData] = useState([]);
 const handlefetch = async()=>{
   
    const res = await axios.get('http://localhost:5000/api/exams/exams')
     setData(res.data)
   //  console.log(res)
 }


 useEffect(()=>{
    handlefetch();
 },[])

 






  return (
    
    

 <div className="container my-5">
      <div className="exam-table-wrapper shadow-sm p-4 bg-white rounded-4">
        <h2 className="fw-bold text-center mb-4 " style={{color:'#6f42c1'}}>📚 My Exams</h2>

        <div className="table-responsive">
          <table className="table table-borderless align-middle text-center">
            <thead className="bg-light text-secondary small text-uppercase">
              <tr>
                <th style={{fontWeight:'700'}}>S.N.</th>
                <th style={{fontWeight:'700'}}>Exam Name</th>
                <th style={{fontWeight:'700'}}>Date</th>
                <th style={{fontWeight:'700'}}>Duration</th>
                <th style={{fontWeight:'700'}}>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((exam, index) => (
                  <tr key={exam._id} className="border-bottom">
                    <td className="text-muted">{index + 1}</td>
                    <td className="fw-semibold">{exam.title}</td>
                    <td>{new Date(exam.date).toLocaleDateString()}</td>
                    <td>{exam.duration} mins</td>
                    <td>
                      <Link
                        to={`/UserDashboard/getexam/${exam._id}`}
                        className="btn btn-sm btn-outline-primary rounded-pill px-3"
                      >
                        🚀 Start
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-muted py-4">
                    No exams found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>






  )
}

export default Myexams