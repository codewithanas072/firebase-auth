import { firebaseConfig } from './firebase_config.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import {
    getAuth,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
}
    from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

const signin = document.getElementById("signin")
const email = document.getElementById("email")
const password = document.getElementById("password")
const google = document.getElementById("google")

google.addEventListener("click", async function () {
    const provider = new GoogleAuthProvider()
    await signInWithPopup(auth, provider)
        .then((user) => {


        })
        .catch((e) => {
            console.log(e)

        })

})


signin.addEventListener("click", async function () {
    await signInWithEmailAndPassword(auth, email.value, password.value)
        .then((user) => {
            if (user.user.emailVerified == false) { //check email verified or npot
                alert("Please verify your email")
            }
            else {
                console.log(user)
            }
        })
        .catch((e) => {
            console.log(e)

        })


})