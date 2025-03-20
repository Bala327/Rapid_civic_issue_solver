// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyADwCEefrzWIdrIRdHQZwCPpGoa3xmSbd4",
  authDomain: "rapid-civic-issue-solver.firebaseapp.com",
  projectId: "rapid-civic-issue-solver",
  storageBucket: "rapid-civic-issue-solver.appspot.com", // ✅ Fixed storageBucket
  messagingSenderId: "260955231530",
  appId: "1:260955231530:web:e4d03496f504a5d1ac3a53",
  measurementId: "G-CGX2K3RE73"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // ✅ Correctly initialize authentication
const analytics = getAnalytics(app);

// Export auth correctly
export { auth };
