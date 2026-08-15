// -------------------------------------------------------
// index.js — Server entry point
//
// This file starts the Express server.
// Render.com will run this file automatically when deployed.
//
// Locally: node index.js
// On Render: automatically runs "node index.js" from package.json start script
// -------------------------------------------------------

require("dotenv").config();
const app = require("./src/app");

// Use the PORT environment variable if available (Render sets this automatically)
// or fall back to 5001 for local development
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
