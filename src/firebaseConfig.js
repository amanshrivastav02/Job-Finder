// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDOdjPU9JSqSl4qKYrUh5ODclhPFcWjU7Y",
  authDomain: "jobfinder-81b71.firebaseapp.com",
  projectId: "jobfinder-81b71",
  storageBucket: "jobfinder-81b71.firebasestorage.app",
  messagingSenderId: "1071329433672",
  appId: "1:1071329433672:web:7129e083f918a14e48207d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
export default app;