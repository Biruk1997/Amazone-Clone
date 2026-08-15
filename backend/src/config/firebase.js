// -------------------------------------------------------
// firebase.js — Firebase Admin SDK setup
//
// On Render.com, we can't upload files directly, so we
// store the entire serviceAccountKey.json content as a
// single environment variable called FIREBASE_SERVICE_ACCOUNT.
//
// How to set it up on Render:
//   1. Open your serviceAccountKey.json file
//   2. Copy the entire contents
//   3. Go to Render → your service → Environment
//   4. Add a new variable:
//      Key:   FIREBASE_SERVICE_ACCOUNT
//      Value: paste the entire JSON content
//
// Locally: the file is still read from serviceAccountKey.json
// -------------------------------------------------------

const admin = require("firebase-admin");
const path = require("path");

let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  // On Render — parse the JSON string from the environment variable
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
} else {
  // Locally — read from the serviceAccountKey.json file
  serviceAccount = require(path.join(__dirname, "../../serviceAccountKey.json"));
}

// Initialize the Firebase Admin app only once
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

// Firestore is our database — used to save and read orders
const db = admin.firestore();

module.exports = { admin, db };
