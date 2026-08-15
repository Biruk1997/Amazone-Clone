// -------------------------------------------------------
// stripe.js — Stripe payment gateway setup
//
// Stripe is the service we use to process credit card payments.
// We initialize the Stripe client here with our secret key
// and export it so the payment service can use it.
//
// The secret key is stored in .env — never hardcode it here.
// -------------------------------------------------------

require("dotenv").config();
const Stripe = require("stripe");

// Initialize Stripe with the secret key from the .env file.
// The secret key tells Stripe which account to charge payments to.
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

module.exports = stripe;
