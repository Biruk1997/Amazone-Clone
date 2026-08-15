// -------------------------------------------------------
// orderValidation.js — Validate order request body
//
// Before we save an order to Firestore, we check that
// the frontend sent us the required fields.
//
// Expected request body from the frontend:
// {
//   basket: [                  ← array of cart items
//     {
//       id:     1,
//       title:  "Product name",
//       price:  29.99,
//       image:  "https://...",
//       amount: 2,
//       rating: { rate: 4.5, count: 100 }
//     },
//     ...
//   ],
//   amount:          59.98,    ← total order amount in dollars
//   paymentIntentId: "pi_..."  ← Stripe payment intent ID (proof of payment)
// }
//
// This middleware:
//   1. Checks that "basket" is a non-empty array
//   2. Checks that "amount" is a positive number
//   3. Checks that "paymentIntentId" is a non-empty string
//   4. If valid   → calls next() to continue to the controller
//   5. If invalid → sends back a 400 Bad Request error
// -------------------------------------------------------

const { sendError } = require("../utils/response");

const validateOrder = (req, res, next) => {
  const { basket, amount, paymentIntentId } = req.body;

  // basket must be a non-empty array
  if (!basket || !Array.isArray(basket) || basket.length === 0) {
    return sendError(res, "Validation error: 'basket' must be a non-empty array.", 400);
  }

  // amount must be a positive number
  if (!amount || typeof amount !== "number" || amount <= 0) {
    return sendError(res, "Validation error: 'amount' must be a positive number.", 400);
  }

  // paymentIntentId must be a non-empty string (confirms payment was made)
  if (!paymentIntentId || typeof paymentIntentId !== "string") {
    return sendError(res, "Validation error: 'paymentIntentId' is required.", 400);
  }

  // All checks passed — continue to the order controller
  next();
};

module.exports = validateOrder;
