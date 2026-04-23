const jwt = require("jsonwebtoken");

module.exports = function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token missing" });
  }

  const token = authHeader.split(" ")[1];

  try {
    req.user = jwt.verify(token, req.jwtSecret);
    next();
  } catch (error) {
    res.status(403).json({ message: "Invalid or expired token" });
  }
};
