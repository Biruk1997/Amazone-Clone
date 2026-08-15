// -------------------------------------------------------
// orderController.js — Handles order requests
//
// This controller handles two operations:
//
//   1. placeOrder  — saves a new order to Firestore after payment
//   2. getOrders   — fetches all past orders for the logged-in user
//
// Both routes are protected — the auth middleware runs first
// and attaches the verified user to req.user before these
// controller functions are called.
//
// Routes that use this controller:
//   POST /orders          → placeOrder
//   GET  /orders          → getOrders
//
// placeOrder request body:
//   {
//     basket:          [...],   ← array of cart items
//     amount:          59.98,   ← total in dollars
//     paymentIntentId: "pi_..."  ← Stripe payment proof
//   }
//
// getOrders response:
//   { success: true, data: { orders: [...] } }
// -------------------------------------------------------

const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/response");
const { saveOrder, getOrders } = require("../services/orderService");

/**
 * POST /orders
 * Saves the completed order to Firestore under the logged-in user's orders.
 */
const placeOrder = asyncHandler(async (req, res) => {
  // req.user is attached by the auth middleware after verifying the token.
  // req.user.uid is the unique Firebase ID for the logged-in user.
  const userId = req.user.uid;

  // Get the order details from the request body (already validated by middleware)
  const { basket, amount, paymentIntentId } = req.body;

  // Call the order service to save the order to Firestore
  const savedOrder = await saveOrder(userId, basket, amount, paymentIntentId);

  // Send back the saved order with its Firestore-generated ID
  sendSuccess(res, { order: savedOrder }, 201);
});

/**
 * GET /orders
 * Fetches all past orders for the logged-in user from Firestore.
 */
const getUserOrders = asyncHandler(async (req, res) => {
  // Get the user's Firebase UID from req.user (set by auth middleware)
  const userId = req.user.uid;

  // Call the order service to fetch all orders from Firestore
  const orders = await getOrders(userId);

  // Send back the list of orders
  sendSuccess(res, { orders });
});

module.exports = { placeOrder, getUserOrders };
