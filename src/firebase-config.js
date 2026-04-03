// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging } from "firebase/messaging";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCk09t6SsezChsHf5ID9kjEMC58SR4aT3g",
  authDomain: "test-notification-rise.firebaseapp.com",
  projectId: "test-notification-rise",
  storageBucket: "test-notification-rise.firebasestorage.app",
  messagingSenderId: "482154083912",
  appId: "1:482154083912:web:650f07a2840ff06cfdca7d",
  measurementId: "G-Q9T16PSRY2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const messaging = getMessaging(app);

export { app, analytics, messaging };
