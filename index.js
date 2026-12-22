const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const postRoutes = require("./routes/posts.js");
const userRoutes = require("./routes/user.js");

const app = express();

// Middleware — parse JSON bodies up to 30mb (needed for Base64 images)
app.use(express.json({ limit: "30mb", extended: true }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

// CORS — allow frontend (React on 3000) to call backend (Express on 5000)
app.use(cors());

// Routes
app.use("/posts", postRoutes);
app.use("/user", userRoutes);

// Root route — just to confirm server is alive
app.get("/", (req, res) => {
  res.send("Memories App API is running...");
});

const PORT = process.env.SERVER_PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB Atlas, then start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("❌ MongoDB connection failed:", error.message);
  });
