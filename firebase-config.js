/**
 * CONFIGURAÇÃO DO GOOGLE FIREBASE (FIRESTORE)
 */
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHl8xatzvM1eA5Sh93tVlcNsXBEqruHGM",
  authDomain: "oficina-do-noel.firebaseapp.com",
  projectId: "oficina-do-noel",
  storageBucket: "oficina-do-noel.firebasestorage.app",
  messagingSenderId: "791464078498",
  appId: "1:791464078498:web:394d556d256905e0797bfb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

let db = null;
let isFirebaseReady = false;

(function initFirebase() {
  const isConfigured =
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.includes("COLE_SUA_API_KEY");

  if (isConfigured && typeof firebase !== "undefined") {
    try {
      firebase.initializeApp(FIREBASE_CONFIG);
      db = firebase.firestore();
      isFirebaseReady = true;
      console.log("✅ Conectado ao Google Firebase Firestore!");
    } catch (err) {
      console.warn("⚠️ Falha ao iniciar Firebase, usando armazenamento local:", err);
    }
  } else {
    console.info("ℹ️ Firebase não configurado. Usando armazenamento local (LocalStorage).");
  }
})();
