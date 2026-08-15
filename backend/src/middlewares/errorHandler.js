// -------------------------------------------------------
// errorHandler.js — Global Express error handler
//
// Express has a special type of middleware for handling errors.
// It takes 4 parameters: (err, req, res, next).
// When any route or middleware calls next(error), or when
// asyncHandler catches an unhandled error, Express
// automatically routes it here.
//
// This middleware:
//   1. Logs the error to the console (useful for debugging)
//   2. Sends a clean JSON error response to the client
//
// It is registered LAST in app.js, after all routes,
// so it can catch errors from anywhere in the app.
// -------------------------------------------------------

const { sendError } = require("../utils/response");

const errorHandler = (err, req, res, next) => {
  // Log the full error stack trace so we can debug it in the console
  console.error("Unhandled error:", err.stack || err.message);

  // Get the status code from the error if it was set,
  // otherwise default to 500 Internal Server Error
  const statusCode = err.statusCode || 500;

  // Send a clean error message back to the frontend
  sendError(res, err.message || "Something went wrong on the server.", statusCode);
};

module.exports = errorHandler;
