require("dotenv").config();
const express = require("express");
const blogRoutes = require("./routes/blog.routes");

// vairable
const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/blog", blogRoutes);

module.exports = app;
