
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD3Oj3_tPfBHycrtOdcUf5qTUnBJN75iSU",
  authDomain: "anees-poultry-wala.firebaseapp.com",
  projectId: "anees-poultry-wala",
  storageBucket: "anees-poultry-wala.firebasestorage.app",
  messagingSenderId: "931905278237",
  appId: "1:931905278237:web:5f02a7adaa312c6f9111f4",
  measurementId: "G-Q1659GNHTN"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
