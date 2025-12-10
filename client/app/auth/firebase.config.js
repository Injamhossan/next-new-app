// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyDXZbuUaZOvqDzWZe-M7-r9-ovT2x6n6o4",
  authDomain: "next-futura.firebaseapp.com",
  projectId: "next-futura",
  storageBucket: "next-futura.firebasestorage.app",
  messagingSenderId: "725113285024",
  appId: "1:725113285024:web:904957c0b989f77d069cc5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app);

export {app, auth};