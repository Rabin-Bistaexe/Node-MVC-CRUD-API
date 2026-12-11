const employeeModel = require("../models/employeeModel");

const getEmployees = (req, res) => {
    const employees = employeeModel.getAllEmployees();

    res.status(200).json({
        success: true,
        count: employees.length,
        data: employees
    });
};

const getEmployeeById = (req, res) => {
    const employee = employeeModel.getEmployeeById(req.params.id);

    if (!employee) {
        return res.status(404).json({
            success: false,
            message: "Employee not found"
        });
    }

    res.status(200).json({
        success: true,
        data: employee
    });
};

const createEmployee = (req, res) => {
    const { name, position } = req.body;

    if (!name || !position) {
        return res.status(400).json({
            success: false,
            message: "Name and position are required"
        });
    }

    const newEmployee = employeeModel.createEmployee({
        name,
        position
    });

    res.status(201).json({
        success: true,
        data: newEmployee
    });
};

const updateEmployee = (req, res) => {
    const { name, position } = req.body;

    if (!name || !position) {
        return res.status(400).json({
            success: false,
            message: "Name and position are required"
        });
    }

    const updatedEmployee = employeeModel.updateEmployee(
        req.params.id,
        { name, position }
    );

    if (!updatedEmployee) {
        return res.status(404).json({
            success: false,
            message: "Employee not found"
        });
    }

    res.status(200).json({
        success: true,
        data: updatedEmployee
    });
};

const deleteEmployee = (req, res) => {
    const deletedEmployee = employeeModel.deleteEmployee(req.params.id);

    if (!deletedEmployee) {
        return res.status(404).json({
            success: false,
            message: "Employee not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Employee deleted successfully",
        data: deletedEmployee
    });
};

module.exports = {
    getEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
};