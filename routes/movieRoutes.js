const express = require("express");
const router = express.Router();
const Movie = require("../models/movie");
const verifyToken = require("../middlewares/verifyToken"); // ✅ JWT middleware

// ------------------- PUBLIC ROUTES -------------------

// Get all movies (no token needed)
router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get one movie by ID (no token needed)
router.get("/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------- PROTECTED ROUTES -------------------

// Create a new movie (token required)
router.post("/", verifyToken, async (req, res) => {
  try {
    const { title, imageLink, videoLink, description } = req.body;

    if (!title || !imageLink || !videoLink) {
      return res.status(400).json({ error: "title, imageLink, and videoLink are required" });
    }

    const movie = new Movie({ title, imageLink, videoLink, description });
    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update movie (token required)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { title, imageLink, videoLink, description } = req.body;

    if (!title || !imageLink || !videoLink) {
      return res.status(400).json({ error: "title, imageLink, and videoLink are required" });
    }

    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      { title, imageLink, videoLink, description },
      { new: true }
    );

    if (!movie) return res.status(404).json({ error: "Movie not found" });
    res.json(movie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete movie (token required)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    res.json({ message: "Movie deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
