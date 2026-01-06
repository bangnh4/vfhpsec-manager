import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB-1g-93ICr8sVJmgcJJOuh7dYnmGL6qN4",
  authDomain: "vfhpsec.firebaseapp.com",
  databaseURL: "https://vfhpsec-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "vfhpsec",
  storageBucket: "vfhpsec.firebasestorage.app",
  messagingSenderId: "386531823408",
  appId: "1:386531823408:web:9d88407f42a825fcc7c2f5"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
export default app;