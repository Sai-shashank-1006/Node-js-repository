const express = require("express");
const jwt = require("jsonwebtoken");
const studentRoutes = require("./routes/students");

const app = express();
const PORT = 3003;
const SECRET = "lab-secret-key";

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "JWT protected API is running" });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "admin123") {
    const token = jwt.sign({ username, role: "admin" }, SECRET, { expiresIn: "1h" });
    return res.json({ token });
  }
  res.status(401).json({ message: "Invalid credentials" });
});

app.use("/students", (req, res, next) => {
  req.jwtSecret = SECRET;
  next();
}, studentRoutes);

app.listen(PORT, () => {
  console.log(`JWT API running at http://localhost:${PORT}`);
});
