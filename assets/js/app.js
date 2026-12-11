import { firebaseConfig, firebaseReady } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());
document.querySelector(".menu-toggle")?.addEventListener("click", () => document.querySelector(".main-nav")?.classList.toggle("open"));

const form = document.getElementById("lead-form");
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.getElementById("form-status");
  const data = Object.fromEntries(new FormData(form).entries());
  const submit = form.querySelector("button[type=submit]");
  submit.disabled = true; status.textContent = "Sending your enquiry…";
  try {
    if (!firebaseReady) throw new Error("Firebase is not configured yet. Add your Firebase web config first.");
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    await addDoc(collection(db, "leads"), { ...data, createdAt: serverTimestamp(), status: "new", source: "website" });
    form.reset(); status.textContent = "Thank you. Your enquiry has been sent successfully.";
  } catch (err) { status.textContent = err.message || "Could not send enquiry. Please try again."; }
  finally { submit.disabled = false; }
});
