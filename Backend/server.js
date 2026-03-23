const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Student = require('./models/Student');
const Employee = require('./models/Employee');


const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/crud')
.then(()=> console.log ('Connected to database'))
.catch((err)=> console.log('Database error:', err));

app.use('/students', require('./routes/studentRoutes'));
app.use('/employees', require('./routes/employeeRoutes'));

app.listen(5000, () => {
    console.log('Server running on port 5000');
}); 