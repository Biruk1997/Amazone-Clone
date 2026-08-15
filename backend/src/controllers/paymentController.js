// -------------------------------------------------------
// paymentController.js — Handles payment requests
//
// The controller is the bridge between the route and the service.
// It:
//   1. Reads the data sent from the frontend (req.body)
//   2. Calls the payment service to create a Stripe PaymentIntent
//   3. Sends the result back to the frontend (res)
//
// It does NOT contain business logic — that lives in the service.
//
// Route that uses this controller:
//   POST /payment/create
//
// Request body expected:
//   { amount: 1999 }   ← amount in cents ($19.99 = 1999)
//
// Response sent back:
//   { success: true, data: { clientSecret: "pi_xxx_secret_xxx" } }
//
// The frontend uses the clientSecret to confirm the payment
// with Stripe's card element on the client side.
// -------------------------------------------------------

const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/response");
const { createPaymentIntent } = require("../services/paymentService");

/**
 * POST /payment/create
 * Creates a Stripe PaymentIntent and returns the clientSecret to the frontend.
 */
const createPayment = asyncHandler(async (req, res) => {
  // Get the amount from the request body (already validated by middleware)
  const { amount } = req.body;

  // Call the payment service to create a Stripe PaymentIntent
  const paymentIntent = await createPaymentIntent(amount);

  // Send back just the clientSecret — the frontend needs this
  // to confirm the card payment using Stripe's JS library
  sendSuccess(res, { clientSecret: paymentIntent.client_secret });
});

module.exports = { createPayment };
