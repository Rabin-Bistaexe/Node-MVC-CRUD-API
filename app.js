const express = require("express");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(express.json());

app.use("/employees", employeeRoutes);

app.get("/", (req, res) => {
    res.send("MVC Node.js Project is running!");
});

module.exports = app;