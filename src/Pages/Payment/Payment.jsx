// -------------------------------------------------------
// Payment.jsx — Checkout page with real Stripe integration
//
// How the payment flow works:
//
//   1. User arrives on this page with items in their basket
//   2. We call our backend POST /payment/create with the total
//      → Backend creates a Stripe PaymentIntent
//      → Backend returns a "clientSecret"
//   3. User fills in their card details using Stripe's
//      CardElement (a secure embedded input from Stripe)
//   4. User clicks "Place your order"
//      → We call stripe.confirmCardPayment(clientSecret)
//      → Stripe processes the card securely
//   5. On success → we save the order to Firestore via
//      our backend POST /orders
//   6. Basket is cleared and user is redirected to /Orders
// -------------------------------------------------------

import React, { useContext, useState, useEffect } from "react";
import Classes from "./Payment.module.css";
import LayOut from "../../Components/LayOut/LayOut";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import { Type } from "../../Utility/Actiontype";
import { Rating } from "@mui/material";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { backendUrl } from "../../Api/EndPoint";
import { auth } from "../../firebase";

// Stripe imports — these come from @stripe/react-stripe-js
// and @stripe/stripe-js packages (install them first)
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

// -------------------------------------------------------
// Load Stripe with your publishable key.
// Get this from: https://dashboard.stripe.com/apikeys
// This key is safe to expose in the frontend (it's public).
// -------------------------------------------------------
const stripePromise = loadStripe("pk_test_51U4hitAunu1lANJ7YYoJxr7Kb9bi5fQ0GRw0AiIeIm3ohBFehHPqVMmqTeeNdFeEzsAi2RDcq6aOuuppSf3aOz7j00reA0qBSr");

