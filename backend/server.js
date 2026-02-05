const express = require("express");
const cors = require("cors");

// Create express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/booking", require("./routes/booking"));

// Test route (optional but useful)
app.get("/", (req, res) => {
  res.send("Buscor Backend is running");
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
