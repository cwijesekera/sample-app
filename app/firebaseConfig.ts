import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBTyRhWvjFrysMq247oPM6jwkFWLVxLiTs",
  authDomain: "sample-app-1-a9585.firebaseapp.com",
  projectId: "sample-app-1-a9585",
  storageBucket: "sample-app-1-a9585.firebasestorage.app",
  messagingSenderId: "947487162250",
  appId: "1:947487162250:web:9dfb29088baba05fd89273",
  measurementId: "G-6LGHF4QG4Z"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};