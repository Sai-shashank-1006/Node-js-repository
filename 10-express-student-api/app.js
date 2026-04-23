const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3002;
const dataFile = path.join(__dirname, "data", "students.json");

app.use(express.json());

function readStudents() {
  return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

function writeStudents(students) {
  fs.writeFileSync(dataFile, JSON.stringify(students, null, 2));
}

app.get("/", (req, res) => {
  res.json({
    message: "Student REST API is running",
    endpoints: ["/students", "/students/:id"]
  });
});

app.get("/students", (req, res) => {
  res.json(readStudents());
});

app.get("/students/:id", (req, res) => {
  const students = readStudents();
  const student = students.find((item) => item.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json(student);
});

app.post("/students", (req, res) => {
  const students = readStudents();
  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name: req.body.name,
    email: req.body.email,
    department: req.body.department
  };
  students.push(newStudent);
  writeStudents(students);
  res.status(201).json(newStudent);
});

app.put("/students/:id", (req, res) => {
  const students = readStudents();
  const index = students.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }
  students[index] = { ...students[index], ...req.body, id: students[index].id };
  writeStudents(students);
  res.json(students[index]);
});

app.delete("/students/:id", (req, res) => {
  const students = readStudents();
  const filtered = students.filter((item) => item.id !== Number(req.params.id));
  if (filtered.length === students.length) {
    return res.status(404).json({ message: "Student not found" });
  }
  writeStudents(filtered);
  res.json({ message: "Student deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Express API running at http://localhost:${PORT}`);
});
