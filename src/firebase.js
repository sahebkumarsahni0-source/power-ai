import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCHhhb0aJQnBuFtywWkAbUAAn_C-M02_OM",
  authDomain: "powerai-fdb29.firebaseapp.com",
  projectId: "powerai-fdb29",
  storageBucket: "powerai-fdb29.firebasestorage.app",
  messagingSenderId: "26339992992",
  appId: "1:26339992992:web:56b60b33a1efa0b38d70c5",
  measurementId: "G-ZF5TY9Q4HM",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export default app;