const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app  = express();

app.use(cors());
app.use(express.json());
const URL = 'mongodb://localhost:27017/examPrep'
mongoose.connect(URL)
.then(()=>{
    console.log("mongoDB connected")
})
.catch((er)=>{
    console.log(er)
})

//api Started

app.use('/api/admin', require('./routes/adminRoutes'))



//http://localhost:5000/api/admin

//api Ended


app.use('/api/Session',require('./routes/sessionRoutes'));


app.use('/api/Subject',require('./routes/subjectRoutes'));

app.use('/api/exams/',require('./routes/examinationRoutes'));

app.use('/api/question',require('./routes/questionBankRoutes'));


app.use('/api/examinee/',require('./routes/examineeRoutes'))

app.use('/api/message',require('./routes/messageRoute'))

app.use('/api/admindashboard/',require('./routes/adminDashboard'))







app.listen(5000,()=>{
    console.log('server is running on http://localhost:5000/');
})