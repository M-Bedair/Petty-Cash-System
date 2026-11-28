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
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  // 'auto' = تجريبي لحد ما الإعدادات تتكمل | true = تجريبي دايمًا | false = Firebase دايمًا
  demo: 'auto'
};

PC.isFirebaseConfigured = function () {
  var c = (window.PC_CONFIG && window.PC_CONFIG.firebase) || {};
  if (window.PC_CONFIG && window.PC_CONFIG.demo === true) return false;
  if (window.PC_CONFIG && window.PC_CONFIG.demo === false) return true;
  return !!(c.apiKey && c.projectId && String(c.apiKey).indexOf('PASTE') === -1);
};
