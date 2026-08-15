import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase project configuration
// These values are safe to keep in the frontend (they are public keys)
const firebaseConfig = {
  apiKey: "AIzaSyBE-CmDDVx0qQ5nipXub2NevYkfJKiSn48",
  authDomain: "clone-82876.firebaseapp.com",
  projectId: "clone-82876",
  storageBucket: "clone-82876.firebasestorage.app",
  messagingSenderId: "579262813932",
  appId: "1:579262813932:web:3d3ae2f88a93c7c544b7c9"
};

// Initialize the Firebase app with the config above
const app = initializeApp(firebaseConfig);

// Export the auth instance so we can use it anywhere in the app
// (sign in, sign up, sign out, get current user token)
export const auth = getAuth(app);
