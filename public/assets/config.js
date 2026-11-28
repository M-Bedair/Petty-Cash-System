/* ============================================================
   إعدادات المشروع
   ------------------------------------------------------------
   أول ما تعمل مشروع Firebase، هات إعدادات تطبيق الويب من:
   Firebase Console → Project settings → Your apps → Web app → Config
   وحط القيم تحت مكان القيم الفاضية.
   طول ما القيم فاضية، التطبيق بيشتغل "وضع تجريبي" ببيانات على
   المتصفح بس (من غير Firebase) — تقدر تجربه على طول.
   ============================================================ */
window.PC = window.PC || {};

window.PC_CONFIG = {
  firebaseConfig = {
  apiKey: "AIzaSyA7gU47VNAkDLPtujZaMOFf6zzIMXSBn5I",
  authDomain: "retac-cash-web.firebaseapp.com",
  projectId: "retac-cash-web",
  storageBucket: "retac-cash-web.firebasestorage.app",
  messagingSenderId: "373655370765",
  appId: "1:373655370765:web:5080a0e3b05f7c06d0e944",
  measurementId: "G-HWJK655Q0F"
};
  // 'auto' = تجريبي لحد ما الإعدادات تتكمل | true = تجريبي دايمًا | false = Firebase دايمًا
  demo: 'auto'
};

PC.isFirebaseConfigured = function () {
  var c = (window.PC_CONFIG && window.PC_CONFIG.firebase) || {};
  if (window.PC_CONFIG && window.PC_CONFIG.demo === true) return false;
  if (window.PC_CONFIG && window.PC_CONFIG.demo === false) return true;
  return !!(c.apiKey && c.projectId && String(c.apiKey).indexOf('PASTE') === -1);
};
