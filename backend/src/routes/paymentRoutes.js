// -------------------------------------------------------
// paymentRoutes.js — Payment API routes
//
// This file defines all the URL endpoints related to payments.
// Each route specifies:
//   - HTTP method  (POST, GET, etc.)
//   - URL path     (/create)
//   - Middlewares  (auth check, validation)
//   - Controller   (the function that handles the request)
//
// All payment routes are mounted at /payment in app.js,
// so the full URL becomes:
//   POST /payment/create
//
// Middleware order matters — they run left to right:
//   1. verifyToken      → make sure the user is logged in
//   2. validatePayment  → make sure the request body is valid
//   3. createPayment    → run the controller
// -------------------------------------------------------

const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth");
const validatePayment = require("../validation/paymentValidation");
const { createPayment } = require("../controllers/paymentController");

// POST /payment/create
// Creates a Stripe PaymentIntent and returns the clientSecret.
// Protected: user must be logged in (verifyToken).
// Validated: amount must exist and be a positive number (validatePayment).
router.post("/create", verifyToken, validatePayment, createPayment);

module.exports = router;
