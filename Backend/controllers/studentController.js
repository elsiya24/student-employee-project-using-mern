const Student = require('../models/Student');

// Get all students
const getAllStudents = async (req, res) => {
	try {
		const students = await Student.find();
		res.json(students);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

// Create a new student
const createStudent = async (req, res) => {
	const { name, age } = req.body;
	try {
		const student = await Student.create({ name, age });
		res.status(201).json(student);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

// Update a student
const updateStudent = async (req, res) => {
	try {
		const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
		res.status(200).json(student);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

// Delete a student
const deleteStudent = async (req, res) => {
	try {
		const student = await Student.findByIdAndDelete(req.params.id);
		res.json(student);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

module.exports = {
	getAllStudents,
	createStudent,
	updateStudent,
	deleteStudent
};
