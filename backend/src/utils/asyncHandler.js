// -------------------------------------------------------
// asyncHandler.js — Async error wrapper
//
// Every controller function is async (uses await).
// If something goes wrong inside an async function,
// the error needs to be caught and passed to Express's
// error handler — otherwise the server just hangs.
//
// Instead of writing try/catch in every controller,
// we wrap the controller with this utility.
// It catches any error automatically and passes it to next().
//
// Usage:
//   router.get("/example", asyncHandler(async (req, res) => {
//     const data = await someAsyncOperation();
//     res.json(data);
//   }));
// -------------------------------------------------------

const asyncHandler = (fn) => (req, res, next) => {
  // Run the async function and catch any errors,
  // passing them to Express's next() error handler.
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
