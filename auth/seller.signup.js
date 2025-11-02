import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification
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

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

let customerName = document.getElementById("signup-name");
let  storeName = document.getElementById("signup-store");
let email = document.getElementById("signup-email");
let password = document.getElementById("signup-password");
let getBtn = document.getElementById("signUpBtn");
let googleBtn = document.getElementById("googleBtn");

googleBtn.addEventListener("click", () => {
  signInWithPopup(auth, provider)
    .then((result) => {
      const user = result.user;
      Swal.fire({
        title: "Welcome Seller!",
        text: "Sign Up Successful",
        icon: "success",
      }).then(() => {
        window.location.href = "../seller-dashboard.html";
      });
    })
    .catch(() => {
      Swal.fire({
        title: "SignUp Failed!",
        text: "Please Try Again!",
        icon: "error",
      });
    });
});

getBtn.addEventListener("click", async () => {
  if (
    !customerName.value.trim() ||
    !email.value.trim() ||
    !password.value.trim()
  ) {
    Swal.fire({
      title: "SignUp Failed!",
      text: "All fields are required.",
      icon: "error",
    });
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    Swal.fire({
      title: "Invalid Email!",
      text: "Please enter a valid email address.",
      icon: "error",
    });
    return;
  }

  if (password.value.trim().length < 6) {
    Swal.fire({
      title: "Weak Password!",
      text: "Password must be at least 6 characters long.",
      icon: "error",
    });
    return;
  }

  try {
    await addDoc(collection(db, "admins"), {
      name: customerName.value.trim(),
      email: email.value.trim(),
      password: password.value.trim(),
      storeName: storeName.value.trim(),
    });
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value.trim()
    );
    await sendEmailVerification(userCredential.user, {
      url: "https://modrenmart-verification.netlify.app" 
    });

    Swal.fire({
      title: "Verify Your Email",
      text: "A verification link has been sent to your email. Please check your inbox.",
      icon: "info",
    }).then(() => {
      window.location.href = "./seller.login.html";
    });

  } catch (error) {
    console.error(error);
    Swal.fire({
      title: "SignUp Failed!",
      text: error.message,
      icon: "error",
    });
  }
});
