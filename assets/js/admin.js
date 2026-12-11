import { firebaseConfig, firebaseReady } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, collection, query, orderBy, limit, getDocs } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const status = document.getElementById("admin-status");
let auth, db, currentUser;
if (firebaseReady) {
  const app = initializeApp(firebaseConfig); auth = getAuth(app); db = getFirestore(app);
  onAuthStateChanged(auth, user => { currentUser = user; status.textContent = user ? `Signed in as ${user.email}. Firestore rules must authorize this account as admin.` : "Not signed in."; document.getElementById("logout-btn").classList.toggle("hidden", !user); });
} else status.textContent = "Add your Firebase web config in assets/js/firebase-config.js to enable admin features.";

document.getElementById("login-form").addEventListener("submit", async e => {
  e.preventDefault(); if (!auth) return;
  const f = new FormData(e.currentTarget);
  try { await signInWithEmailAndPassword(auth, f.get("email"), f.get("password")); status.textContent = "Signed in."; }
  catch (err) { status.textContent = err.message; }
});
document.getElementById("logout-btn").addEventListener("click", () => signOut(auth));
document.getElementById("settings-form").addEventListener("submit", async e => {
  e.preventDefault(); if (!currentUser) return status.textContent = "Please sign in first.";
  const f = new FormData(e.currentTarget);
  try { await setDoc(doc(db, "settings", "public"), { tagline: f.get("tagline"), contactEmail: f.get("contactEmail"), aiInstructions: f.get("aiInstructions") }, { merge: true }); status.textContent = "Settings saved."; }
  catch (err) { status.textContent = err.message; }
});
document.getElementById("load-leads").addEventListener("click", async () => {
  const target = document.getElementById("leads-list"); target.textContent = "";
  if (!currentUser) return target.textContent = "Sign in first.";
  try {
    const snap = await getDocs(query(collection(db, "leads"), orderBy("createdAt", "desc"), limit(30)));
    if (snap.empty) target.textContent = "No enquiries yet.";
    snap.forEach(d => { const x = d.data(); const item = document.createElement("article"); item.className = "lead-item"; const h = document.createElement("b"); h.textContent = x.name || "New enquiry"; const p = document.createElement("p"); p.textContent = `${x.email || ""} · ${x.service || ""}`; const m = document.createElement("p"); m.textContent = x.message || ""; item.append(h,p,m); target.append(item); });
  } catch (err) { target.textContent = err.message; }
});
