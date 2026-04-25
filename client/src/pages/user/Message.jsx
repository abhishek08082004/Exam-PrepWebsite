// src/components/ContactA.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Message = () => {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);

  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName') || '';
  const userEmail = localStorage.getItem('userEmail') || '';

  const fetchUserMessages = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/message/user/${userId}`);
      setMessages(res.data.message || []);
    } catch (err) {
      console.error('Error fetching user messages:', err);
    }
  };

  useEffect(() => {
    fetchUserMessages();
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!question.trim()) return alert('Enter a message');
    try {
      await axios.post('http://localhost:5000/api/message', { question, examineeId: userId });
      setQuestion('');
      fetchUserMessages();
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  const editMyMessage = async (id, currentText) => {
    const newText = prompt('Edit your message:', currentText);
    if (newText === null) return;
    try {
      await axios.put(`http://localhost:5000/api/message/edit/${id}`, {
        question: newText,
        role: 'user',
        userId
      });
      fetchUserMessages();
    } catch (err) {
      console.error('Error editing message:', err);
    }
  };

  const deleteByUser = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await axios.put(`http://localhost:5000/api/message/delete/${id}`, {
        role: 'user',
        userId
      });
      fetchUserMessages();
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  // Fix typo in JSX below for delete button onClick
  const deleteMessage = (id) => {
    deleteByUser(id);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          background: #f5f8fa;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #2d3748;
        }
        .modern-container {
          max-width: 900px;
          margin: 2rem auto;
          padding: 0 1rem;
        }
        .card {
          background: white;
          border-radius: 10px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          padding: 2rem;
          margin-bottom: 2rem;
          transition: box-shadow 0.3s ease;
        }
        .card:hover {
          box-shadow: 0 12px 28px rgba(0,0,0,0.12);
        }
        .heading {
          color: #1a202c;
          margin-bottom: 1.25rem;
          font-weight: 700;
          font-size: 1.8rem;
        }
        form {
          display: flex;
          flex-direction: column;
        }
        .input-text {
          font-size: 1rem;
          padding: 0.85rem 1rem;
          border-radius: 8px;
          border: 1.8px solid #cbd5e0;
          margin-bottom: 1rem;
          resize: none;
          transition: border-color 0.3s ease;
          font-family: inherit;
        }
        .input-text:focus {
          outline: none;
          border-color: #38a169;
          box-shadow: 0 0 8px rgba(56, 161, 105, 0.3);
        }
        .btn {
          padding: 0.85rem 1.5rem;
          background: linear-gradient(135deg, #4c99a9ff, #459b97ff);
          border: none;
          border-radius: 8px;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          align-self: flex-start;
          transition: background 0.3s ease;
        }
        .btn:hover {
          background: linear-gradient(135deg, #2cabc4ff, #0b6e7dff);
        }
        .table-container {
          overflow-x: auto;
        }
        .modern-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 1rem;
          min-width: 600px;
        }
        .modern-table th, .modern-table td {
          text-align: left;
          padding: 0.75rem 1rem;
          border-bottom: 1px solid #e2e8f0;
          vertical-align: middle;
        }
        .modern-table thead th {
          background: #c6f6d5;
          color: #22543d;
          font-weight: 700;
        }
        .modern-table tbody tr:hover {
          background-color: #f0fff4;
        }
        .empty-msg {
          text-align: center;
          color: #718096;
          font-style: italic;
          padding: 1rem 0;
        }
        .action-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.25rem;
          font-weight: 700;
          color: #e53e3e;
          transition: color 0.3s ease;
        }
        .action-btn:hover {
          color: #9b2c2c;
        }
        @media (max-width: 640px) {
          .heading {
            font-size: 1.4rem;
          }
          .modern-table {
            min-width: 100%;
            font-size: 0.9rem;
          }
          .btn {
            width: 100%;
            padding: 0.85rem 0;
          }
          form {
            width: 100%;
          }
        }
      `}</style>

      <div className="modern-container">
        <div className="card feedback-card">
          <h2 className="heading fw-bold" style={{color:'#6f42c1'}}>Feedback</h2>
          <form onSubmit={sendMessage}>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Your feedback..."
              rows="3"
              required
              className="input-text"
            />
            <button type="submit" className="btn gradient-btn " >
              Submit Feedback
            </button>
          </form>
        </div>

        <div className="card list-card">
          <h3 className="heading fw-bold" style={{color:'#6f42c1'}}>Your Feedback History</h3>
          <div className="table-container">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>S.N</th>
                  <th>Feedback</th>
                  <th>Admin Reply</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty-msg">
                      No feedback yet
                    </td>
                  </tr>
                ) : (
                  messages.map((msg, idx) => (
                    <tr key={msg._id}>
                      <td>{idx + 1}</td>
                      <td>{msg.question}</td>
                      <td>{msg.answer || <em>Waiting reply...</em>}</td>
                      <td>
                        <button
                          className="action-btn delete"
                          onClick={() => deleteMessage(msg._id)}
                          title="Delete feedback"
                          aria-label="Delete feedback"
                        >
                          &#10005;
                        </button>
                          Edit:
                        <button 
                          className="action-btn edit "
                          onClick={() => editMyMessage(msg._id, msg.question)}
                          title="Edit feedback"
                          aria-label="Edit feedback"
                          style={{ color: '#60bbcbff', marginLeft: '0.5rem' }}
                        >
                          ✎
                        </button>
                        
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Message;
