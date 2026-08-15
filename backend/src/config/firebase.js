// -------------------------------------------------------
// firebase.js — Firebase Admin SDK setup
//
// Firebase Admin is the server-side version of Firebase.
// It gives us full access to Firestore (database) and
// the ability to verify user tokens sent from the frontend.
//
// We initialize it once here and export it so every other
// file in the backend can import and use it.
//
// serviceAccountKey.json is downloaded from:
// Firebase Console → Project Settings → Service Accounts → Generate new private key
// Place the file in the backend/ root and NEVER commit it to git.
// -------------------------------------------------------

const admin = require("firebase-admin");
const path = require("path");

// Load the service account key from the backend root folder
const serviceAccount = require(path.join(__dirname, "../../serviceAccountKey.json"));

// Initialize the Firebase Admin app only once.
// If it's already initialized (e.g. during hot reload), skip it.
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

// Firestore is our database — we use it to save and read orders.
const db = admin.firestore();

module.exports = { admin, db };
