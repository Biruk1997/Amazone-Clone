// -------------------------------------------------------
// paymentValidation.js — Validate payment request body
//
// Before we send anything to Stripe, we check that the
// frontend sent us the required data in the correct shape.
//
// Expected request body from the frontend:
// {
//   amount: 1999   ← total in cents (e.g. $19.99 = 1999)
// }
//
// This middleware:
//   1. Checks that "amount" exists in the request body
//   2. Checks that it is a positive number
//   3. If valid   → calls next() to continue to the controller
//   4. If invalid → sends back a 400 Bad Request error
// -------------------------------------------------------

const { sendError } = require("../utils/response");

const validatePayment = (req, res, next) => {
  const { amount } = req.body;

  // amount must exist
  if (amount === undefined || amount === null) {
    return sendError(res, "Validation error: 'amount' is required.", 400);
  }

  // amount must be a number
  if (typeof amount !== "number") {
    return sendError(res, "Validation error: 'amount' must be a number.", 400);
  }

  // amount must be a positive value (can't charge $0 or negative)
  if (amount <= 0) {
    return sendError(res, "Validation error: 'amount' must be greater than 0.", 400);
  }

  // All checks passed — continue to the payment controller
  next();
};

module.exports = validatePayment;
