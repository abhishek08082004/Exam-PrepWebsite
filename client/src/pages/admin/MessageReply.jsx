import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MessageReply = () => {
  const [messages, setMessages] = useState([]);
  const [replyInputs, setReplyInputs] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/message/all');
      setMessages(res.data.message || []);
    } catch (err) {
      console.error('Error fetching messages for admin:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleReplyChange = (id, value) => {
    setReplyInputs((prev) => ({ ...prev, [id]: value }));
  };

  const sendReply = async (id) => {
    const answer = (replyInputs[id] || '').trim();
    if (!answer) return alert('Please type a reply.');
    try {
      await axios.put(`http://localhost:5000/api/message/reply/${id}`, {
        answer,
        role: 'admin'
      });
      setReplyInputs((prev) => ({ ...prev, [id]: '' }));
      fetchAll();
    } catch (err) {
      console.error('Error sending reply:', err);
    }
  };

  const editReply = async (id, currentReply) => {
    const newReply = prompt('Edit reply:', currentReply || '');
    if (newReply === null) return;
    try {
      await axios.put(`http://localhost:5000/api/message/reply/${id}`, {
        answer: newReply,
        role: 'admin'
      });
      fetchAll();
    } catch (err) {
      console.error('Error editing reply:', err);
    }
  };

  const deleteByAdmin = async (id) => {
    if (!window.confirm('Delete this reply?')) return;
    try {
      await axios.put(`http://localhost:5000/api/message/delete/${id}`, {
        role: 'admin'
      });
      fetchAll();
    } catch (err) {
      console.error('Error deleting reply:', err);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="section-title text-center mb-5">📩 Admin Inbox</h2>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : messages.length === 0 ? (
        <div className="alert alert-info text-center">No messages found.</div>
      ) : (
        <div className="row g-4">
          {messages.map((msg, idx) => (
            <div className="col-md-6" key={msg._id}>
              <div className="card gentle-card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-bold text-dark mb-0">{idx + 1}. {msg.examineeId?.name || 'N/A'}</h6>
                    <small className="text-muted">{msg.examineeId?.email || ''}</small>
                  </div>

                  <p className="mb-2"><span className="text-muted">Message:</span><br />{msg.question}</p>

                  <p className="mb-3">
                    <span className="text-muted">Reply:</span>{' '}
                    {msg.answer ? (
                      <span className="badge gentle-badge px-3 py-2">{msg.answer}</span>
                    ) : (
                      <span className="badge bg-light text-muted px-3 py-2">No reply yet</span>
                    )}
                  </p>

                  <input
                    type="text"
                    className="form-control gentle-input mb-3"
                    placeholder="Type your reply..."
                    value={replyInputs[msg._id] || ''}
                    onChange={(e) => handleReplyChange(msg._id, e.target.value)}
                  />

                  <div className="d-flex gap-2 flex-wrap justify-content-between">
                    <button className="btn gentle-btn btn-send" onClick={() => sendReply(msg._id)}>
                      ✉️ Send
                    </button>
                    <button className="btn gentle-btn btn-edit" onClick={() => editReply(msg._id, msg.answer)}>
                      ✏️ Edit
                    </button>
                    <button className="btn gentle-btn btn-delete" onClick={() => deleteByAdmin(msg._id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Gentle CSS */}
      <style>{`
        .section-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #2c3e50;
          border-bottom: 2px solid #3498db;
          display: inline-block;
          padding-bottom: 6px;
        }

        .gentle-card {
          background: #ffffff;
          border: 1px solid #e0e6ed;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .gentle-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }

        .gentle-input {
          border: 1px solid #dcdfe6;
          border-radius: 8px;
          padding: 10px;
          font-size: 0.95rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .gentle-input:focus {
          border-color: #3498db;
          box-shadow: 0 0 5px rgba(52,152,219,0.3);
        }

        .gentle-btn {
          border: none;
          border-radius: 8px;
          padding: 8px 16px;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .btn-send {
          background-color: #3498db;
          color: #fff;
        }
        .btn-send:hover {
          background-color: #2980b9;
        }

        .btn-edit {
          background-color: #f1c40f;
          color: #fff;
        }
        .btn-edit:hover {
          background-color: #d4ac0d;
        }

        .btn-delete {
          background-color: #e74c3c;
          color: #fff;
        }
        .btn-delete:hover {
          background-color: #c0392b;
        }

        .gentle-badge {
          background: #3498db;
          color: #fff;
          border-radius: 12px;
        }
      `}</style>
    </div>
  );
};

export default MessageReply;
