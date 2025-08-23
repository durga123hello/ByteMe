// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

// ✅ Your Firebase Config (replace with yours)
const firebaseConfig = {
  apiKey: "AIzaSyCHbHl5ik9C3uyxZKuCQb3m1TjHh0NouiY",
  authDomain: "cyberspark-81a68.firebaseapp.com",
  projectId: "cyberspark-81a68",
  storageBucket: "cyberspark-81a68.firebasestorage.app",
  messagingSenderId: "537631761035",
  appId: "1:537631761035:web:ad74fe7eafbc6ab7142a8e"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Elements
const authDiv = document.getElementById("auth");
const appDiv = document.getElementById("app");
const whoami = document.getElementById("whoami");
const msg = document.getElementById("authMsg");

// Page switching
document.querySelectorAll("a[data-page]").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    showPage(link.dataset.page);
  });
});
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.hidden = true);
  document.getElementById(`page-${page}`).hidden = false;
  msg.textContent = "";
}

// Dark mode
document.getElementById("darkModeToggle").onclick = () =>
  document.body.classList.toggle("dark");

// Login
document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = loginEmail.value, pass = loginPassword.value;
  signInWithEmailAndPassword(auth, email, pass)
    .then(() => msg.textContent = "✅ Logged in!")
    .catch(err => msg.textContent = "❌ " + err.message);
});

// Signup
document.getElementById("signupForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = signupEmail.value, pass = signupPassword.value;
  createUserWithEmailAndPassword(auth, email, pass)
    .then(() => msg.textContent = "✅ Account created!")
    .catch(err => msg.textContent = "❌ " + err.message);
});

// Reset
document.getElementById("resetForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = resetEmail.value;
  sendPasswordResetEmail(auth, email)
    .then(() => msg.textContent = "📧 Reset email sent!")
    .catch(err => msg.textContent = "❌ " + err.message);
});

// Google login
document.getElementById("googleBtn").onclick = () => {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider).catch(err => msg.textContent = err.message);
};

// Anonymous login
document.getElementById("anonBtn").onclick = () => {
  signInAnonymously(auth).catch(err => msg.textContent = err.message);
};

// Logout
document.getElementById("logoutBtn").onclick = () => signOut(auth);

// Auth state observer
onAuthStateChanged(auth, user => {
  if (user) {
    authDiv.hidden = true;
    appDiv.hidden = false;
    whoami.textContent = user.isAnonymous ? "Guest User" : (user.email || "Unknown");
  } else {
    authDiv.hidden = false;
    appDiv.hidden = true;
    showPage("login");
  }
});
