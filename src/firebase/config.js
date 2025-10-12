// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAW4ws-_1ZbBCr8Qb8PW5TJGoVtoedw_GI",
  authDomain: "productos-8b1e1.firebaseapp.com",
  projectId: "productos-8b1e1",
  storageBucket: "productos-8b1e1.firebasestorage.app",
  messagingSenderId: "591849809151",
  appId: "1:591849809151:web:15d6bebd3a9c62ff9958ca"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

