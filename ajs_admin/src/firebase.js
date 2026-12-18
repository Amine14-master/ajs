import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyBS_s-Bh0mgv6X1qiMrKv7LlI6z8Ra8Szg",
  authDomain: "ajss-226ba.firebaseapp.com",
  databaseURL: "https://ajss-226ba-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "ajss-226ba",
  storageBucket: "ajss-226ba.firebasestorage.app",
  messagingSenderId: "773685448922",
  appId: "1:773685448922:web:5f1263763cd1248ca055e3",
  measurementId: "G-17S9M9LHW1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getDatabase(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
