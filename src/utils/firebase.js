// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBYKIDCDkFp2FO5H4pBWeewu1DvcOKI4rg",
  authDomain: "netflix-gpt-843ef.firebaseapp.com",
  projectId: "netflix-gpt-843ef",
  storageBucket: "netflix-gpt-843ef.firebasestorage.app",
  messagingSenderId: "450225176258",
  appId: "1:450225176258:web:1a7cdbbe2a78094bdcc55b",
  measurementId: "G-4BMDFNT3KK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();