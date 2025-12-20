// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZSfKCuegS1w1-2jMH5ZeW-zhsvFB_DgU",
  authDomain: "travo-44401.firebaseapp.com",
  projectId: "travo-44401",
  storageBucket: "travo-44401.firebasestorage.app",
  messagingSenderId: "594977757012",
  appId: "1:594977757012:web:abc54fc3db3ed8a4dd9ac1",
  measurementId: "G-3NVEBF8GWY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

export default app;