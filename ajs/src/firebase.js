// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { isSupported, getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBS_s-Bh0mgv6X1qiMrKv7LlI6z8Ra8Szg",
  authDomain: "ajss-226ba.firebaseapp.com",
  databaseURL: "https://ajss-226ba-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "ajss-226ba",
  storageBucket: "ajss-226ba.firebasestorage.app",
  messagingSenderId: "773685448922",
  appId: "1:773685448922:web:9f402d0506fc4ed4a055e3",
  measurementId: "G-4DJWL37SY2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

let analytics = null;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      try {
        analytics = getAnalytics(app);
      } catch (err) {
        // Fallback or ignore
      }
    }
  }).catch(() => {});
}

export { analytics };
export const db = getDatabase(app);
export const storage = getStorage(app);

