const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "123") {
    return res.json({ success: true });
  }

  return res.json({
    success: false,
    message: "Invalid credentials",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});