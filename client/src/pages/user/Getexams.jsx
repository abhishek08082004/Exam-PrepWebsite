import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import axios from 'axios';

const GetExam = () => {
  const { id: examId } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(null);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [testStarted, setTestStarted] = useState(false);
  const email = localStorage.getItem('userEmail');

  // Fetch exam and set initial state
  useEffect(() => {
    const fetchExam = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/exams/exam/${examId}`);
        const { exam: examData, questions: questionData } = res.data;
        setExam(examData);
        setQuestions(questionData);
        setTimeLeft(parseInt(examData.duration) * 60);
      } catch (err) {
        console.error('Error fetching exam:', err);
        setError(err.response?.data?.error || 'Failed to load exam');
      }
    };
    fetchExam();
  }, [examId]);

  // Check if test is started within a time limit (e.g., 30 seconds)
  useEffect(() => {
    if (!exam || testStarted) return;

    const startTimeout = setTimeout(() => {
      if (!testStarted) {
        setError('Test expired: You did not start the test within the allowed time.');
        setSubmitted(true);
        navigate('/userdash/profile');
      }
    }, (1000*timeLeft)); // 30 seconds to start the test

    return () => clearTimeout(startTimeout);
  }, [exam, testStarted, navigate]);

  // Timer for exam duration
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0 || submitted || !testStarted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, submitted, testStarted]);

  // Security: Prevent tab switching
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && testStarted && !submitted) {
        setError('Violation: Tab switching detected. Exam will be submitted.');
        handleSubmit();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [testStarted, submitted]);

  // Security: Disable cut, copy, paste
  useEffect(() => {
    const preventCopyPaste = (e) => {
      if (testStarted && !submitted) {
        e.preventDefault();
        setError('Violation: Cut/Copy/Paste detected. Exam will be submitted.');
        handleSubmit();
      }
    };

    document.addEventListener('cut', preventCopyPaste);
    document.addEventListener('copy', preventCopyPaste);
    document.addEventListener('paste', preventCopyPaste);

    return () => {
      document.removeEventListener('cut', preventCopyPaste);
      document.removeEventListener('copy', preventCopyPaste);
      document.removeEventListener('paste', preventCopyPaste);
    };
  }, [testStarted, submitted]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleAnswerChange = (questionId, answer) => {
    if (!testStarted) setTestStarted(true); // Mark test as started when user answers a question
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    if (submitted) return;

    try {
      const res = await axios.post('http://localhost:5000/api/exams/submit-exam', {
        examId,
        answers,
        email,
      });
      setResult(res.data);
      setSubmitted(true);
      alert('Your Exam was submitted successfully. Result will be declared soon.');
      window.location.href='/UserDashboard';
    } catch (err) {
      console.error('Error submitting exam:', err)
      setError(err.response?.data?.error || 'Failed to submit exam');
    }
  };

  if (error) {
    return <div className="alert alert-danger m-4">{error}</div>;
  }

  if (!exam || !questions.length) {
    return <div className="text-center m-4">Loading...</div>;
  }

  return (
    <div className="exam-container container py-5">
  {/* Exam Header */}
  <div className="exam-header shadow-sm p-3 mb-4 d-flex justify-content-between align-items-center bg-white rounded">
    <div>
      <h3 className="m-0 text-primary">YEARLY</h3>
      <small className="text-muted">Total Marks: {exam.totalMarks} | Passing: {exam.passingMarks}</small>
    </div>
    <div className="timer-box text-end">
      <span className="badge bg-primary fs-6">
        ⏳ {formatTime(timeLeft)}
      </span>
    </div>
  </div>

  {/* Results if submitted */}
  {submitted && result ? (
    <div className="result-card p-4 rounded shadow-sm bg-white">
      <h4 className="text-success">🎉 Result</h4>
      <p><strong>Score:</strong> {result.score} / {result.totalMarks}</p>
      <p><strong>Status:</strong> {result.passed ? '✅ Passed' : '❌ Failed'}</p>
      <hr />
      <h5 className="mb-3">Answer Review</h5>
      {result.results.map((res, i) => (
        <div key={i} className="review-question mb-3">
          <p><strong>Q{i + 1}:</strong> {res.question}</p>
          <p>Your Answer: <span className={res.isCorrect ? "text-success" : "text-danger"}>
            {res.selectedAnswer || 'Not Answered'}
          </span></p>
          <p>Correct Answer: <strong>{res.correctAnswer}</strong></p>
          <hr />
        </div>
      ))}
    </div>
  ) : (
    <>
      {/* Instructions */}
      {!testStarted && (
        <div className="alert alert-danger text-center">
          ⚠️ The test will start when you answer the first question. Time is ticking!
        </div>
      )}

      {/* Question Form */}
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
        {questions.map((q, index) => (
          <div key={q._id} className="question-card bg-white shadow-sm rounded p-4 mb-4">
            <h5 className="mb-3">Q{index + 1}: {q.question}</h5>
            <div className="row g-3">
              {[q.optionA, q.optionB, q.optionC, q.optionD].map((opt, i) => {
                const id = `q${q._id}-opt${i}`;
                return (
                  <div className="col-md-6" key={id}>
                    <label htmlFor={id} className={`option-tile w-100 p-3 border rounded d-block ${answers[q._id] === opt ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name={`question-${q._id}`}
                        id={id}
                        value={opt}
                        className="form-check-input me-2"
                        checked={answers[q._id] === opt}
                        onChange={() => handleAnswerChange(q._id, opt)}
                        disabled={submitted}
                      />
                      {opt}
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center mt-4">
          <button type="submit" className="btn btn-success px-5 py-2 fw-bold" disabled={submitted}>
            <i class="fa-regular fa-check-double"></i>Submit Exam
          </button>
        </div>
      </form>
    </>
  )}
</div>

      )}
    


export default GetExam;