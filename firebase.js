// signup.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAAIx2bbLfjCfpSujjvrxDVRYryL7i7hCY",
    authDomain: "signup-form-2bcc9.firebaseapp.com",
    projectId: "signup-form-2bcc9",
    storageBucket: "signup-form-2bcc9.firebasestorage.app",
    messagingSenderId: "688562831707",
    appId: "1:688562831707:web:fb2b205f7ac54edb62da7e"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signupForm = document.querySelector("#signupForm");
if (signupForm) {
    signupForm.addEventListener("submit", async(e) => {
        e.preventDefault();

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;
        const password = document.querySelector("#password").value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                createdAt: new Date()
            });

            window.location.href = "login.html";

        } catch (error) {
            alert("❌ Error: " + error.message);
        }
    });
}

const loginForm = document.querySelector("#loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async(e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
        const auth = getAuth();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            window.location.href = "index.html";
        } catch (error) {
            alert("❌ Error: " + error.message);
        }
    });
}