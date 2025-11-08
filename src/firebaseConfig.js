// Firebase web config (inserted from user)
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBDyJyW7Bo76CoiSh-Lg4mS9UBH5PX_ENY",
  authDomain: "the-bb-biryani-house.firebaseapp.com",
  projectId: "the-bb-biryani-house",
  storageBucket: "the-bb-biryani-house.firebasestorage.app",
  messagingSenderId: "188179103097",
  appId: "1:188179103097:web:18860a3168203f03a2c3a8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
