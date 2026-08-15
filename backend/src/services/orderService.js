// -------------------------------------------------------
// orderService.js — Firestore order logic
//
// This file contains all the database logic for orders.
// It talks directly to Firestore (Firebase's database).
//
// Firestore structure for orders:
//
//   users/                        ← collection
//     {userId}/                   ← document (one per user)
//       orders/                   ← sub-collection
//         {orderId}/              ← document (one per order)
//           basket:        [...]  ← array of items bought
//           amount:        59.98  ← total price in dollars
//           paymentIntentId: "pi_..." ← Stripe payment proof
//           createdAt:     Timestamp
//
// Why store under users/{userId}/orders?
//   This way each user only has access to their own orders.
//   Firestore security rules can enforce this easily.
// -------------------------------------------------------

const { db } = require("../config/firebase");

/**
 * Save a new order to Firestore under the user's orders sub-collection.
 *
 * @param {string} userId         - The Firebase UID of the logged-in user
 * @param {Array}  basket         - Array of cart items the user bought
 * @param {number} amount         - Total order amount in dollars
 * @param {string} paymentIntentId - Stripe PaymentIntent ID (proof of payment)
 * @returns {Object}              - The saved order data including the generated ID
 */
const saveOrder = async (userId, basket, amount, paymentIntentId) => {
  // Build the order object we want to store in Firestore
  const orderData = {
    basket,            // all items the user bought
    amount,            // total price in dollars
    paymentIntentId,   // Stripe payment proof
    createdAt: new Date().toISOString(), // timestamp of when the order was placed
  };

  // Save the order to:
  // Firestore → users → {userId} → orders → (auto-generated ID)
  const orderRef = await db
    .collection("users")
    .doc(userId)
    .collection("orders")
    .add(orderData);

  // Return the saved order with its auto-generated Firestore ID
  return { id: orderRef.id, ...orderData };
};

/**
 * Fetch all orders for a specific user from Firestore.
 *
 * @param {string} userId - The Firebase UID of the logged-in user
 * @returns {Array}       - Array of order objects sorted by newest first
 */
const getOrders = async (userId) => {
  // Get all documents from the user's orders sub-collection,
  // ordered by creation time (newest first)
  const snapshot = await db
    .collection("users")
    .doc(userId)
    .collection("orders")
    .orderBy("createdAt", "desc")
    .get();

  // snapshot.docs is an array of Firestore document snapshots.
  // We map over them to get plain JavaScript objects with the id included.
  const orders = snapshot.docs.map((doc) => ({
    id: doc.id,      // Firestore auto-generated document ID
    ...doc.data(),   // all the order fields (basket, amount, etc.)
  }));

  return orders;
};

module.exports = { saveOrder, getOrders };
