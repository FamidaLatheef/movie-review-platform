const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

const moviesRoute = require("./routes/movies");
app.use("/movies", moviesRoute);

app.listen(5000, () => console.log("Server running on port 5000"));
