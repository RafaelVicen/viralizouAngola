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

window.VA_BACKEND_CONFIG = {
  enabled: false,
  firebaseConfig: {
    apiKey: "COLA_AQUI_A_TUA_API_KEY",
    authDomain: "teu-projeto.firebaseapp.com",
    projectId: "teu-projeto",
    storageBucket: "teu-projeto.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:000000000000"
  }
};
