import { auth } from "./firebase.js";

import {
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async (e) => {

    e.preventDefault();

    await signOut(auth);

   showToast("👋 Logged Out Successfully");
   setTimeout(() => {
    window.location.href = "login.html";
}, 1000);

    

});