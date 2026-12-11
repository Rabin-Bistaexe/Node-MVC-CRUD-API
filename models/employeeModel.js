let employees = [
    { id: 1, name: "Rabin", position: "Intern" },
    { id: 2, name: "Alice", position: "Developer" }
];

const getAllEmployees = () => {
    return employees;
};

const getEmployeeById = (id) => {
    return employees.find(employee => employee.id === Number(id));
};


const createEmployee = (employee) => {
    const newEmployee = {
        id: employees.length + 1,
        ...employee
    };

    employees.push(newEmployee);

    return newEmployee;
};

const updateEmployee = (id, updatedData) => {
    const employee = employees.find(
        employee => employee.id === Number(id)
    );

    if (!employee) {
        return null;
    }

    employee.name = updatedData.name;
    employee.position = updatedData.position;

    return employee;
};

const deleteEmployee = (id) => {
    const index = employees.findIndex(
        employee => employee.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    return employees.splice(index, 1)[0];
};

module.exports = {
    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
};