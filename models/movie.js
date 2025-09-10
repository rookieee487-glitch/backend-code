const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  imageLink: { type: String, required: true },
  videoLink: { type: String, required: true },
  description: { type: String }
}, { timestamps: true });

// Single export
module.exports = mongoose.model("Movie", movieSchema);
