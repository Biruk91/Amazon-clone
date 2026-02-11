import firebase from "firebase/compat/app";
import { getAuth } from "firebase/auth";
import "firebase/compat/firestore";
import "firebase/compat/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGV_hV_enYLqJAHAmqhpi97jQxkbDwJZw",
  authDomain: "clone-f2b43.firebaseapp.com",
  projectId: "clone-f2b43",
  storageBucket: "clone-f2b43.firebasestorage.app",
  messagingSenderId: "590873707865",
  appId: "1:590873707865:web:70844b1ed787b4b86eb848",
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = app.firestore();
