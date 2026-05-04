import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAb09-vxwmx-kK45yPta2kIInrIsf5-zCk",
  authDomain: "formulario-b1143.firebaseapp.com",
  databaseURL: "https://formulario-b1143-default-rtdb.firebaseio.com",
  projectId: "formulario-b1143",
  storageBucket: "formulario-b1143.firebasestorage.app",
  messagingSenderId: "32236590470",
  appId: "1:32236590470:web:a5bcf027308ea5acbfc807",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);
