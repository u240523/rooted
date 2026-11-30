import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAXpXVPg5m0lq7b-p3lLtRKLIITqpSoWro",
  authDomain: "rooted-27cf0.firebaseapp.com",
  projectId: "rooted-27cf0",
  storageBucket: "rooted-27cf0.firebasestorage.app",
  messagingSenderId: "763222293552",
  appId: "1:763222293552:web:993ff2dcb3c0a7beee41f5",
  measurementId: "G-N45SKCDDLN"
};

// Initialise Firebase
const app = initializeApp(firebaseConfig);

// Initialise authentication
export const auth = getAuth(app);

// Initialise Firestore database
export const db = getFirestore(app);

export default app;