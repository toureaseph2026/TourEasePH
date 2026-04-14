import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore }  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth }       from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey:            "AIzaSyBwzw7QzZNKLaE-PaCiWzXYX-zvxJlGBo0",
  authDomain:        "toureaseph-4bc63.firebaseapp.com",
  projectId:         "toureaseph-4bc63",
  storageBucket:     "toureaseph-4bc63.firebasestorage.app",
  messagingSenderId: "734225651927",
  appId:             "1:734225651927:web:723993b87fd07e0edaf892",
  measurementId:     "G-YJ3BSZL0E9"
};

const app = initializeApp(firebaseConfig);

export const db   = getFirestore(app);
export const auth = getAuth(app);

// Activates Firebase mode in booking.js
window.USE_FIREBASE = true;
