// -------------------------------------------------------
// response.js — Standardized API response helpers
//
// Instead of writing res.status(200).json({ ... }) differently
// in every controller, we use these helpers to keep all
// API responses in the same consistent shape:
//
//   Success: { success: true,  data: { ... } }
//   Error:   { success: false, message: "..." }
//
// This makes the frontend easier to work with — it always
// knows what shape the response will be.
// -------------------------------------------------------

/**
 * Send a successful response.
 * @param {Object} res      - Express response object
 * @param {Object} data     - The data to send back to the client
 * @param {number} [statusCode=200] - HTTP status code (default 200)
 */
const sendSuccess = (res, data, statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    data,
  });
};

/**
 * Send an error response.
 * @param {Object} res      - Express response object
 * @param {string} message  - Human-readable error message
 * @param {number} [statusCode=500] - HTTP status code (default 500)
 */
const sendError = (res, message, statusCode = 500) => {
  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = { sendSuccess, sendError };
