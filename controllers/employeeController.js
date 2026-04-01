const db = require("../db");

exports.getEmployees = (req, res) => {
  const sql = "SELECT * FROM employees";
  db.query(sql, (err, result) => {
    if (err) res.status(500).json(err);
    else res.json(result);
  });
};

exports.addEmployee = (req, res) => {
  const { first_name, last_name, email, phone, department_id, role_id, hire_date, salary } = req.body;
  const sql = `
    INSERT INTO employees
    (first_name,last_name,email,phone,department_id,role_id,hire_date,salary)
    VALUES (?,?,?,?,?,?,?,?)
  `;
  db.query(sql, [first_name,last_name,email,phone,department_id,role_id,hire_date,salary], (err,result) => {
    if (err) res.status(500).json(err);
    else res.json("Employee added");
  });
};

exports.updateEmployee = (req, res) => {
  const id = req.params.id;
  const { first_name, last_name, email, phone } = req.body;
  const sql = `
    UPDATE employees
    SET first_name=?, last_name=?, email=?, phone=?
    WHERE employee_id=?
  `;
  db.query(sql,[first_name,last_name,email,phone,id],(err,result)=>{
    if(err) res.status(500).json(err);
    else res.json("Employee updated");
  });
};

exports.deleteEmployee = (req,res)=>{
  const id = req.params.id;
  const sql = "DELETE FROM employees WHERE employee_id=?";
  db.query(sql,[id],(err,result)=>{
    if(err) res.status(500).json(err);
    else res.json("Employee deleted");
  });

  host: "localhost",
  user: "root",
  password: "", // <-- change this
  database: "hospital_hr_system"
});