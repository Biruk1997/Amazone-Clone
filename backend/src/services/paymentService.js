// -------------------------------------------------------
// paymentService.js — Stripe payment logic
//
// This file contains the actual business logic for payments.
// It talks directly to the Stripe API.
//
// The controller calls this service — keeping the controller
// thin (only handles request/response) and this service
// focused purely on payment logic.
//
// What is a PaymentIntent?
//   A PaymentIntent is a Stripe object that represents
//   one payment. The frontend uses the "client secret"
//   returned from here to show the Stripe payment form
//   and confirm the payment on the client side.
//
// Flow:
//   Frontend sends amount
//     → we create a PaymentIntent with that amount
//     → Stripe returns a clientSecret
//     → frontend uses clientSecret to confirm card payment
//     → on success, frontend saves the order via /orders route
// -------------------------------------------------------

const stripe = require("../config/stripe");

/**
 * Create a Stripe PaymentIntent.
 *
 * @param {number} amount - The total amount in cents.
 *                          e.g. $19.99 should be passed as 1999
 * @returns {Object} - The full Stripe PaymentIntent object,
 *                     which includes the clientSecret the frontend needs.
 */
const createPaymentIntent = async (amount) => {
  // Create a PaymentIntent with the given amount.
  // currency: "usd" means US dollars.
  // payment_method_types: ["card"] means we accept credit/debit cards.
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: "usd",
    payment_method_types: ["card"],
  });

  return paymentIntent;
};

module.exports = { createPaymentIntent };
