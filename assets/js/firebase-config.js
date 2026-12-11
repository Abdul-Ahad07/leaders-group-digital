// Firebase Web App configuration (public by design; secure data with Firestore Rules).
// Copy your Firebase project config from Firebase Console > Project settings > Your apps.
export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID"
};
export const firebaseReady = !Object.values(firebaseConfig).some(v => String(v).includes("YOUR_"));
