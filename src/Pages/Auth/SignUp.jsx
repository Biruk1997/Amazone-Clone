import React, { useState } from "react";
import Classes from "./SignUp.module.css";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const authHandler = async (action) => {
    setError("");

    // Basic validation before calling Firebase
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      if (action === "signup") {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate("/");
    } catch (err) {
      // Show a friendly message instead of the raw Firebase error
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
        setError("Incorrect email or password.");
      } else if (err.code === "auth/user-not-found") {
        setError("No account found with this email.");
      } else if (err.code === "auth/email-already-in-use") {
        setError("An account with this email already exists.");
      } else {
        setError(err.message);
      }
    }
  };

  return (
    <div className={Classes.container}>
      <Link to="/">
        <img
          className={Classes.logo}
          src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="amazon logo"
        />
      </Link>

      <div className={Classes.form__container}>
        <h1>Sign In</h1>
        {error && <p className={Classes.error}>{error}</p>}
        <form>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          <button onClick={(e) => { e.preventDefault(); authHandler("signin"); }} className={Classes.signin__btn}>
            Sign In
          </button>
        </form>

        <p className={Classes.divider}>
          By signing in you agree to Amazon's conditions of use.
        </p>

        <div className={Classes.signup__section}>
          <p>New to Amazon?</p>
          <button onClick={(e) => { e.preventDefault(); authHandler("signup"); }} className={Classes.signup__btn}>
            Create your Amazon account
          </button>
        </div>
      </div>
    </div>
  );
}