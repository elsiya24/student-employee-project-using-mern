const Employee = require('../models/Employee');

// Get all employees
const getAllEmployees = async (req, res) => {
	try {
		const employees = await Employee.find();
		res.json(employees);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

// Create a new employee
const createEmployee = async (req, res) => {
	const { name, position, salary } = req.body;
	try {
		const employee = await Employee.create({ name, position, salary });
		res.status(201).json(employee);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

// Update an employee
const updateEmployee = async (req, res) => {
	try {
		const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
		res.status(200).json(employee);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

// Delete an employee
const deleteEmployee = async (req, res) => {
	try {
		const employee = await Employee.findByIdAndDelete(req.params.id);
		res.json(employee);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

module.exports = {
	getAllEmployees,
	createEmployee,
	updateEmployee,
	deleteEmployee
};
