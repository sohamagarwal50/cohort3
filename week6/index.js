const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
const users = [];
const JWT_SECRET = "ilove100xdevsliveclasses";

function logger(req, res, next) {
  console.log(`${req.method} request came`);
  next();
}

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/signup", logger, (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) {
    return res.json({ message: "You are already signed up!" });
  }
  if (username.length < 5) {
    return res.json({ message: "Username must be at least 5 characters long" });
  }
  users.push({ username, password });
  res.json({ message: "You are signed up successfully!" });
});

app.post("/signin", logger, (req, res) => {
  const { username, password } = req.body;
  const foundUser = users.find(u => u.username === username && u.password === password);
  if (foundUser) {
    const token = jwt.sign({ username }, JWT_SECRET);
    res.json({ message: "Signed in successfully!", token });
  } else {
    res.json({ message: "Invalid username or password!" });
  }
});

function auth(req, res, next) {
  const token = req.headers.token;
  if (!token) return res.json({ message: "Token missing!" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.username = decoded.username;
    next();
  } catch {
    res.json({ message: "Invalid token!" });
  }
}

app.get("/me", logger, auth, (req, res) => {
  const foundUser = users.find(u => u.username === req.username);
  if (foundUser) res.json(foundUser);
  else res.json({ message: "User not found!" });
});

app.listen(3000, () => console.log("Server running on port 3000"));