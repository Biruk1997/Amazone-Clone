// -------------------------------------------------------
// order.jsx — Orders page
//
// This page fetches and displays all past orders for
// the currently logged-in user.
//
// How it works:
//   1. When the page loads, we check if the user is signed in
//   2. We get their Firebase auth token
//   3. We call our backend GET /orders with the token
//      → Backend verifies the token and fetches orders from Firestore
//      → Returns an array of order objects
//   4. We display each order with its items, total, and date
// -------------------------------------------------------

import React, { useContext, useEffect, useState } from "react";
import Classes from "./Order.module.css";
import LayOut from "../../Components/LayOut/LayOut";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import { Rating } from "@mui/material";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import { Link } from "react-router-dom";
import axios from "axios";
import { backendUrl } from "../../Api/EndPoint";
import { auth } from "../../firebase";
import Loader from "../../Components/Loader/Loader";

export default function Order() {
  const [{ user }] = useContext(DataContext);

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // -------------------------------------------------------
  // Fetch orders when the user state is available.
  // We depend on [user] so it re-runs if the user signs in.
  // -------------------------------------------------------
  useEffect(() => {
    // Only fetch if the user is signed in
    if (!user) return;

    const fetchOrders = async () => {
      setIsLoading(true);
      setError("");

      try {
        // Get the user's Firebase ID token to authenticate the request
        const token = await auth.currentUser?.getIdToken();

        // Call the backend to get this user's orders
        const response = await axios.get(`${backendUrl}/orders`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // response.data.data.orders is the array of orders from Firestore
        setOrders(response.data.data.orders);
      } catch (err) {
        setError("Failed to load orders. Please try again.");
        console.error("Fetch orders error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  return (
    <LayOut>
      <div className={Classes.orders__container}>
        <h1 className={Classes.orders__title}>Your Orders</h1>

        {/* If not signed in — show sign in prompt */}
        {!user ? (
          <div className={Classes.not__signed}>
            <p>Please sign in to view your orders.</p>
            <Link to="/Auth" className={Classes.signin__link}>
              Sign In
            </Link>
          </div>

        /* If loading — show spinner */
        ) : isLoading ? (
          <Loader />

        /* If there was an error fetching */
        ) : error ? (
          <div className={Classes.not__signed}>
            <p>{error}</p>
          </div>

        /* If signed in but no orders yet */
        ) : orders.length === 0 ? (
          <div className={Classes.empty__orders}>
            <img
              src="https://m.media-amazon.com/images/G/01/x-locale/cs/ya/images/birds._CB485922023_.png"
              alt="no orders"
              className={Classes.empty__img}
            />
            <h2>You have no orders yet.</h2>
            <p>When you place an order, it will appear here.</p>
            <Link to="/" className={Classes.shop__link}>
              Continue Shopping
            </Link>
          </div>

        /* If there are orders — show them */
        ) : (
          <div className={Classes.orders__list}>
            {orders.map((order) => (
              <div key={order.id} className={Classes.order__card}>

                {/* Order header — date, total, order ID */}
                <div className={Classes.order__header}>
                  <div className={Classes.order__meta}>
                    <span>ORDER PLACED</span>
                    {/* Format the ISO date string to a readable date */}
                    <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className={Classes.order__meta}>
                    <span>TOTAL</span>
                    <CurrencyFormat amount={order.amount} />
                  </div>
                  <div className={Classes.order__meta}>
                    <span>ORDER #</span>
                    <p className={Classes.order__id}>{order.id}</p>
                  </div>
                </div>

                {/* Order items */}
                <div className={Classes.order__items}>
                  {order.basket?.map((item) => (
                    <div key={item.id} className={Classes.order__item}>
                      <img src={item.image} alt={item.title} />
                      <div className={Classes.item__info}>
                        <p className={Classes.item__title}>{item.title}</p>
                        <Rating
                          value={item.rating?.rate}
                          precision={0.1}
                          readOnly
                          size="small"
                        />
                        <p className={Classes.item__price}>
                          ${(item.price * item.amount).toFixed(2)}
                        </p>
                        <span className={Classes.item__qty}>Qty: {item.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </LayOut>
  );
}
