
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBbG7ulzTQ9X8v0EcfhTFdLh0cTnUru518",
  authDomain: "goldcraft-96471.firebaseapp.com",
  databaseURL: "https://goldcraft-96471-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "goldcraft-96471",
  storageBucket: "goldcraft-96471.firebasestorage.app",
  messagingSenderId: "266239577421",
  appId: "1:266239577421:web:7d72f33dff607f279a7b04",
  measurementId: "G-SFRHP3N9J5"
};

const app = initializeApp(firebaseConfig);

const database = getDatabase(app);
const auth = getAuth(app);

export { database, auth };
