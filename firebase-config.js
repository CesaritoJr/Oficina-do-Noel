/**
 * CONFIGURAÇÃO DO GOOGLE FIREBASE (FIRESTORE)
 */
const FIREBASE_CONFIG = {
  apiKey: "COLE_SUA_API_KEY_AQUI",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  projectId: "SEU_PROJETO_ID",
  storageBucket: "SEU_PROJETO.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};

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
