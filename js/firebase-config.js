/* =========================================================
   CONFIGURAÇÃO FIREBASE (AUTH + CLOUD FIRESTORE)
   =========================================================
   Para ativar a publicação sincronizada no servidor para
   todos os visitantes do mundo (e bloquear qualquer invasor):
   1. Cria um projeto gratuito em https://console.firebase.google.com
   2. Ativa Authentication (E-mail/Senha) e cria apenas o teu utilizador.
   3. Ativa Cloud Firestore e cola as regras de 'firestore.rules'.
   4. Cola as tuas chaves abaixo e muda 'enabled' para true.
   ========================================================= */

/* =========================================================
   CONFIGURAÇÃO FIREBASE (AUTH + CLOUD FIRESTORE)
   ========================================================= */

window.VA_BACKEND_CONFIG = {
  enabled: true,
  firebaseConfig: {
    apiKey: "AIzaSyDkVZ7r1PibmuU_Ob2S9WA0reLeZyYnqWo",
    authDomain: "viralizouangola-f9bf9.firebaseapp.com",
    projectId: "viralizouangola-f9bf9",
    storageBucket: "viralizouangola-f9bf9.firebasestorage.app",
    messagingSenderId: "593254276598",
    appId: "1:593254276598:web:24e7f9910a73c0b9853bd7"
  }
};
