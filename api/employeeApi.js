import express from "express";
import employees from "#db/employees";


const empRoutes = express.Router();

empRoutes
.route("/")
.get((req, res) => {
  res.send(employees);
})
.post((req, res)=>{
    if(!req.body) return res.status(400).send("Request does not have body!");
    const { name } = req.body
    const id = employees.length + 1;
    if(!name) return res.status(400).send("Request require the NAME");

    const newEmployee = {id: id, name: name};
    employees.push(newEmployee);
    res.status(201).send(newEmployee);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
empRoutes.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

empRoutes.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});


//Export the Employee routes
export default empRoutes;