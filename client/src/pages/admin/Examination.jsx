import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Examination = () => {
  const [formData, setFormData] = useState({
    examName: '',
    date: '',
    time: '',
    duration: '',
    totalMarks: '',
    passingMarks: '',  
    sessionId: '',
    status: 'Scheduled',
    questionDistribution: [{ subject: '', numberOfQuestions: '' }],
  });
  const [subjects, setSubjects] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState('');
  const [exams, setExams] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingExamId, setEditingExamId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [subjectRes, sessionRes, examRes] = await Promise.all([
        axios.get('http://localhost:5000/api/Subject'),
        axios.get('http://localhost:5000/api/Session'),
        axios.get('http://localhost:5000/api/exams/exams')
      ]);
      setSubjects(subjectRes.data || []);
      setSessions(sessionRes.data || []);
      setExams(examRes.data || []);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load subjects or sessions');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleQuestionDistChange = (index, e) => {
    const updated = [...formData.questionDistribution];
    updated[index][e.target.name] = e.target.value;
    setFormData({ ...formData, questionDistribution: updated });
    setError('');
  };

  const addDistributionField = () => {
    setFormData({
      ...formData,
      questionDistribution: [...formData.questionDistribution, { subject: '', numberOfQuestions: '' }],
    });
  };

  const removeDistributionField = (index) => {
    if (formData.questionDistribution.length === 1) {
      setError('At least one subject is required');
      return;
    }
    const updated = [...formData.questionDistribution];
    updated.splice(index, 1);
    setFormData({ ...formData, questionDistribution: updated });
  };

  const validateForm = () => {
    if (!formData.examName || !formData.date || !formData.time || !formData.duration || !formData.totalMarks || !formData.passingMarks || !formData.sessionId) {
      return 'All fields are required';
    }
    if (parseInt(formData.passingMarks) > parseInt(formData.totalMarks)) {
      return 'Passing marks cannot exceed total marks';
    }
    if (formData.questionDistribution.some(dist => !dist.subject || !dist.numberOfQuestions || parseInt(dist.numberOfQuestions) <= 0)) {
      return 'All question distributions must have a valid subject and number of questions';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      if (isEditing && editingExamId) {
        await axios.put(`http://localhost:5000/api/exams/${editingExamId}`, formData);
        alert('Exam Updated Successfully');
      } else {
        await axios.post('http://localhost:5000/api/exams', formData);
        alert('Exam Created Successfully');
      }

      setFormData({
        examName: '',
        date: '',
        time: '',
        duration: '',
        totalMarks: '',
        passingMarks: '',
        sessionId: '',
        status: 'Scheduled',
        questionDistribution: [{ subject: '', numberOfQuestions: '' }],
      });
      setIsEditing(false);
      setEditingExamId(null);
      fetchData();
    } catch (err) {
      console.error('Error submitting form:', err);
      setError(err.response?.data?.error || 'Error submitting form');
    }
  };

  const handleDelete = async (id) => {
    const res = await axios.delete(`http://localhost:5000/api/exams/${id}`);
    if (res) {
      alert("Deleted Successfully");
      fetchData();
    } else {
      alert("Try Again Later");
    }
  };

  const handleEdit = (exam) => {
    setFormData({
      examName: exam.title,
      totalMarks: exam.totalMarks,
      passingMarks: exam.passingMarks,
      date: exam.date,
      time: exam.time,
      duration: exam.duration,
      sessionId: exam.sessionId._id,
      status: exam.status,
      questionDistribution: exam.questionDistribution || [{ subject: '', numberOfQuestions: '' }],
    });
    setEditingExamId(exam._id);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="exam-container">
      {/* Embedded styles */}
      <style>{`
        .exam-container {
          padding: 20px;
          background: #f8f9fa;
          min-height: 100vh;
        }
        .card {
          border-radius: 12px;
          border: none;
        }
        .title {
          color: #437090ff;
        }
        .sub-title {
          color: #437090ff;
        }
        .table-purple {
          background: #6f42c1;
        }
        .btn-primary {
          background: #6f42c1;
          border: none;
        }
        .btn-primary:hover {
          background: #542d91;
        }
        .btn-outline-primary:hover {
          background: #6f42c1;
          color: white;
        }
        .btn-outline-danger:hover {
          background: #dc3545;
          color: white;
        }
        table thead th {
          color: white;
        }
      `}</style>

      {/* Create Exam Form */}
      <div className="card shadow-sm p-4">
        <h3 className="fw-bold title">{isEditing ? 'Edit Examination' : 'Create Examination'}</h3>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} className="mt-3">
          <div className="row g-3">
            <div className="col-sm-4">
              <input type="text" className="form-control" name="examName" placeholder="Exam Name" value={formData.examName} onChange={handleChange} required />
            </div>
            <div className="col-sm-4">
              <input type="number" className="form-control" name="totalMarks" placeholder="Total Marks" value={formData.totalMarks} onChange={handleChange} min="1" required />
            </div>
            <div className="col-sm-4">
              <input type="number" className="form-control" name="passingMarks" placeholder="Passing Marks" value={formData.passingMarks} onChange={handleChange} min="1" required />
            </div>
          </div>

          <div className="row g-3 mt-1">
            <div className="col-sm-4">
              <input type="date" className="form-control" name="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="col-sm-4">
              <input type="time" className="form-control" name="time" value={formData.time} onChange={handleChange} required />
            </div>
            <div className="col-sm-4">
              <input type="number" className="form-control" name="duration" placeholder="Duration (minutes)" value={formData.duration} onChange={handleChange} min="1" required />
            </div>
          </div>

          <div className="row g-3 mt-1">
            <div className="col-sm-6">
              <select className="form-select" name="sessionId" value={formData.sessionId} onChange={handleChange} required>
                <option value="">Select Session</option>
                {sessions.map((s) => (
                  <option key={s._id} value={s._id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="col-sm-6">
              <select className="form-select" name="status" value={formData.status} onChange={handleChange} required>
                <option value="Scheduled">Scheduled</option>
                <option value="Draft">Draft</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>

          <hr />
          <h5 className="fw-bold sub-title">Question Distribution</h5>
          {formData.questionDistribution.map((item, index) => (
            <div className="row g-3 mb-1" key={index}>
              <div className="col-md-6">
                <select className="form-select" name="subject" value={item.subject} onChange={(e) => handleQuestionDistChange(index, e)} required>
                  <option value="">Select Subject</option>
                  {subjects.map((sub) => (
                    <option key={sub._id} value={sub._id}>{sub.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <input type="number" className="form-control" name="numberOfQuestions" placeholder="No. of Questions" value={item.numberOfQuestions} onChange={(e) => handleQuestionDistChange(index, e)} min="1" required />
              </div>
              <div className="col-md-2">
                <button type="button" className="btn btn-outline-danger w-100" onClick={() => removeDistributionField(index)}>Remove</button>
              </div>
            </div>
          ))}

          <div className="mt-2">
            <button type="button" className="btn btn-outline-primary" onClick={addDistributionField}>+ Add Subject</button>
          </div>

          <button type="submit" className="btn btn-primary mt-3">
            {isEditing ? 'Update Exam' : 'Create Exam'}
          </button>
        </form>
      </div>

      {/* Exam Details */}
      <div className="card shadow-sm mt-4 p-3">
        <h3 className="fw-bold title">Examination Details</h3>
        <table className="table table-hover table-striped mt-3 text-center align-middle">
          <thead className="table-purple">
            <tr>
              <th style={{fontWeight:'700'}}>S.No.</th>
              <th style={{fontWeight:'700'}}>Exam Name</th>
              <th style={{fontWeight:'700'}}>Total Marks</th>
              <th style={{fontWeight:'700'}}>Passing Marks</th>
              <th style={{fontWeight:'700'}}>Date</th>
              <th style={{fontWeight:'700'}}>Time</th>
              <th style={{fontWeight:'700'}}>Duration</th>
              <th style={{fontWeight:'700'}}>Session</th>
              <th style={{fontWeight:'700'}}>Status</th>
              <th style={{fontWeight:'700'}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {exams.map((exam, index) => (
              <tr key={exam._id}>
                <td>{index + 1}</td>
                <td>{exam.title}</td>
                <td>{exam.totalMarks}</td>
                <td>{exam.passingMarks}</td>
                <td>{exam.date}</td>
                <td>{exam.time}</td>
                <td>{exam.duration}</td>
                <td>{exam.sessionId?.name || 'N/A'}</td>
                <td>
                  <span className={`badge bg-${exam.status === "Scheduled" ? "success" : exam.status === "Draft" ? "secondary" : "danger"}`}>
                    {exam.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-warning me-2" onClick={() => handleEdit(exam)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(exam._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Examination;
