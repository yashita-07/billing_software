// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";  

const firebaseConfig = {
    apiKey: "AIzaSyCqhP1QJzi3QZVZ2O3B4CGf_Quk0ozaiwY",
    authDomain: "invoice-app-d0198.firebaseapp.com",
    projectId: "invoice-app-d0198",
    storageBucket: "invoice-app-d0198.firebasestorage.app",
    messagingSenderId: "987440030416",
    appId: "1:987440030416:web:b790fe60a8b7ad496db4d5",
    measurementId: "G-ZLQG4CP2EZ"
};



// Initialize Firebase  
export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore(app);
