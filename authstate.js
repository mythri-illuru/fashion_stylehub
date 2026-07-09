import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const loginLink = document.getElementById("loginLink");
const profileMenu = document.getElementById("profileMenu");
const userEmail = document.getElementById("userEmail");

onAuthStateChanged(auth, (user) => {

    if (user) {

        loginLink.style.display = "none";
        profileMenu.style.display = "block";

        userEmail.textContent = user.email;

    } else {

        loginLink.style.display = "block";
        profileMenu.style.display = "none";

    }

});