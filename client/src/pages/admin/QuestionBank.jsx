import React, { useEffect, useState } from "react";
import axios from "axios";

const QuestionBank = () => {
  const [formData, setFormdata] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
    subject: "",
  });

  const [subjects, setSubjects] = useState([]);
  const [id, setId] = useState({ id: "" });
  const [editForm, setEditForm] = useState(false);
  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setFormdata({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editForm) {
        const res = await axios.put(
          `http://localhost:5000/api/question/${id.id}`,
          formData
        );
        if (res) {
          alert("Question updated successfully");
        }
      } else {
        const res = await axios.post(
          "http://localhost:5000/api/question",
          formData
        );
        if (res) {
          alert("Question added successfully");
        }
      }

      setFormdata({
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctAnswer: "",
        subject: "",
      });
      setEditForm(false);
      setId({ id: "" });
      handleFetch();
    } catch (err) {
      console.log(err);
      alert("Sorry, try again later");
    }
  };

  const handleFetch = async () => {
    const res = await axios.get("http://localhost:5000/api/Question");
    setData(res.data.data);

    const res1 = await axios.get("http://localhost:5000/api/Subject");
    setSubjects(res1.data);
  };

  useEffect(() => {
    handleFetch();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/question/${id}`
      );
      if (res) {
        alert("Deleted Successfully");
        handleFetch();
      }
    } catch (err) {
      alert("Try Again Later");
    }
  };

  const handleEdit = (q) => {
    setFormdata({
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctAnswer: q.correctAnswer,
      subject: q.subject?._id || "",
    });
    setId({ id: q._id });
    setEditForm(true);
  };

  return (
    <div className="question-bank-container">
      {/* ✅ Embedded CSS inside component */}
      <style>{`
        .question-bank-container {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: 20px;
          background: #f9f9fc;
        }
        .card {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0px 4px 10px rgba(116, 28, 28, 0.08);
          padding: 20px;
          margin-bottom: 20px;
        }
        .card h5, .card h3 {
          color: #4b0082;
          font-weight: 600;
        }
        .form-control, .form-select, textarea {
          border-radius: 8px;
          border: 1px solid #ccc;
          padding: 10px;
          transition: all 0.2s;
        }
        .form-control:focus, .form-select:focus, textarea:focus {
          border-color: #4b0082;
          box-shadow: 0 0 5px rgba(75,0,130,0.3);
        }
        button {
          border-radius: 8px;
          padding: 8px 16px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .btn-primary {
          background: #4b0082;
          color: white;
          border: none;
        }
        .btn-primary:hover {
          background: #390064;
        }
        .btn-edit {
          background: #007bff;
          color: white;
          border: none;
        }
        .btn-edit:hover {
          background: #0056b3;
        }
        .btn-delete {
          background: #dc3545;
          color: white;
          border: none;
        }
        .btn-delete:hover {
          background: #a71d2a;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        th, td {
          padding: 10px;
          border: 1px solid #ddd;
          text-align: center;
        }
        thead {
          background: #f3e8ff;
          color: #4b0082;
        }
      `}</style>

      {/* Add/Edit Question Form */}
      <div className="card">
        <form onSubmit={handleSubmit}>
          <h5 style={{color:'#40819bff', fontWeight:'700'}}>{editForm ? "✏️ Edit Question" : " + Add Question"}</h5>

          <label className="mt-2">Question</label>
          <textarea
            name="question"
            value={formData.question}
            onChange={handleChange}
            required
            className="form-control"
            placeholder="Enter Question Here"
          ></textarea>

          <div className="row mt-2">
            <input
              type="text"
              name="optionA"
              placeholder="a.) Option 1"
              className="form-control mb-2"
              value={formData.optionA}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="optionB"
              placeholder="b.) Option 2"
              className="form-control mb-2"
              value={formData.optionB}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="optionC"
              placeholder="c.) Option 3"
              className="form-control mb-2"
              value={formData.optionC}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="optionD"
              placeholder="d.) Option 4"
              className="form-control mb-2"
              value={formData.optionD}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row mt-2">
            <input
              name="correctAnswer"
              className="form-control mb-2"
              placeholder="Correct Option"
              value={formData.correctAnswer}
              onChange={handleChange}
              required
            />
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="form-select mb-2"
              required
            >
              <option value="">Select Subject</option>
              {subjects.map((sub) => (
                <option key={sub._id} value={sub._id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary mt-2">
            {editForm ? "Update Question" : "Add Question"}
          </button>
        </form>
      </div>

      {/* Question List */}
      <div className="card">
        <h3 style={{color:'#40819bff', fontWeight:'700'}}>📋 Question List</h3>
        <table>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Question</th>
              <th>Subject</th>
              <th>Option 1</th>
              <th>Option 2</th>
              <th>Option 3</th>
              <th>Option 4</th>
              <th>Correct Option</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((q, index) => (
              <tr key={q._id}>
                <td>{index + 1}</td>
                <td>{q.question}</td>
                <td>{q.subject?.name}</td>
                <td>{q.optionA}</td>
                <td>{q.optionB}</td>
                <td>{q.optionC}</td>
                <td>{q.optionD}</td>
                <td>{q.correctAnswer}</td>
                <td>
                  <button
                    className="btn-edit me-2"
                    onClick={() => handleEdit(q)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(q._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="9">No questions found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QuestionBank;
