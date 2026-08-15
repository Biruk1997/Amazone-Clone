// -------------------------------------------------------
// orderRoutes.js — Order API routes
//
// This file defines all the URL endpoints related to orders.
//
// All order routes are mounted at /orders in app.js,
// so the full URLs become:
//   POST /orders   → place a new order after payment
//   GET  /orders   → fetch all past orders for the user
//
// Both routes are protected — the user must be logged in.
// The auth middleware verifies their Firebase token first,
// then attaches req.user so the controller knows who they are.
//
// The POST route also runs validation to ensure the
// request body has all required fields before saving.
// -------------------------------------------------------

const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth");
const validateOrder = require("../validation/orderValidation");
const { placeOrder, getUserOrders } = require("../controllers/orderController");

// POST /orders
// Saves a new order to Firestore after a successful payment.
// Protected: user must be logged in (verifyToken).
// Validated: basket, amount, and paymentIntentId must be present (validateOrder).
router.post("/", verifyToken, validateOrder, placeOrder);

// GET /orders
// Fetches all past orders for the currently logged-in user.
// Protected: user must be logged in (verifyToken).
router.get("/", verifyToken, getUserOrders);

module.exports = router;
