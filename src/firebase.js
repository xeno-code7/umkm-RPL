import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCDjkUR-6rh9Ihc5Z6TvydeL6o96HqusD8",
  authDomain: "rpl-umkm.firebaseapp.com",
  projectId: "rpl-umkm",
  storageBucket: "rpl-umkm.firebasestorage.app",
  messagingSenderId: "618774691026",
  appId: "1:618774691026:web:daf5a518160641dedd810b",
  measurementId: "G-F16TK7Y6WP"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
