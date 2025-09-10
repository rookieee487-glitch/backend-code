const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
// const movieRoutes = require("./routes/movieRoutes");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
console.log(process.env.JWT_SECRET);
// Middleware
app.use(bodyParser.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/moviedb", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
// app.use("/", movieRoutes);

// Import routes
const authRoutes = require("./routes/auth");
const movieRoutes = require("./routes/movieRoutes");

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
