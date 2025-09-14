const mongoose = require("mongoose");

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: { type: [String], default: [] },
  releaseYear: { type: Number },
  director: { type: String },
  cast: { type: [String], default: [] },
  description: { type: String },
});

module.exports = mongoose.model("Movie", MovieSchema);
