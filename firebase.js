import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDnnp869Q5vZm1jt7d6FzVE55Bvoqsl5dY",
  authDomain: "stylehub-744b2.firebaseapp.com",
  projectId: "stylehub-744b2",
  storageBucket: "stylehub-744b2.firebasestorage.app",
  messagingSenderId: "536525458733",
  appId: "1:536525458733:web:7e79453b34c9c5c0b557a4",
  measurementId: "G-6503BYVVCB"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { auth };