const Employee = require('../models/employeeModel');


const addEmployee = async (req, res) => {
    try {
        const { name, email, phone, age } = req.body;

        if (!name || !email || !phone || !age) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const existingEmployee = await Employee.findOne({ email });

        if (existingEmployee) {
            return res.status(409).json({
                message: 'Employee already exists'
            });
        }

        const employee = new Employee({
            name,
            email,
            phone,
            age
        });

        await employee.save();

        res.status(201).json({
            message: 'Employee added successfully',
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error adding employee',
            error: error.message
        });
    }
};


const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();

        res.status(200).json({
            message: 'Employees fetched successfully',
            employees
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching employees',
            error: error.message
        });
    }
};

// ==================================
// GET SINGLE EMPLOYEE
// ==================================
const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            message: 'Employee fetched successfully',
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching employee',
            error: error.message
        });
    }
};


const updateEmployee = async (req, res) => {
    try {
        const { name, email, phone, age } = req.body;

        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            { name, email, phone, age },
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            message: 'Employee updated successfully',
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error updating employee',
            error: error.message
        });
    }
};


const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            message: 'Employee deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting employee',
            error: error.message
        });
    }
};

module.exports = {
    addEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};