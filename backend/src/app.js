// -------------------------------------------------------
// app.js — Express application setup
//
// This file creates and configures the Express app.
// It is the central place where we:
//   1. Set up global middleware (cors, json parsing)
//   2. Mount all route files under their URL prefixes
//   3. Register the global error handler (always last)
//
// This file does NOT start the server — that is done in
// index.js so Firebase Functions can take over the listening.
// -------------------------------------------------------

require("dotenv").config();
const express = require("express");
const cors = require("cors");

// Import route files
const paymentRoutes = require("./routes/paymentRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Import the global error handler (must be registered last)
const errorHandler = require("./middlewares/errorHandler");

// Create the Express application
const app = express();

// -------------------------------------------------------
// Global Middleware
// These run on every incoming request before any route.
// -------------------------------------------------------

// cors() allows the frontend (running on a different origin)
// to make requests to this backend.
// In production, replace the origin with your real Firebase
// Hosting URL e.g. "https://your-app.web.app"
app.use(
  cors({
    origin: true, // Allow all origins during development
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// express.json() parses incoming request bodies that are JSON,
// so we can access req.body in our controllers.
app.use(express.json());

// -------------------------------------------------------
// Health check route
// A simple GET / route so we can confirm the server is running.
// Visit: http://localhost:5001/api/ in your browser
// -------------------------------------------------------
app.get("/", (req, res) => {
  res.json({ success: true, message: "Amazon Clone API is running." });
});

// -------------------------------------------------------
// Routes
// Each route file is mounted at a specific URL prefix.
// All routes inside paymentRoutes will start with /payment
// All routes inside orderRoutes will start with /orders
// -------------------------------------------------------

// Payment routes  → POST /payment/create
app.use("/payment", paymentRoutes);

// Order routes    → POST /orders  |  GET /orders
app.use("/orders", orderRoutes);

// -------------------------------------------------------
// Global Error Handler
// Must be registered AFTER all routes.
// Any error passed to next(error) anywhere in the app
// will be caught and handled here.
// -------------------------------------------------------
app.use(errorHandler);

module.exports = app;
