import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD8dobbNPjjvqa3qCmG0zBEnuOdov8GZlk",
  authDomain: "e-commerce-store-1bb90.firebaseapp.com",
  projectId: "e-commerce-store-1bb90",
  storageBucket: "e-commerce-store-1bb90.firebasestorage.app",
  messagingSenderId: "715911110595",
  appId: "1:715911110595:web:48df4984272443b8606776",
  measurementId: "G-KW3DQMXBRE",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let email = document.getElementById("login-email");
let password = document.getElementById("login-password");
let getBtn = document.getElementById("loginBtn");

getBtn.addEventListener("click", async () => {
  if (!email.value || !password.value) {
    Swal.fire({
      title: "Error!",
      text: "Please enter both email and password.",
      icon: "error",
    });
    return;
  }

  signInWithEmailAndPassword(auth, email.value, password.value)
    .then((userCredential) => {
      const user = userCredential.user;
      Swal.fire({
        title: "Login Successful!",
        text: "Welcome To Modren Mart!",
        icon: "success",
      }).then(() => {
        window.location.href = "../seller-dashboard.html";
      });
    })
    .catch((error) => {
      Swal.fire({
        title: "Login Failed!",
        text: "Please Check Your: Credentials",
        icon: "error",
      });
    });
});
