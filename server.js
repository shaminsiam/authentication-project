require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(express.json());

// Database Connection
connectDB();

// Auth Routes
app.use("/api/auth", require("./routes/auth.routes"));

// Default Route
app.get("/", (req, res) => {
  res.send("Authentication Server Running");
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});