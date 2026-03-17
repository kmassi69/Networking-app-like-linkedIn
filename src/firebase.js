import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import 'firebase/compat/auth';  // Import Firebase Authentication

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCa-cevrOfQXdsBRG4ZEfUId-f-Pow1fps",
  authDomain: "clone-23e3f.firebaseapp.com",
  projectId: "clone-23e3f",
  storageBucket: "clone-23e3f",
  messagingSenderId: "406518783284",
  appId: "1:406518783284:web:4eb15145987d0b05221961"
};

// Initialize Firebase
const firebaseApp = firebase.initializeApp(firebaseConfig);
const db = firebaseApp.firestore();
const auth = firebase.auth();  // Initialize Firebase Authentication

export { db, auth };  // Export both Firestore and Authentication

  
  