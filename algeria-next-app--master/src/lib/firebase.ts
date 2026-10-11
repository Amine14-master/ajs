import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAgMUWYF1wHiThKlEC5cNG-FojEF5dAij8",
  authDomain: "algeria-job-summit.firebaseapp.com",
  databaseURL: "https://algeria-job-summit-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "algeria-job-summit",
  storageBucket: "algeria-job-summit.firebasestorage.app",
  messagingSenderId: "25221079359",
  appId: "1:25221079359:web:244369a2cda6a2aee3f38a",
  measurementId: "G-PEJFM32VGL",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const rtdb = getDatabase(app);
export const storage = getStorage(app);
export default app;
