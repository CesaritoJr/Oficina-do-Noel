/**
 * CONFIGURAÇÃO DO GOOGLE FIREBASE (FIRESTORE)
 */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCHl8xatzvM1eA5Sh93tVlcNsXBEqruHGM",
  authDomain: "oficina-do-noel.firebaseapp.com",
  projectId: "oficina-do-noel",
  storageBucket: "oficina-do-noel.firebasestorage.app",
  messagingSenderId: "791464078498",
  appId: "1:791464078498:web:394d556d256905e0797bfb"
};

let db = null;
let isFirebaseReady = false;

(function initFirebase() {
  if (typeof firebase !== "undefined") {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      db = firebase.firestore();
      isFirebaseReady = true;
      console.log("Conectado ao Google Firebase Firestore!");
    } catch (err) {
      console.warn("Falha ao iniciar Firebase, usando armazenamento local:", err);
    }
  } else {
    console.info("Firebase não carregado. Usando armazenamento local (LocalStorage).");
  }
})();
