# Employee Management API – MVC Architecture

A RESTful Employee Management API built using **Node.js and Express.js**, following the Model-View-Controller (MVC) architectural pattern.

This project demonstrates how to organize backend code into separate Models, Controllers, and Routes while implementing CRUD operations.

## Features

- Retrieve all employees
- Retrieve an employee by ID
- Create a new employee
- Update employee details
- Delete an employee
- Basic input validation
- HTTP status codes and error handling
- Modular MVC project structure

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- MVC Architecture

## Project Structure

```text
MVC_NODE/
├── controllers/
│   └── employeeController.js
├── models/
│   └── employeeModel.js
├── routes/
│   └── employeeRoutes.js
├── config/
├── app.js
├── server.js
├── package.json
└── package-lock.json
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/employees` | Retrieve all employees |
| GET | `/employees/:id` | Retrieve an employee by ID |
| POST | `/employees` | Create a new employee |
| PUT | `/employees/:id` | Update an employee |
| DELETE | `/employees/:id` | Delete an employee |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate into the project

```bash
cd MVC_NODE
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server.js
```

The server will run at:

```text
http://localhost:3000
```

## Testing

API endpoints can be tested using Thunder Client or Postman.

Example:

```text
GET http://localhost:3000/employees
```

## Data Storage

This learning project currently uses an in-memory JavaScript array to store employee records. Data is not persistent and resets when the server restarts.

## Learning Objectives

- Understanding MVC architecture
- Separating routes, controllers, and models
- Building RESTful APIs
- Implementing CRUD operations
- Understanding HTTP methods and status codes
- Handling requests and responses in Express.js

---

**Author:** Rabin Bista