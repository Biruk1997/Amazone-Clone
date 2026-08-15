// -------------------------------------------------------
// auth.js — Firebase Auth token verification middleware
//
// When the frontend makes a request to a protected route
// (like placing an order), it sends the logged-in user's
// Firebase ID token in the request header like this:
//
//   Authorization: Bearer <token>
//
// This middleware:
//   1. Reads that token from the header
//   2. Asks Firebase Admin to verify it is real and not expired
//   3. If valid  → attaches the decoded user info to req.user
//                  and calls next() to continue to the controller
//   4. If invalid → sends back a 401 Unauthorized error
//
// Any route that needs the user to be logged in should use
// this middleware before the controller.
// -------------------------------------------------------

const { admin } = require("../config/firebase");
const { sendError } = require("../utils/response");

const verifyToken = async (req, res, next) => {
  // The token is sent in the Authorization header as "Bearer <token>"
  const authHeader = req.headers.authorization;

  // If there is no Authorization header at all, reject the request
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return sendError(res, "Unauthorized: No token provided.", 401);
  }

  // Extract just the token part after "Bearer "
  const token = authHeader.split("Bearer ")[1];

  try {
    // Ask Firebase Admin to verify the token.
    // If the token is valid, it returns the decoded user info
    // (uid, email, etc.)
    const decodedUser = await admin.auth().verifyIdToken(token);

    // Attach the decoded user to the request object so controllers
    // can access it via req.user (e.g. req.user.uid, req.user.email)
    req.user = decodedUser;

    // Move on to the next middleware or controller
    next();
  } catch (error) {
    // Token was invalid, expired, or tampered with
    return sendError(res, "Unauthorized: Invalid or expired token.", 401);
  }
};

module.exports = verifyToken;
