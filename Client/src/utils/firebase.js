import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-assistant-989a6.firebaseapp.com",
  projectId: "ai-assistant-989a6",
  storageBucket: "ai-assistant-989a6.firebasestorage.app",
  messagingSenderId: "815852053493",
  appId: "1:815852053493:web:fbd59808698c6347d4b6bc",
  measurementId: "G-TY1TG13FGV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth , provider}

