const express = require("express");
const fs = require("fs");
const path = require("path");
const authenticate = require("../middleware/authenticate");

const router = express.Router();
const dataFile = path.join(__dirname, "..", "data", "students.json");

function readStudents() {
  return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

function writeStudents(students) {
  fs.writeFileSync(dataFile, JSON.stringify(students, null, 2));
}

router.use(authenticate);

router.get("/", (req, res) => {
  res.json(readStudents());
});

router.post("/", (req, res) => {
  const students = readStudents();
  const student = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name: req.body.name,
    email: req.body.email,
    department: req.body.department
  };
  students.push(student);
  writeStudents(students);
  res.status(201).json(student);
});

router.put("/:id", (req, res) => {
  const students = readStudents();
  const index = students.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }
  students[index] = { ...students[index], ...req.body, id: students[index].id };
  writeStudents(students);
  res.json(students[index]);
});

router.delete("/:id", (req, res) => {
  const students = readStudents();
  const filtered = students.filter((item) => item.id !== Number(req.params.id));
  if (filtered.length === students.length) {
    return res.status(404).json({ message: "Student not found" });
  }
  writeStudents(filtered);
  res.json({ message: "Student deleted successfully" });
});

module.exports = router;