// -------------------------------------------------------
// CheckoutForm — the inner form component
// It must be inside <Elements> to use useStripe/useElements
// -------------------------------------------------------
function CheckoutForm() {
  const [{ basket, user }, dispatch] = useContext(DataContext);
  const navigate = useNavigate();

  // Stripe hooks — give us access to the Stripe instance
  // and the CardElement's value
  const stripe = useStripe();
  const elements = useElements();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);

  // Total in dollars
  const total = basket.reduce((sum, item) => sum + item.price * item.amount, 0);

  // -------------------------------------------------------
  // Step 1: As soon as the basket changes, call our backend
  // to create a Stripe PaymentIntent and get the clientSecret.
  // We send the amount in cents (multiply dollars by 100).
  // -------------------------------------------------------
  useEffect(() => {
    if (basket.length === 0) return;

    const getClientSecret = async () => {
      try {
        // Get the logged-in user's Firebase token to authenticate the request
        const token = await auth.currentUser?.getIdToken();

        // Call our backend to create a PaymentIntent
        // Amount must be in cents: $19.99 → 1999
        const response = await axios.post(
          `${backendUrl}/payment/create`,
          { amount: Math.round(total * 100) },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        // Store the clientSecret — we need it to confirm the payment
        setClientSecret(response.data.data.clientSecret);
      } catch (err) {
        setError("Failed to initialize payment. Please try again.");
        console.error("Payment intent error:", err);
      }
    };

    getClientSecret();
  }, [basket, total]);

  // -------------------------------------------------------
  // Step 2: User submits the form — confirm the card payment
  // -------------------------------------------------------
  const handleOrder = async (e) => {
    e.preventDefault();
    setError("");

    // Basic field validation
    if (!name || !address) {
      setError("Please fill in your delivery details.");
      return;
    }

    if (!stripe || !elements) {
      // Stripe.js hasn't loaded yet — wait
      return;
    }

    setProcessing(true);

    try {
      // Ask Stripe to confirm the payment using the card details
      // entered in the CardElement and the clientSecret from the backend
      const { paymentIntent, error: stripeError } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardElement),
            billing_details: { name },
          },
        }
      );

      if (stripeError) {
        // Stripe rejected the card (wrong number, insufficient funds, etc.)
        setError(stripeError.message);
        setProcessing(false);
        return;
      }

      // -------------------------------------------------------
      // Step 3: Payment succeeded — save the order to Firestore
      // -------------------------------------------------------
      if (paymentIntent.status === "succeeded") {
        // Get the user's Firebase token again for the order request
        const token = await auth.currentUser?.getIdToken();

        // Save the order to our backend (which stores it in Firestore)
        await axios.post(
          `${backendUrl}/orders`,
          {
            basket,
            amount: total,
            paymentIntentId: paymentIntent.id, // proof that payment was made
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        // Clear the basket since the order is placed
        dispatch({ type: Type.EMPTY_BASKET });

        setSucceeded(true);
        setProcessing(false);

        // Redirect to orders page
        navigate("/Orders");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setProcessing(false);
      console.error("Order placement error:", err);
    }
  };

  return (
    <>
      {/* checkout header */}
      <div className={Classes.checkout__header}>
        <Link to="/">
          <img
            src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
            alt="amazon logo"
            className={Classes.logo}
          />
        </Link>
        <h2 className={Classes.checkout__title}>Checkout</h2>
      </div>

      <div className={Classes.payment__container}>
        {/* Left - delivery + payment form */}
        <div className={Classes.payment__left}>

          {/* Section 1 - delivery address */}
          <div className={Classes.section}>
            <div className={Classes.section__title}>
              <h3>1</h3>
              <h3>Delivery Address</h3>
            </div>
            <div className={Classes.section__body}>
              <p className={Classes.user__email}>{user ? user.email : "Guest"}</p>
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={Classes.input}
              />
              <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={Classes.input}
              />
            </div>
          </div>

          <hr />

          {/* Section 2 - review items */}
          <div className={Classes.section}>
            <div className={Classes.section__title}>
              <h3>2</h3>
              <h3>Review Items</h3>
            </div>
            <div className={Classes.section__body}>
              {basket.map((item) => (
                <div key={item.id} className={Classes.review__item}>
                  <img src={item.image} alt={item.title} />
                  <div className={Classes.review__info}>
                    <p className={Classes.review__title}>{item.title}</p>
                    <Rating value={item.rating?.rate} precision={0.1} readOnly size="small" />
                    <p className={Classes.review__price}>
                      ${(item.price * item.amount).toFixed(2)}
                    </p>
                    <span className={Classes.review__qty}>Qty: {item.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <hr />

          {/* Section 3 - payment — Stripe CardElement */}
          <div className={Classes.section}>
            <div className={Classes.section__title}>
              <h3>3</h3>
              <h3>Payment Method</h3>
            </div>
            <div className={Classes.section__body}>
              {error && <p className={Classes.error}>{error}</p>}

              {/* Stripe's CardElement renders a secure card input.
                  It handles card number, expiry, and CVV all in one. */}
              <div className={Classes.card__element}>
                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: "14px",
                        color: "#111",
                        "::placeholder": { color: "#aab7c4" },
                      },
                      invalid: { color: "#fa755a" },
                    },
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right - order summary */}
        <div className={Classes.payment__right}>
          <h3 className={Classes.summary__title}>
            Order Total: <CurrencyFormat amount={total} />
          </h3>
          <p className={Classes.summary__count}>
            {basket.reduce((sum, i) => sum + i.amount, 0)} items
          </p>
          <button
            onClick={handleOrder}
            disabled={processing || succeeded || basket.length === 0 || !stripe}
            className={Classes.order__btn}
          >
            {processing ? "Processing..." : "Place your order"}
          </button>
          <p className={Classes.terms}>
            By placing your order, you agree to Amazon's privacy notice and conditions of use.
          </p>
        </div>
      </div>
    </>
  );
}

// -------------------------------------------------------
// Payment — wraps CheckoutForm in Stripe's Elements provider
// Elements must wrap any component that uses Stripe hooks.
// -------------------------------------------------------
export default function Payment() {
  return (
    <LayOut>
      {/* Elements provides Stripe context to all child components */}
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </LayOut>
  );
}
