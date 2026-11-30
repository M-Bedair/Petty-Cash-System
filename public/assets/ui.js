/* ============================================================
   الواجهة: كل الشاشات والرسم والأحداث. تتعامل مع "store" واحد
   (تجريبي أو Firebase) عن طريق actions اللي بتتبعت من app.js.
   كل النصوص من PC.t() — عربي أو إنجليزي حسب اختيار المستخدم.
   ============================================================ */
window.PC = window.PC || {};
(function () {
'use strict';
var ICON = {
  wallet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path d="M3 8h15"/><circle cx="17" cy="13.5" r="1.4"/></svg>',
  bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 21 8H3z"/><path d="M5 8v8M9.5 8v8M14.5 8v8M19 8v8"/><path d="M3 19h18"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  undo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 9 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 9a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
  print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.6"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16.5 5.2a3.4 3.4 0 0 1 0 6.6M18 20a6.3 6.3 0 0 0-1.6-4.2"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  coins:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>',
  inbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h5l2 3h4l2-3h5"/><path d="M5.5 5h13l2.5 7v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8-8-4z"/></svg>',
  download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17"/><path d="M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.6 8.6 0 1 0 10.8 10.8z"/></svg>',
  key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4.2"/><path d="m11 11 8 8M16.5 16.5 19 14M14 14l2-2"/></svg>'
};

/* نصوص إضافية خاصة بالواجهة (اسم الفندق الإنجليزي) */
(function () {
  var more = {
    'set.hotelEn': ['اسم الفندق بالإنجليزي', 'Hotel name in English'],
    'set.hotelEn.hint': ['يظهر في الواجهة الإنجليزية والتقارير الإنجليزية.', 'Shown in the English UI and English reports.']
  };
  for (var k in more) { PC.I18N.ar[k] = more[k][0]; PC.I18N.en[k] = more[k][1]; }
})();

var cur = { state: null, actions: null };

function icon(n) { return ICON[n] || ''; }
function st() { return cur.state; }
function roleOf(s) { return (s.session && s.session.role) || 'employee'; }
function moneyTxt(n) { return PC.moneyTxt(n, st().settings); }
function moneyOf(n, s) { return PC.moneyTxt(n, s.settings); }
/* اسم الفندق: عربي أو إنجليزي حسب اللغة */
var DEFAULT_HOTEL_EN = 'Nefertari Abu Simbel Hotel';
function hotelName(s) {
  var cfg = (s && s.settings) || {};
  if (PC.lang === 'en') return cfg.hotelEn || DEFAULT_HOTEL_EN;
  return cfg.hotel || PC.t('app.subtitle');
}
/* الشعار مضمّن داخل الكود نفسه كـ data URI (PNG شفاف) — لا حاجة لرفع أي ملف صورة */
var LOGO_LIGHT_URI = 'data:image/png;base64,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';
var LOGO_DARK_URI = 'data:image/png;base64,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';
function logoHTML() {
  return '<span class="logo">' +
    '<img src="' + LOGO_LIGHT_URI + '" alt="" class="logo-img logo-lt">' +
    '<img src="' + LOGO_DARK_URI + '" alt="" class="logo-img logo-dk">' +
    '<span class="logo-fb">' + icon('shield') + '</span></span>';
}
function initLogos() {
  var boxes = document.querySelectorAll('.logo');
  for (var i = 0; i < boxes.length; i++) {
    (function (box) {
      if (box.getAttribute('data-logo') === '1') return;
      box.setAttribute('data-logo', '1');
      var lt = box.querySelector('img.logo-lt'), dk = box.querySelector('img.logo-dk');
      function drop(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
      function okLt() { box.classList.add('has-img'); }
      function badLt() { drop(lt); drop(dk); box.classList.remove('has-img'); }
      function badDk() { drop(dk); box.classList.add('no-dk'); }
      if (lt) {
        lt.addEventListener('load', okLt);
        lt.addEventListener('error', badLt);
        if (lt.complete) { if (lt.naturalWidth > 0) okLt(); else badLt(); }
      } else { badLt(); }
      if (dk) {
        dk.addEventListener('error', badDk);
        if (dk.complete && dk.naturalWidth === 0) badDk();
      }
    })(boxes[i]);
  }
}

/* ======================= root render ======================= */
PC.render = function (state, actions) {
  cur.state = state; cur.actions = actions;
  PC.applyDoc();
  var boot = PC.el('boot'), view = PC.el('view');
  if (!state.ready) {
    if (boot) { boot.style.display = ''; boot.innerHTML = '<div><div class="spinner"></div>' + PC.esc(PC.t('app.loading')) + '</div>'; }
    view.innerHTML = '';
    return;
  }
  if (boot) boot.style.display = 'none';
  if (state.fatal) { view.innerHTML = fatalView(state); initLogos(); return; }
  if (state.mode === 'firebase' && !state.session) { view.innerHTML = loginView(state); initLogos(); bindLogin(); return; }
  if (state.session && state.session.active === false) { view.innerHTML = blockedView('disabled'); initLogos(); return; }
  if (state.session && !state.session.role) { view.innerHTML = blockedView('noaccess'); initLogos(); return; }
  view.innerHTML = shell(state);
  initLogos();
  bindPage(state);
  dpS.open = null;
  dpEnhance();
  gsAfterRender(state);
};

function fatalView(s) {
  return '<div class="noaccess"><div class="card">' +
    '<div class="ico">' + icon('shield') + '</div><h2>' + PC.esc(PC.t('err.generic')) + '</h2>' +
    '<p>' + PC.esc(s.fatal) + '</p>' +
    '<button class="btn btn-ghost" onclick="location.reload()">' + PC.esc(PC.t('common.reload')) + '</button></div></div>';
}

function authCtrls() {
  var langLabel = PC.t('header.lang');
  var themeLabel = PC.t(PC.theme === 'dark' ? 'header.theme.toLight' : 'header.theme.toDark');
  return '<div class="auth-ctrl">' +
    '<button type="button" class="icon-btn" data-act="lang" title="' + PC.esc(langLabel) + '">' + icon('globe') + '<span>' + PC.esc(langLabel) + '</span></button>' +
    '<button type="button" class="icon-btn" data-act="theme" title="' + PC.esc(themeLabel) + '">' + (PC.theme === 'dark' ? icon('sun') : icon('moon')) + '</button>' +
  '</div>';
}

function loginView(s) {
  var hotel = hotelName(s);
  return '<div class="auth-wrap"><div class="auth-card">' + authCtrls() +
    '<div class="auth-brand auth-brand-center">' + logoHTML() + '<div>' +
      '<h2>' + PC.esc(hotel) + '</h2>' +
      '<p>' + PC.esc(PC.t('app.subtitle')) + '</p>' +
    '</div></div>' +
    '<h2 class="auth-title">' + PC.esc(PC.t('login.title')) + '</h2>' +
    '<div class="auth-err" id="li-err"></div>' +
    '<form id="loginForm" novalidate>' +
      '<div class="field"><label for="li-email">' + PC.esc(PC.t('login.email')) + '</label>' +
        '<input class="inp" id="li-email" type="email" autocomplete="username" dir="ltr" placeholder="name@hotel.com"></div>' +
      '<div class="field"><label for="li-pass">' + PC.esc(PC.t('login.password')) + '</label>' +
        '<input class="inp" id="li-pass" type="password" autocomplete="current-password" dir="ltr" placeholder="********"></div>' +
      '<button class="btn btn-primary" type="submit" id="li-btn">' + icon('check') + PC.esc(PC.t('login.submit')) + '</button>' +
    '</form>' +
    '<div class="auth-links"><button type="button" class="link-btn" data-act="forgot">' + PC.esc(PC.t('login.forgot')) + '</button></div>' +
  '</div></div>';
}

function aliasLookup(email) {
  try {
    if (typeof firebase === 'undefined' || !firebase.apps || !firebase.apps.length || !firebase.firestore) return Promise.resolve(email);
    return firebase.firestore().collection('aliases').doc(String(email).trim().toLowerCase()).get().then(function (d) {
      return (d.exists && d.data().authEmail) || email;
    }).catch(function () { return email; });
  } catch (e) { return Promise.resolve(email); }
}
function bindLogin() {
  var form = PC.el('loginForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = PC.el('li-email').value.trim();
    var pass = PC.el('li-pass').value;
    var errBox = PC.el('li-err');
    var btn = PC.el('li-btn');
    errBox.classList.remove('on');
    if (!email || !pass) { errBox.textContent = PC.t('login.needCreds'); errBox.classList.add('on'); return; }
    btn.disabled = true; btn.textContent = PC.t('login.busy');
    errBox.classList.remove('good');
    aliasLookup(email).then(function (loginEmail) { return cur.actions.signIn(loginEmail, pass); }).catch(function (err) {
      errBox.textContent = (err && err.message) ? err.message : PC.t('login.err');
      errBox.classList.add('on');
      btn.disabled = false;
      btn.innerHTML = icon('check') + PC.esc(PC.t('login.submit'));
    });
  });
}

function blockedView(kind) {
  var email = (st().session && st().session.email) || '';
  var title = kind === 'disabled' ? PC.t('disabled.title') : PC.t('noaccess.title');
  var body = kind === 'disabled' ? PC.t('disabled.body') : PC.t('noaccess.body');
  return '<div class="noaccess"><div class="card">' + authCtrls() +
    '<div class="ico">' + icon('user') + '</div>' +
    '<h2>' + PC.esc(title) + '</h2>' +
    '<p>' + PC.esc(body) + (email ? '<br><b class="mono" dir="ltr">' + PC.esc(email) + '</b>' : '') + '</p>' +
    '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">' +
      '<button class="btn btn-ghost" data-act="reload">' + PC.esc(PC.t('common.reload')) + '</button>' +
      '<button class="btn btn-danger" data-act="signout">' + PC.esc(PC.t('common.signout')) + '</button>' +
    '</div></div></div>';
}

/* ======================= app shell ======================= */
(function () {
  var m = {
    'users.edit': ['تعديل الاسم', 'Edit name'],
    'users.edit.title': ['تعديل بيانات المستخدم', 'Edit user'],
    'users.edit.hint': ['الإيميل هو اسم الدخول في Firebase ومش ممكن يتغير من هنا. لو محتاج إيميل تاني: أضف مستخدم جديد بالإيميل الجديد وأوقف القديم.', 'The email is the Firebase login and cannot be changed from here. To use a different email: add a new user with the new email and disable the old one.'],
    'users.edit.note': ['الاسم الجديد يظهر في الطلبات الجديدة. الطلبات القديمة تفضل بالاسم اللي اتسجلت بيه.', 'The new name shows on new requests. Existing requests keep the name they were created with.'],
    'users.edit.saved': ['تم تعديل الاسم', 'Name updated'],
    'users.reset': ['تعيين كلمة مرور جديدة', 'Set new password'],
    'ar.title': ['تعيين كلمة مرور جديدة', 'Set a new password'],
    'ar.for': ['المستخدم', 'User'],
    'ar.pass': ['كلمة المرور الجديدة', 'New password'],
    'ar.hint': ['اكتب الباسورد الجديد وقوله للمستخدم. بعد ما يدخل يقدر يغيره بنفسه من قايمة اسمه. اسم الدخول (الإيميل) بيفضل زي ما هو.', 'Type the new password and tell it to the user. After signing in they can change it themselves from their name menu. The login email stays the same.'],
    'ar.save': ['تعيين كلمة المرور', 'Set password'],
    'ar.busy': ['جاري التعيين…', 'Setting…'],
    'ar.done': ['تم تعيين كلمة المرور الجديدة', 'New password set'],
    'ar.fail': ['تعذر تعيين كلمة المرور. تأكد إن قواعد Firestore اتنشرت وجرّب تاني.', 'Could not set the password. Make sure the Firestore rules were published, then try again.'],
    'login.forgotInfo': ['لو نسيت كلمة المرور كلّم مدير النظام يعيّن لك كلمة جديدة.', 'If you forgot your password, ask the system admin to set a new one for you.'],
    'pw.menu': ['تغيير كلمة المرور', 'Change password'],
    'pw.title': ['تغيير كلمة المرور', 'Change password'],
    'pw.old': ['كلمة المرور الحالية', 'Current password'],
    'pw.new': ['كلمة المرور الجديدة', 'New password'],
    'pw.new2': ['تأكيد كلمة المرور الجديدة', 'Confirm new password'],
    'pw.save': ['حفظ كلمة المرور', 'Save password'],
    'pw.fill': ['اكتب كل الحقول', 'Please fill in all fields'],
    'pw.short': ['كلمة المرور الجديدة 6 أحرف على الأقل', 'New password must be at least 6 characters'],
    'pw.mismatch': ['كلمتا المرور الجديدتان غير متطابقتين', 'The two new passwords do not match'],
    'pw.same': ['الجديدة لازم تختلف عن الحالية', 'The new password must differ from the current one'],
    'pw.wrong': ['كلمة المرور الحالية غير صحيحة', 'Current password is incorrect'],
    'pw.many': ['محاولات كتير، جرّب بعد شوية', 'Too many attempts, try again later'],
    'pw.fail': ['تعذر تغيير كلمة المرور', 'Could not change the password'],
    'pw.done': ['تم تغيير كلمة المرور', 'Password changed'],
    'um.change': ['تغيير الصورة', 'Change photo'],
    'um.remove': ['حذف الصورة', 'Remove photo'],
    'um.saved': ['تم حفظ الصورة', 'Photo saved'],
    'um.err': ['تعذر حفظ الصورة', 'Could not save the photo'],
    'um.badImg': ['اختار ملف صورة', 'Please choose an image file'],
    'gs.ph': ['ابحث في كل النظام: طلب، رقم، حساب، مبلغ، صفحة…', 'Search everything: requests, numbers, accounts, amounts, pages…'],
    'gs.pages': ['الصفحات', 'Pages'],
    'gs.page': ['صفحة', 'Page'],
    'gs.inRequests': ['في الطلبات', 'In requests'],
    'gs.requests': ['الطلبات', 'Requests'],
    'gs.users': ['المستخدمون', 'Users'],
    'gs.none': ['مفيش نتائج', 'No results'],
    'gs.showAll': ['عرض كل النتائج ({n}) في الطلبات', 'Show all {n} results in Requests']
  };
  for (var k in m) { PC.I18N.ar[k] = m[k][0]; PC.I18N.en[k] = m[k][1]; }
})();
/* ======================= global search ======================= */
var gs = { q: '', focus: false, idx: 0, items: [] };
(function () {
  var css = '.gs{position:relative;flex:1 1 240px;max-width:440px;min-width:200px;margin-inline:auto}' +
    '.gs-box{position:relative}.gs-box svg{position:absolute;inset-inline-start:13px;top:50%;transform:translateY(-50%);width:18px;height:18px;color:var(--muted);pointer-events:none}' +
    '.gs-inp{width:100%;height:44px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:14px;padding:0 14px;padding-inline-start:40px;font:inherit;font-size:15px;font-weight:600;outline:none}' +
    '.gs-inp:focus{border-color:var(--brand-2);background:var(--card);box-shadow:0 0 0 3px rgba(27,108,168,.16)}' +
    '.gs-inp::placeholder{color:var(--muted);font-weight:500}' +
    '.gs-res{display:none;position:absolute;top:calc(100% + 8px);inset-inline:0;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);max-height:min(70vh,520px);overflow:auto;z-index:60;padding:6px}' +
    '.gs-res.on{display:block}' +
    '.gs-h{font-size:12px;font-weight:800;color:var(--muted);padding:8px 10px 4px}' +
    '.gs-it{display:flex;align-items:center;gap:10px;width:100%;text-align:start;background:none;border:0;color:var(--ink);font:inherit;font-size:14.5px;font-weight:600;padding:9px 10px;border-radius:10px;cursor:pointer}' +
    '.gs-it:hover,.gs-it.sel{background:var(--brand-soft)}' +
    '.gs-it .gs-t{flex:1;min-width:0}.gs-it .gs-t b{display:block;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.gs-it .gs-t span{display:block;font-size:12.5px;color:var(--muted);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.gs-it .gs-a{font-weight:800;white-space:nowrap}' +
    '.gs-pg{width:30px;height:30px;border-radius:9px;background:var(--brand-soft);color:var(--brand);display:grid;place-items:center;flex:none}.gs-pg svg{width:16px;height:16px}' +
    '.gs-none{padding:16px 12px;color:var(--muted);font-weight:600;text-align:center}' +
    '@media (max-width:640px){.gs{order:5;flex:1 1 100%;max-width:none}}';
  var el = document.createElement('style'); el.textContent = css; document.head.appendChild(el);
})();
function gsNorm(x) {
  return String(x == null ? '' : x).toLowerCase()
    .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x660); })
    .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x6F0); })
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/(\d),(?=\d)/g, '$1');
}
function gsAll(tokens, hay) {
  for (var i = 0; i < tokens.length; i++) if (hay.indexOf(tokens[i]) === -1) return false;
  return true;
}
var GS_ALIAS = {
  home: 'dashboard home main الرئيسية الرئيسيه لوحه المعلومات احصائيات',
  requests: 'requests list queue طلبات الطلبات قائمه',
  new: 'new create add request petty check transfer طلب جديد انشاء اضافه اضافة بيتي كاش شيك تحويل',
  reports: 'reports report statement export print تقارير تقرير كشف طباعه تصدير',
  settings: 'settings setup hotel currency اعدادات الاعدادات اسم الفندق العمله',
  users: 'users accounts permissions roles staff add user مستخدمين المستخدمين حسابات صلاحيات',
  action: 'action actions waiting for your action todo pending my إجراء اجراء إجرائك عمل اعمال مطلوب انتظار',
  all: 'all every كل الكل',
  pending: 'pending waiting review انتظار قيد معلق',
  approved: 'approved ready disburse معتمد معتمده موافق جاهز صرف',
  rejected: 'rejected declined refused مرفوض مرفوضه رفض',
  disbursed: 'disbursed paid done صرف مصروف مصروفه تم',
  cancelled: 'cancelled canceled الغاء ملغي ملغيه',
  returned: 'returned return back مرتجع معاد اعاده تعديل',
  accounts_pending: 'action actions waiting for your action إجراء اجراء إجرائك عمل مطلوب to review accounts review pending حسابات مراجعه',
  finance_pending: 'action actions waiting for your action إجراء اجراء إجرائك عمل مطلوب to approve finance approve pending مالي اعتماد'
};
function gsPages(s, role) {
  var out = [];
  tabList(s, role).forEach(function (x) {
    out.push({ kind: 'page', label: x.label, sub: PC.t('gs.page'), page: x.p, kw: GS_ALIAS[x.p] || '', ic: x.p === 'users' ? 'users' : (x.p === 'new' ? 'plus' : (x.p === 'reports' ? 'doc' : 'search')) });
  });
  if (role !== 'admin' || true) {
    var all = s.requests || [];
    chipsFor(role, all).forEach(function (c) {
      out.push({ kind: 'page', label: c.label, sub: PC.t('gs.inRequests') + (c.n ? ' (' + c.n + ')' : ''), page: 'requests', filter: c.f, kw: (GS_ALIAS[c.f] || '') + ' ' + (GS_ALIAS.requests), ic: 'search' });
    });
  }
  return out;
}
function gsReqHay(r) {
  var parts = [];
  Object.keys(r).forEach(function (k) {
    if (k === 'history' || k === 'id' || k === 'createdByUid' || k === 'uid') return;
    var v = r[k];
    if (v == null || typeof v === 'object') return;
    parts.push(v);
  });
  parts.push(PC.typeLabel(r.type), PC.statusLabel(r.status), PC.money(r.amount), PC.num(r.amount), PC.fmtDate(r.createdAt));
  (r.history || []).forEach(function (h) { parts.push(h.note || '', h.byName || h.by || '', h.name || ''); });
  return gsNorm(parts.join(' | '));
}
function gsCompute(s) {
  var role = roleOf(s);
  var tokens = gsNorm(gs.q).split(/\s+/).filter(Boolean);
  if (!tokens.length) return null;
  var pages = gsPages(s, role).filter(function (p) { return gsAll(tokens, gsNorm(p.label + ' ' + p.kw)); });
  var reqs = (s.requests || []).slice().sort(byNewest).filter(function (r) { return gsAll(tokens, gsReqHay(r)); });
  var users = [];
  if (role === 'admin' && s.users) {
    users = s.users.filter(function (u) { return gsAll(tokens, gsNorm([u.name, u.email, PC.roleLabel(u.role)].join(' '))); });
  }
  return { pages: pages, reqs: reqs, users: users };
}
function gsHTML(s) {
  var r = gsCompute(s);
  gs.items = [];
  if (!r) return '';
  var h = '';
  function add(it) { it.i = gs.items.length; gs.items.push(it); return it.i; }
  if (r.pages.length) {
    h += '<div class="gs-h">' + PC.esc(PC.t('gs.pages')) + '</div>';
    r.pages.slice(0, 6).forEach(function (p) {
      var i = add(p);
      h += '<button type="button" class="gs-it" data-gs="' + i + '"><span class="gs-pg">' + icon(p.ic) + '</span><span class="gs-t"><b>' + PC.esc(p.label) + '</b><span>' + PC.esc(p.sub) + '</span></span></button>';
    });
  }
  if (r.reqs.length) {
    h += '<div class="gs-h">' + PC.esc(PC.t('gs.requests')) + ' (' + r.reqs.length + ')</div>';
    r.reqs.slice(0, 6).forEach(function (q) {
      var i = add({ kind: 'req', id: q.id });
      var stt = PC.STATUS[q.status] || PC.STATUS.pending_accounts;
      h += '<button type="button" class="gs-it" data-gs="' + i + '"><span class="gs-t"><b>' + PC.esc(q.number) + ' · ' + PC.esc(q.customerName) + '</b><span>' +
        PC.esc(PC.typeLabel(q.type) + ' · ' + PC.statusLabel(q.status) + ' · ' + PC.fmtDate(q.createdAt)) + '</span></span><span class="gs-a num">' + PC.money(q.amount) + '</span></button>';
    });
    if (r.reqs.length > 6) {
      var j = add({ kind: 'all' });
      h += '<button type="button" class="gs-it" data-gs="' + j + '"><span class="gs-pg">' + icon('search') + '</span><span class="gs-t"><b>' + PC.esc(PC.t('gs.showAll', { n: r.reqs.length })) + '</b></span></button>';
    }
  }
  if (r.users.length) {
    h += '<div class="gs-h">' + PC.esc(PC.t('gs.users')) + '</div>';
    r.users.slice(0, 5).forEach(function (u) {
      var i = add({ kind: 'page', page: 'users' });
      h += '<button type="button" class="gs-it" data-gs="' + i + '"><span class="gs-pg">' + icon('users') + '</span><span class="gs-t"><b>' + PC.esc(u.name) + '</b><span>' + PC.esc(u.email + ' · ' + PC.roleLabel(u.role)) + '</span></span></button>';
    });
  }
  if (!gs.items.length) h = '<div class="gs-none">' + PC.esc(PC.t('gs.none')) + '</div>';
  return h;
}
function gsRefresh() {
  var box = PC.el('gsRes'), s = cur.state;
  if (!box || !s) return;
  var h = gs.focus ? gsHTML(s) : '';
  box.innerHTML = h;
  box.classList.toggle('on', !!h);
  gs.idx = 0;
  gsMark();
}
function gsMark() {
  var nodes = document.querySelectorAll('#gsRes .gs-it');
  for (var i = 0; i < nodes.length; i++) nodes[i].classList.toggle('sel', i === gs.idx);
  if (nodes[gs.idx] && nodes[gs.idx].scrollIntoView) nodes[gs.idx].scrollIntoView({ block: 'nearest' });
}
function gsClose(clear) {
  gs.focus = false;
  if (clear) { gs.q = ''; var i = PC.el('gsInp'); if (i) i.value = ''; }
  gsRefresh();
}
function gsGo(idx) {
  var it = gs.items[idx], s = cur.state, a = cur.actions;
  if (!it) return;
  gsClose(true);
  var inp = PC.el('gsInp'); if (inp) inp.blur();
  if (it.kind === 'req') { openDetail(s, it.id); return; }
  if (it.kind === 'all') { s.ui.page = 'requests'; s.ui.filter = 'all'; s.ui.q = gs.lastQ || ''; }
  else {
    s.ui.page = it.page; s.ui.editId = null;
    if (it.filter) s.ui.filter = it.filter;
    if (it.page === 'requests') s.ui.q = '';
  }
  PC.render(s, a);
  if (s.ui.page === 'users') a.loadUsers();
  window.scrollTo(0, 0);
}
function gsBox(s) {
  return '<div class="gs"><div class="gs-box">' + icon('search') +
    '<input class="gs-inp" id="gsInp" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + PC.esc(PC.t('gs.ph')) + '" value="' + PC.esc(gs.q) + '">' +
    '</div><div class="gs-res" id="gsRes"></div></div>';
}
function gsAfterRender(s) {
  var inp = PC.el('gsInp');
  if (!inp) return;
  if (gs.focus) { inp.focus(); try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} gsRefresh(); }
}
document.addEventListener('input', function (e) {
  if (e.target && e.target.id === 'gsInp') { gs.q = e.target.value; gs.lastQ = e.target.value.trim(); gs.focus = true; gsRefresh(); }
});
document.addEventListener('focusin', function (e) {
  if (e.target && e.target.id === 'gsInp') { gs.focus = true; gsRefresh(); }
});
document.addEventListener('mousedown', function (e) {
  var it = e.target.closest ? e.target.closest('[data-gs]') : null;
  if (it) { e.preventDefault(); gsGo(parseInt(it.getAttribute('data-gs'), 10)); return; }
  if (gs.focus && !(e.target.closest && e.target.closest('.gs'))) gsClose(false);
});
document.addEventListener('keydown', function (e) {
  if (!e.target || e.target.id !== 'gsInp') return;
  var n = gs.items.length;
  if (e.key === 'ArrowDown') { e.preventDefault(); if (n) { gs.idx = (gs.idx + 1) % n; gsMark(); } }
  else if (e.key === 'ArrowUp') { e.preventDefault(); if (n) { gs.idx = (gs.idx - 1 + n) % n; gsMark(); } }
  else if (e.key === 'Enter') { e.preventDefault(); if (n) gsGo(gs.idx); }
  else if (e.key === 'Escape') { gsClose(true); e.target.blur(); }
});


/* ======================= user badge + profile photo ======================= */
var um = { open: false, photos: {}, asked: {} };
(function () {
  var css = '.um{position:relative}' +
    '.um-pill{display:flex;align-items:center;gap:10px;padding:5px 14px 5px 5px;border:1.5px solid var(--line);border-radius:999px;background:var(--card);cursor:pointer;font:inherit;color:var(--ink)}' +
    '.um-pill:hover{border-color:var(--brand-2)}' +
    '.um-av{width:46px;height:46px;border-radius:50%;box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--brand-2);position:relative;flex:none;background:var(--brand);color:#fff;display:grid;place-items:center;font-size:19px;font-weight:800}' +
    '.um-av img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}' +
    '.um-av:after{content:"";position:absolute;bottom:0;inset-inline-end:0;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2px solid var(--card)}' +
    '.um-t{text-align:start;line-height:1.25}.um-nm{font-weight:800;font-size:15px;display:block}.um-rl{font-size:12.5px;color:var(--muted);font-weight:600;display:block}' +
    '.um-ar{color:var(--muted);font-size:12px;margin-inline-start:2px}' +
    '.um-menu{display:none;position:absolute;top:calc(100% + 8px);inset-inline-end:0;min-width:220px;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:6px;z-index:80}' +
    '.um-menu.on{display:block}' +
    '.um-it{display:flex;align-items:center;gap:10px;width:100%;padding:10px;border-radius:10px;border:0;background:none;font:inherit;font-weight:700;font-size:14px;color:var(--ink);cursor:pointer;text-align:start}' +
    '.um-it:hover{background:var(--brand-soft)}.um-it.red{color:var(--danger)}.um-it svg{width:18px;height:18px}' +
    '@media (max-width:640px){.um-pill{padding-inline-end:10px}.um-nm{font-size:14px}}';
  var el = document.createElement('style'); el.textContent = css; document.head.appendChild(el);
})();
var UM_ICON = {
  cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/></svg>'
};
function umKey(uid) { return 'pc_photo_' + uid; }
function umPhoto(s) {
  var uid = (s.session && s.session.uid) || '';
  if (!uid) return '';
  if (um.photos[uid] !== undefined) return um.photos[uid];
  var v = '';
  try { v = localStorage.getItem(umKey(uid)) || ''; } catch (e) {}
  um.photos[uid] = v;
  if (s.mode !== 'demo' && !um.asked[uid] && window.firebase && firebase.firestore) {
    um.asked[uid] = true;
    firebase.firestore().collection('users').doc(uid).get().then(function (d) {
      var ph = (d.exists && d.data().photo) || '';
      if (ph !== um.photos[uid]) {
        um.photos[uid] = ph;
        try { if (ph) localStorage.setItem(umKey(uid), ph); else localStorage.removeItem(umKey(uid)); } catch (e) {}
        if (cur.state) PC.render(cur.state, cur.actions);
      }
    }).catch(function () {});
  }
  return v;
}
function userBadge(s, role) {
  var name = (s.session && s.session.name) || '';
  var photo = umPhoto(s);
  var av = '<span class="um-av">' + (photo ? '<img src="' + PC.esc(photo) + '" alt="">' : PC.esc(name.trim().charAt(0) || '?')) + '</span>';
  var items = '<button type="button" class="um-it" data-act="um-pick">' + UM_ICON.cam + PC.esc(PC.t('um.change')) + '</button>' +
    (photo ? '<button type="button" class="um-it" data-act="um-remove">' + UM_ICON.trash + PC.esc(PC.t('um.remove')) + '</button>' : '') +
    (s.mode === 'demo' ? '' : '<button type="button" class="um-it" data-act="pw-open">' + icon('lock') + PC.esc(PC.t('pw.menu')) + '</button>') +
    (s.mode === 'demo' ? '' : '<button type="button" class="um-it red" data-act="signout">' + UM_ICON.out + PC.esc(PC.t('common.signout')) + '</button>');
  return '<div class="um"><button type="button" class="um-pill" data-act="um-toggle">' + av +
    '<span class="um-t"><span class="um-nm">' + PC.esc(name) + '</span><span class="um-rl">' + PC.esc(PC.roleLabel(role)) + '</span></span><span class="um-ar">&#9662;</span></button>' +
    '<div class="um-menu' + (um.open ? ' on' : '') + '">' + items + '</div>' +
    '<input type="file" id="umFile" accept="image/*" style="display:none"></div>';
}
function umSave(s, uid, data) {
  var done = function () {
    um.photos[uid] = data;
    try { if (data) localStorage.setItem(umKey(uid), data); else localStorage.removeItem(umKey(uid)); } catch (e) {}
    um.open = false; PC.render(s, cur.actions); toast(PC.t('um.saved'), 'ok');
  };
  if (s.mode === 'demo') { done(); return; }
  firebase.firestore().collection('users').doc(uid).update({ photo: data }).then(done).catch(function (err) {
    toast((err && err.message) ? err.message : PC.t('um.err'), 'err');
  });
}
function umProcess(file) {
  var s = cur.state, uid = s.session && s.session.uid;
  if (!file || !uid) return;
  if (!/^image\//.test(file.type)) { toast(PC.t('um.badImg'), 'err'); return; }
  var rd = new FileReader();
  rd.onload = function () {
    var img = new Image();
    img.onload = function () {
      var n = 160, c = document.createElement('canvas'); c.width = n; c.height = n;
      var side = Math.min(img.width, img.height), sx = (img.width - side) / 2, sy = (img.height - side) / 2;
      var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, n, n);
      g.drawImage(img, sx, sy, side, side, 0, 0, n, n);
      umSave(s, uid, c.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = function () { toast(PC.t('um.badImg'), 'err'); };
    img.src = rd.result;
  };
  rd.readAsDataURL(file);
}
document.addEventListener('click', function (e) {
  var t = e.target.closest ? e.target.closest('[data-act]') : null;
  var act = t && t.getAttribute('data-act');
  var s = cur.state;
  if (act === 'um-toggle') { um.open = !um.open; var m = document.querySelector('.um-menu'); if (m) m.classList.toggle('on', um.open); return; }
  if (act === 'um-pick') { var f = PC.el('umFile'); if (f) f.click(); return; }
  if (act === 'um-remove') { if (s && s.session) umSave(s, s.session.uid, ''); return; }
  if (um.open && !(e.target.closest && e.target.closest('.um'))) {
    um.open = false; var m2 = document.querySelector('.um-menu'); if (m2) m2.classList.remove('on');
  }
});
document.addEventListener('change', function (e) {
  if (e.target && e.target.id === 'umFile' && e.target.files && e.target.files[0]) umProcess(e.target.files[0]);
});

/* ======================= date picker (Latin digits, follows app language) ======================= */
var dpS = { open: null, y: 0, m: 0 };
(function () {
  var css = '.dp{position:relative;display:flex;align-items:center}' +
    '.dp .inp{width:100%;padding-left:12px;padding-right:42px;text-align:left}' +
    '.dp-btn{position:absolute;right:6px;left:auto;top:50%;transform:translateY(-50%);width:32px;height:32px;border:0;background:none;color:var(--muted);cursor:pointer;display:grid;place-items:center;border-radius:8px}' +
    '.dp-btn:hover{background:var(--brand-soft);color:var(--brand)}.dp-btn svg{width:18px;height:18px}' +
    '.dp-pop{position:absolute;top:calc(100% + 6px);right:0;z-index:90;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:10px;width:280px}' +
    '.dp-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-weight:800;font-size:14.5px}' +
    '.dp-nv{width:32px;height:32px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:9px;cursor:pointer;font:inherit;font-weight:800}' +
    '.dp-nv:hover{background:var(--brand-soft)}' +
    '.dp-g{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}' +
    '.dp-w{font-size:11.5px;color:var(--muted);font-weight:700;padding:4px 0}' +
    '.dp-d{border:0;background:none;color:var(--ink);font:inherit;font-size:13.5px;font-weight:600;padding:7px 0;border-radius:8px;cursor:pointer}' +
    '.dp-d:hover{background:var(--brand-soft)}.dp-d.today{box-shadow:inset 0 0 0 1.5px var(--brand-2)}.dp-d.sel{background:var(--brand);color:#fff}' +
    '.dp-ft{display:flex;justify-content:center;margin-top:6px}.dp-ft button{border:0;background:none;color:var(--brand);font:inherit;font-weight:800;font-size:13px;cursor:pointer;padding:4px 10px}';
  var el = document.createElement('style'); el.textContent = css; document.head.appendChild(el);
})();
var DP_MON = {
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
var DP_WK = {
  ar: ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'],   /* Saturday first */
  en: ['Sa', 'Su', 'Mo', 'Tu', 'We', 'Th', 'Fr']
};
function dpFmt(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; }
function dpParse(txt) {
  var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(txt || ''); if (!m) return '';
  var d = +m[1], mo = +m[2], y = +m[3], dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return '';
  return m[3] + '-' + m[2] + '-' + m[1];
}
function dpCommit(hid, iso) {
  if (!iso || hid.value === iso) return;
  hid.value = iso;
  hid.dispatchEvent(new Event('change', { bubbles: true }));
}
function dpEnhance() {
  var list = document.querySelectorAll('input[type="date"]');
  for (var i = 0; i < list.length; i++) {
    (function (hid) {
      var id = hid.id, cls = hid.className;
      hid.type = 'hidden';
      var wrap = document.createElement('div'); wrap.className = 'dp'; wrap.setAttribute('data-dp', id);
      wrap.innerHTML = '<input class="' + PC.esc(cls) + ' num" type="text" inputmode="numeric" dir="ltr" maxlength="10" autocomplete="off" placeholder="DD/MM/YYYY" id="' + PC.esc(id) + '-v" value="' + PC.esc(dpFmt(hid.value)) + '">' +
        '<button type="button" class="dp-btn" data-act="dp-open" data-dp="' + PC.esc(id) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></button>';
      hid.parentNode.insertBefore(wrap, hid);
      var lab = hid.parentNode.querySelector('label[for="' + id + '"]'); if (lab) lab.setAttribute('for', id + '-v');
      var vis = wrap.querySelector('input');
      vis.addEventListener('input', function () {
        var d = vis.value.replace(/\D/g, '').slice(0, 8), o = d;
        if (d.length > 4) o = d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4);
        else if (d.length > 2) o = d.slice(0, 2) + '/' + d.slice(2);
        vis.value = o;
        var iso = dpParse(o); if (iso) dpCommit(hid, iso);
      });
      vis.addEventListener('blur', function () { var iso = dpParse(vis.value); if (!iso) vis.value = dpFmt(hid.value); });
    })(list[i]);
  }
}
function dpPopHTML(hid) {
  var L = PC.lang === 'ar' ? 'ar' : 'en';
  var y = dpS.y, m = dpS.m, first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
  var off = (first.getDay() + 1) % 7; /* Saturday-first */
  var sel = hid.value, today = PC.todayISO();
  var h = '<div class="dp-hd"><button type="button" class="dp-nv" data-act="dp-prev">' + (PC.lang === 'ar' ? '&rsaquo;' : '&lsaquo;') + '</button><span>' + DP_MON[L][m] + ' ' + y + '</span><button type="button" class="dp-nv" data-act="dp-next">' + (PC.lang === 'ar' ? '&lsaquo;' : '&rsaquo;') + '</button></div><div class="dp-g">';
  DP_WK[L].forEach(function (w) { h += '<span class="dp-w">' + w + '</span>'; });
  for (var i = 0; i < off; i++) h += '<span></span>';
  for (var d = 1; d <= days; d++) {
    var iso = y + '-' + PC.p2(m + 1) + '-' + PC.p2(d);
    h += '<button type="button" class="dp-d' + (iso === today ? ' today' : '') + (iso === sel ? ' sel' : '') + '" data-act="dp-pick" data-iso="' + iso + '">' + d + '</button>';
  }
  return h + '</div><div class="dp-ft"><button type="button" data-act="dp-today">' + (L === 'ar' ? 'اليوم' : 'Today') + '</button></div>';
}
function dpRender() {
  var old = document.querySelector('.dp-pop'); if (old) old.remove();
  if (!dpS.open) return;
  var wrap = document.querySelector('.dp[data-dp="' + dpS.open + '"]'), hid = PC.el(dpS.open);
  if (!wrap || !hid) { dpS.open = null; return; }
  var pop = document.createElement('div'); pop.className = 'dp-pop'; pop.setAttribute('dir', PC.dir());
  pop.innerHTML = dpPopHTML(hid); wrap.appendChild(pop);
}
document.addEventListener('click', function (e) {
  var t = e.target.closest ? e.target.closest('[data-act]') : null;
  var act = t && t.getAttribute('data-act');
  if (act === 'dp-open') {
    var id = t.getAttribute('data-dp');
    if (dpS.open === id) { dpS.open = null; dpRender(); return; }
    var hid = PC.el(id), m = /^(\d{4})-(\d{2})/.exec(hid.value || PC.todayISO());
    dpS.open = id; dpS.y = +m[1]; dpS.m = +m[2] - 1; dpRender(); return;
  }
  if (act === 'dp-prev' || act === 'dp-next') {
    dpS.m += act === 'dp-next' ? 1 : -1;
    if (dpS.m < 0) { dpS.m = 11; dpS.y--; } else if (dpS.m > 11) { dpS.m = 0; dpS.y++; }
    dpRender(); return;
  }
  if (act === 'dp-pick' || act === 'dp-today') {
    var iso = act === 'dp-today' ? PC.todayISO() : t.getAttribute('data-iso'), hid2 = PC.el(dpS.open);
    var v = PC.el(dpS.open + '-v'); if (v) v.value = dpFmt(iso);
    dpS.open = null;
    if (hid2) dpCommit(hid2, iso);
    dpRender(); return;
  }
  if (dpS.open && !(e.target.closest && e.target.closest('.dp'))) { dpS.open = null; dpRender(); }
});

/* ======================= header clock ======================= */
(function () {
  var css = '.hclock{display:flex;align-items:center;padding:4px 10px;border:1.5px solid var(--line);border-radius:999px;background:var(--card)}' +
    '.hclock b{font-size:13px;font-weight:800;letter-spacing:.4px;font-variant-numeric:tabular-nums}';
  var el = document.createElement('style'); el.textContent = css; document.head.appendChild(el);
})();
function clockParts() {
  var d = new Date(), loc = PC.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
  return {
    t: d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).replace(/[\u200e\u200f]/g, ''),
    d: d.toLocaleDateString(loc, { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).replace(/[\u200e\u200f]/g, '')
  };
}
function clockHTML() {
  var c = clockParts();
  return '<div class="hclock" id="hClock" dir="ltr"><b id="hClockT">' + PC.esc(c.t) + '</b></div>';
}
setInterval(function () {
  var t = PC.el('hClockT'); if (!t) return;
  var c = clockParts(); t.textContent = c.t;
}, 1000);

function demoBar() {
  return '<div class="demo-bar">' + PC.esc(PC.t('demo.bar')) + '</div>';
}
function topbar(s, role) {
  var langLabel = PC.t('header.lang');
  var themeLabel = PC.t(PC.theme === 'dark' ? 'header.theme.toLight' : 'header.theme.toDark');
  var ctrls = '<div class="hctrl">' +
    '<button type="button" class="icon-btn" data-act="lang" title="' + PC.esc(langLabel) + '">' + icon('globe') + '<span>' + PC.esc(langLabel) + '</span></button>' +
    '<button type="button" class="icon-btn" data-act="theme" title="' + PC.esc(themeLabel) + '">' + (PC.theme === 'dark' ? icon('sun') : icon('moon')) + '</button>' +
  '</div>';
  var who;
  if (s.mode === 'demo') {
    who = '<div class="roles"><span class="roles-label">' + PC.esc(PC.t('header.viewAs')) + '</span><div class="seg">' +
      ['employee', 'accounts', 'finance', 'admin'].map(function (r) {
        return '<button type="button" data-act="role" data-role="' + r + '" class="' + (role === r ? 'on' : '') + '">' + PC.esc(PC.roleLabel(r)) + '</button>';
      }).join('') + '</div></div>' + userBadge(s, role);
  } else {
    who = '<div class="roles">' + userBadge(s, role) + '</div>';
  }
  return '<header class="topbar"><div class="topbar-in">' +
    '<div class="brand">' + logoHTML() + '<div>' +
      '<h1>' + PC.esc(hotelName(s)) + '</h1><p>' + PC.esc(PC.t('app.subtitle')) + '</p></div></div>' +
    gsBox(s) +
    '<div class="head-right">' + clockHTML() + ctrls + who + '</div></div></header>';
}
function pendingCount(s, role) {
  if (role === 'accounts') return s.requests.filter(function (r) { return r.status === 'pending_accounts'; }).length;
  if (role === 'finance') return s.requests.filter(function (r) { return r.status === 'pending_finance'; }).length;
  if (role === 'admin') return 0;
  return s.requests.filter(function (r) { return r.status === 'returned' || r.status === 'approved'; }).length;
}
function tabList(s, role) {
  var t;
  if (role === 'employee') {
    t = [
      { p: 'home', label: PC.t('tab.home') },
      { p: 'requests', label: PC.t('tab.myRequests'), cnt: pendingCount(s, 'employee') },
      { p: 'new', label: PC.t('tab.newRequest') },
      { p: 'reports', label: PC.t('tab.reports') },
      { p: 'settings', label: PC.t('tab.settings') }
    ];
  } else if (role === 'accounts') {
    t = [
      { p: 'home', label: PC.t('tab.home') },
      { p: 'requests', label: PC.t('tab.toReview'), cnt: pendingCount(s, 'accounts') },
      { p: 'reports', label: PC.t('tab.reports') },
      { p: 'settings', label: PC.t('tab.settings') }
    ];
  } else if (role === 'finance') {
    t = [
      { p: 'home', label: PC.t('tab.home') },
      { p: 'requests', label: PC.t('tab.toApprove'), cnt: pendingCount(s, 'finance') },
      { p: 'reports', label: PC.t('tab.reports') },
      { p: 'settings', label: PC.t('tab.settings') }
    ];
  } else {
    t = [
      { p: 'home', label: PC.t('tab.home') },
      { p: 'requests', label: PC.t('tab.allRequests') },
      { p: 'new', label: PC.t('tab.newRequest') },
      { p: 'users', label: PC.t('tab.users') },
      { p: 'reports', label: PC.t('tab.reports') },
      { p: 'settings', label: PC.t('tab.settings') }
    ];
  }
  if (role !== 'admin') t = t.filter(function (x) { return x.p !== 'settings'; });
  return t;
}
function tabs(s, role) {
  var t = tabList(s, role);
  return '<nav class="tabs"><div class="tabs-in">' + t.map(function (x) {
    var cnt = (x.cnt == null) ? '' : '<span class="cnt ' + (x.cnt ? '' : 'zero') + '">' + x.cnt + '</span>';
    return '<button type="button" class="tab ' + (s.ui.page === x.p ? 'on' : '') + '" data-act="page" data-page="' + x.p + '">' + PC.esc(x.label) + cnt + '</button>';
  }).join('') + '</div></nav>';
}
function shell(s) {
  var role = roleOf(s);
  return (s.mode === 'demo' ? demoBar() : '') +
    '<div class="app">' + topbar(s, role) + tabs(s, role) +
    (s.error ? errBar(s.error) : '') +
    '<main>' + pageHTML(s, role) + '</main>' +
    '</div>';
}
function errBar(msg) {
  return '<div class="errbar">' + icon('x') +
    '<div><b>' + PC.esc(msg) + '</b><span>' + PC.esc(PC.t('err.loadHint')) + '</span></div></div>';
}
function pageHTML(s, role) {
  var allowed = role === 'employee'
    ? ['home', 'requests', 'new', 'reports']
    : (role === 'admin' ? ['home', 'requests', 'new', 'users', 'reports', 'settings'] : ['home', 'requests', 'reports']);
  if (allowed.indexOf(s.ui.page) === -1) s.ui.page = 'home';
  if (s.ui.page === 'home') return pageHome(s, role);
  if (s.ui.page === 'new') return pageNew(s);
  if (s.ui.page === 'reports') return pageReports(s);
  if (s.ui.page === 'settings') return pageSettings(s);
  if (s.ui.page === 'users') return pageUsers(s);
  return pageRequests(s, role);
}

/* ======================= page: requests ======================= */
function matchesQuery(r, q) {
  if (!q) return true;
  return [r.number, r.customerName, r.customerAccount, r.reason, PC.typeLabel(r.type), PC.statusLabel(r.status)]
    .join(' ').toLowerCase().indexOf(q) !== -1;
}
function matchFilter(r, f) {
  if (f === 'all') return true;
  if (f === 'pending') return r.status === 'pending_accounts' || r.status === 'pending_finance';
  if (f === 'action') return r.status === 'returned' || r.status === 'approved';
  if (f === 'approved') return r.status === 'approved';
  if (f === 'rejected') return r.status === 'rejected_accounts' || r.status === 'rejected_finance';
  if (f === 'disbursed') return r.status === 'disbursed';
  if (f === 'cancelled') return r.status === 'cancelled';
  if (f === 'returned') return r.status === 'returned';
  if (f === 'accounts_pending') return r.status === 'pending_accounts';
  if (f === 'finance_pending') return r.status === 'pending_finance';
  return true;
}
function chipsFor(role, list) {
  function c(f, label) { return { f: f, label: label, n: list.filter(function (r) { return matchFilter(r, f); }).length }; }
  if (role === 'employee') {
    return [c('all', PC.t('chip.all')), c('action', PC.t('chip.action')), c('pending', PC.t('chip.pending')),
      c('approved', PC.t('chip.approved')), c('rejected', PC.t('chip.rejected')), c('disbursed', PC.t('chip.disbursed')), c('cancelled', PC.t('chip.cancelled'))];
  }
  if (role === 'accounts') {
    return [c('accounts_pending', PC.t('chip.accounts')), c('all', PC.t('chip.all')), c('returned', PC.t('chip.returned')),
      c('approved', PC.t('chip.approved')), c('rejected', PC.t('chip.rejected')), c('disbursed', PC.t('chip.disbursed')), c('cancelled', PC.t('chip.cancelled'))];
  }
  if (role === 'finance') {
    return [c('finance_pending', PC.t('chip.finance')), c('all', PC.t('chip.all')), c('approved', PC.t('chip.approved')), c('rejected', PC.t('chip.rejected')), c('disbursed', PC.t('chip.disbursed')), c('cancelled', PC.t('chip.cancelled'))];
  }
  return [c('all', PC.t('chip.all')), c('pending', PC.t('chip.pending')), c('approved', PC.t('chip.approved')),
    c('rejected', PC.t('chip.rejected')), c('disbursed', PC.t('chip.disbursed')), c('cancelled', PC.t('chip.cancelled'))];
}
function lastNote(r) {
  var h = r.history || [];
  for (var i = h.length - 1; i >= 0; i--) if (h[i].note) return h[i];
  return null;
}
function reqActions(r, role) {
  var acts = '';
  if (role === 'employee') {
    if (r.status === 'returned') acts += '<button type="button" class="btn btn-sm btn-warn" data-act="edit" data-id="' + r.id + '">' + icon('undo') + PC.esc(PC.t('req.edit')) + '</button>';
    if (r.status === 'pending_accounts' || r.status === 'returned') acts += '<button type="button" class="btn btn-sm btn-danger" data-act="cancel-req" data-id="' + r.id + '">' + icon('x') + PC.esc(PC.t('req.cancel')) + '</button>';
    if (r.status === 'approved') acts += '<button type="button" class="btn btn-sm btn-ok" data-act="disburse" data-id="' + r.id + '">' + icon('check') + PC.esc(PC.t('req.confirmPay')) + '</button>';
  } else if (role === 'accounts' && r.status === 'pending_accounts') {
    acts += '<button type="button" class="btn btn-sm btn-ok" data-act="decide" data-id="' + r.id + '" data-do="approve">' + icon('check') + PC.esc(PC.t('action.approve')) + '</button>';
    acts += '<button type="button" class="btn btn-sm btn-warn" data-act="decide" data-id="' + r.id + '" data-do="return">' + icon('undo') + PC.esc(PC.t('action.return')) + '</button>';
    acts += '<button type="button" class="btn btn-sm btn-danger" data-act="decide" data-id="' + r.id + '" data-do="reject">' + icon('x') + PC.esc(PC.t('action.reject')) + '</button>';
  } else if (role === 'finance' && r.status === 'pending_finance') {
    acts += '<button type="button" class="btn btn-sm btn-ok" data-act="decide" data-id="' + r.id + '" data-do="approve">' + icon('check') + PC.esc(PC.t('action.approve')) + '</button>';
    acts += '<button type="button" class="btn btn-sm btn-danger" data-act="decide" data-id="' + r.id + '" data-do="reject">' + icon('x') + PC.esc(PC.t('action.reject')) + '</button>';
  }
  return acts;
}
function reqCard(r, s, role) {
  var stt = PC.STATUS[r.status] || PC.STATUS.pending_accounts;
  var t = PC.TYPE[r.type] || PC.TYPE.petty;
  var acts = reqActions(r, role);
  var note = lastNote(r);
  var noteHTML = (note && (r.status === 'returned' || r.status.indexOf('rejected') === 0))
    ? '<div class="note-line">' + icon('doc') + '<div><b>' + PC.esc(note.action === 'return' ? PC.t('req.returnReason') : PC.t('req.rejectReason')) + '</b>' + PC.esc(note.note) + '</div></div>'
    : '';
  return '<article class="req ' + stt.acc + '" data-act="open" data-id="' + r.id + '">' +
    '<div class="req-top">' +
      '<div class="req-id"><span class="badge ' + t.cls + '">' + PC.esc(PC.typeLabel(r.type)) + '</span><span class="num">' + PC.esc(r.number) + '</span></div>' +
      '<span class="badge ' + stt.cls + '"><span class="dot"></span>' + PC.esc(PC.statusLabel(r.status)) + '</span>' +
    '</div>' +
    '<div class="req-body">' +
      '<div class="req-amt num">' + PC.money(r.amount) + ' <small>' + PC.esc(PC.currency(s.settings)) + '</small></div>' +
      '<div class="req-who">' + PC.esc(r.customerName) + ' <span>· ' + (r.type === 'transfer' || !PC.TYPE[r.type] ? '' : PC.esc(PC.accLabel(r.type)) + ' ') + PC.esc(r.customerAccount) + '</span></div>' +
    '</div>' +
    '<div class="req-why">' + PC.esc(r.reason) + '</div>' + noteHTML +
    '<div class="req-foot"><span class="req-meta">' + icon('clock') + PC.fmtDateTime(r.createdAt) + '</span>' +
      (acts ? '<div class="req-acts">' + acts + '</div>' : '') + '</div>' +
  '</article>';
}
function pageRequests(s, role) {
  var q = (s.ui.q || '').trim().toLowerCase();
  var all = s.requests.slice().sort(function (a, b) { return PC.time(b.createdAt) - PC.time(a.createdAt); });
  var list = all.filter(function (r) { return matchFilter(r, s.ui.filter) && matchesQuery(r, q); });
  var total = list.reduce(function (x, r) { return x + PC.num(r.amount); }, 0);
  var titles = {
    employee: { h: PC.t('req.title.employee'), p: PC.t('req.sub.employee') },
    accounts: { h: PC.t('req.title.accounts'), p: PC.t('req.sub.accounts') },
    finance: { h: PC.t('req.title.finance'), p: PC.t('req.sub.finance') },
    admin: { h: PC.t('req.title.admin'), p: PC.t('req.sub.admin') }
  }[role];
  var chips = chipsFor(role, all).map(function (c) {
    return '<button type="button" class="chip ' + (s.ui.filter === c.f ? 'on' : '') + '" data-act="filter" data-filter="' + c.f + '">' + PC.esc(c.label) +
      (c.n ? ' <span class="num">(' + c.n + ')</span>' : '') + '</button>';
  }).join('');
  var empty;
  if (!all.length) {
    if (role === 'employee') {
      empty = '<div class="empty"><div class="ico">' + icon('inbox') + '</div><h3>' + PC.esc(PC.t('req.empty.employee.title')) + '</h3><p>' + PC.esc(PC.t('req.empty.employee.body')) + '</p>' +
        '<button class="btn btn-primary" data-act="page" data-page="new">' + icon('plus') + PC.esc(PC.t('req.new')) + '</button></div>';
    } else {
      empty = '<div class="empty"><div class="ico">' + icon('check') + '</div><h3>' + PC.esc(PC.t('req.empty.manager.title')) + '</h3><p>' + PC.esc(PC.t('req.empty.manager.body')) + '</p></div>';
    }
  } else {
    empty = '<div class="empty"><div class="ico">' + icon('search') + '</div><h3>' + PC.esc(PC.t('req.empty.none.title')) + '</h3><p>' + PC.esc(PC.t('req.empty.none.body')) + '</p>' +
      '<button class="btn btn-ghost" data-act="filter" data-filter="all">' + PC.esc(PC.t('req.showAll')) + '</button></div>';
  }
  var newBtn = (role === 'employee' || role === 'admin') ? '<button class="btn btn-primary" data-act="page" data-page="new">' + icon('plus') + PC.esc(PC.t('req.new')) + '</button>' : '';
  var countTxt = PC.countLabel(list.length);
  return '<div class="page-head"><div><h2>' + PC.esc(titles.h) + '</h2><p>' + PC.esc(titles.p) + '</p></div><div class="spacer"></div>' + newBtn + '</div>' +
    (role === 'admin' ? '<div class="ro-note">' + icon('shield') + PC.esc(PC.t('req.admin.readonly')) + '</div>' : '') +
    '<div class="rep-tools" style="margin-bottom:14px">' +
      '<div class="field" style="flex:1;min-width:220px;max-width:340px"><input class="inp" id="searchBox" placeholder="' + PC.esc(PC.t('req.search')) + '" value="' + PC.esc(s.ui.q) + '"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' + chips + '</div>' +
    '</div>' +
    (all.length ? '<div class="list-meta"><span>' + PC.esc(countTxt) + '</span><span>' + PC.esc(PC.t('req.total')) + ': <b class="num">' + moneyOf(total, s) + '</b></span></div>' : '') +
    (list.length ? '<div class="list">' + list.map(function (r) { return reqCard(r, s, role); }).join('') + '</div>' : empty);
}

/* ======================= page: new request ======================= */
function pageNew(s) {
  var edit = s.ui.editId ? s.requests.filter(function (r) { return r.id === s.ui.editId; })[0] : null;
  var d = edit || { type: 'petty', customerName: '', customerAccount: '', amount: '', reason: '', checkDate: '' };
  var title = edit ? PC.t('form.title.edit', { n: edit.number }) : PC.t('form.title.new');
  var sub = edit ? PC.t('form.sub.edit') : PC.t('form.sub.new');
  var note = (edit && edit.status === 'returned') ? lastNote(edit) : null;
  return '<div class="page-head"><div><h2>' + PC.esc(title) + '</h2><p>' + PC.esc(sub) + '</p></div></div>' +
  '<form class="card pad" id="reqForm" novalidate>' +
    (note ? '<div class="note-line" style="margin:0 0 18px">' + icon('doc') + '<div><b>' + PC.esc(PC.t('form.note.accounts')) + '</b>' + PC.esc(note.note) + '</div></div>' : '') +
    '<div class="field full" style="margin-bottom:18px"><label>' + PC.esc(PC.t('form.type')) + ' <span class="req-star">*</span></label>' +
      '<div class="type-pick">' +
        '<input type="radio" name="type" id="tp-petty" value="petty" ' + (d.type === 'petty' ? 'checked' : '') + '>' +
        '<label for="tp-petty"><span class="tp-ico tp-petty">' + icon('coins') + '</span><span>' + PC.esc(PC.t('type.petty')) + '<small>' + PC.esc(PC.t('type.petty.hint')) + '</small></span></label>' +
        '<input type="radio" name="type" id="tp-check" value="check" ' + (d.type === 'check' ? 'checked' : '') + '>' +
        '<label for="tp-check"><span class="tp-ico tp-check">' + icon('doc') + '</span><span>' + PC.esc(PC.t('type.check')) + '<small>' + PC.esc(PC.t('type.check.hint')) + '</small></span></label>' +
        '<input type="radio" name="type" id="tp-transfer" value="transfer" ' + (d.type === 'transfer' ? 'checked' : '') + '>' +
        '<label for="tp-transfer"><span class="tp-ico tp-transfer">' + icon('bank') + '</span><span>' + PC.esc(PC.t('type.transfer')) + '<small>' + PC.esc(PC.t('type.transfer.hint')) + '</small></span></label>' +
      '</div>' +
    '</div>' +
    '<div class="form-grid">' +
      '<div class="field" id="fld-name"><label for="f-name">' + PC.esc(PC.t('form.beneficiary')) + ' <span class="req-star">*</span></label>' +
        '<input class="inp" id="f-name" autocomplete="off" placeholder="' + PC.esc(PC.t('form.beneficiary.ph')) + '" value="' + PC.esc(d.customerName) + '">' +
        '<div class="ac-list" id="ac-list" hidden></div>' +
        '<div class="hint">' + PC.esc(PC.t('form.acHint')) + '</div>' +
        '<div class="err-msg">' + PC.esc(PC.t('form.err.name')) + '</div></div>' +
      '<div class="field" id="fld-account"><label for="f-account" id="lbl-account">' + PC.esc(PC.accLabel(d.type)) + ' <span class="req-star">*</span></label>' +
        '<input class="inp" id="f-account" autocomplete="off" placeholder="' + PC.esc(PC.t(d.type === 'transfer' ? 'form.account.ph' : 'form.account.ph.num')) + '" value="' + PC.esc(d.customerAccount) + '">' +
        '<div class="hint" id="hint-account">' + (d.type === 'transfer' ? PC.esc(PC.t('form.account.hint')) : '') + '</div>' +
        '<div class="err-msg">' + PC.esc(PC.t('form.err.account')) + '</div></div>' +
      '<div class="field" id="fld-amount"><label for="f-amount">' + PC.esc(PC.t('form.amount')) + ' <span class="req-star">*</span></label>' +
        '<div class="amount-wrap"><span class="cur">' + PC.esc(PC.currency(s.settings)) + '</span>' +
        '<input class="inp num" id="f-amount" autocomplete="off" inputmode="decimal" placeholder="0.00" value="' + (d.amount === '' ? '' : String(d.amount)) + '"></div>' +
        '<div class="err-msg">' + PC.esc(PC.t('form.err.amount')) + '</div></div>' +
      '<div class="field"><label for="f-date">' + PC.esc(PC.t('form.date')) + '</label>' +
        '<input class="inp" id="f-date" type="date" value="' + (edit ? PC.isoDay(edit.createdAt) : PC.todayISO()) + '"></div>' +
      '<div class="field" id="fld-checkdate" style="display:none"><label for="f-checkdate">' + PC.esc(PC.t('form.checkDate')) + '</label>' +
        '<input class="inp" id="f-checkdate" type="date" value="' + PC.esc(d.checkDate || '') + '"></div>' +
      '<div class="field full" id="fld-reason"><label for="f-reason">' + PC.esc(PC.t('form.reason')) + ' <span class="req-star">*</span></label>' +
        '<textarea class="inp" id="f-reason" placeholder="' + PC.esc(PC.t('form.reason.ph')) + '">' + PC.esc(d.reason) + '</textarea>' +
        '<div class="err-msg">' + PC.esc(PC.t('form.err.reason')) + '</div></div>' +
    '</div>' +
    '<div class="form-foot">' +
      '<button type="submit" class="btn btn-primary">' + icon('send') + PC.esc(edit ? PC.t('form.submit.edit') : PC.t('form.submit.new')) + '</button>' +
      '<button type="button" class="btn btn-ghost" data-act="cancel-form">' + PC.esc(PC.t('form.cancel')) + '</button>' +
      '<div class="spacer"></div>' +
      '<span class="form-note">' + icon('clock') + PC.esc(PC.t('form.afterSave')) + '</span>' +
    '</div>' +
  '</form>';
}
function toggleErr(id, on) { var f = PC.el(id); if (f) f.classList.toggle('err', !!on); }
function bindPage(s) {
  if (s.ui.page === 'new') bindForm(s);
}
function bindForm(s) {
  var form = PC.el('reqForm');
  if (!form) return;
  function syncType() {
    var sel = form.querySelector('input[name="type"]:checked');
    var v = sel ? sel.value : 'petty';
    var cd = PC.el('fld-checkdate');
    if (cd) cd.style.display = (v === 'check') ? '' : 'none';
    var lb = PC.el('lbl-account'), ac = PC.el('f-account'), hn = PC.el('hint-account');
    if (lb) lb.innerHTML = PC.esc(PC.accLabel(v)) + ' <span class="req-star">*</span>';
    if (ac) ac.setAttribute('placeholder', PC.t(v === 'transfer' ? 'form.account.ph' : 'form.account.ph.num'));
    if (hn) hn.textContent = v === 'transfer' ? PC.t('form.account.hint') : '';
  }
  Array.prototype.forEach.call(form.querySelectorAll('input[name="type"]'), function (r) { r.addEventListener('change', syncType); });
  syncType();

  var nameInp = PC.el('f-name'), acList = PC.el('ac-list');
  var items = [];
  function showAC() {
    var q = nameInp.value.trim().toLowerCase();
    items = (s.customers || []).filter(function (c) { return !q || String(c.name).toLowerCase().indexOf(q) !== -1; }).slice(0, 6);
    if (!items.length) { acList.hidden = true; acList.innerHTML = ''; return; }
    acList.innerHTML = items.map(function (c) {
      return '<div class="ac-item"><b>' + PC.esc(c.name) + '</b><span>' + PC.esc(c.account) + '</span></div>';
    }).join('');
    acList.hidden = false;
    Array.prototype.forEach.call(acList.children, function (node, i) {
      node.addEventListener('mousedown', function (ev) { ev.preventDefault(); pick(items[i]); });
    });
  }
  function pick(c) {
    if (!c) return;
    nameInp.value = c.name;
    var tsel = form.querySelector('input[name="type"]:checked');
    if (tsel && tsel.value === 'transfer') PC.el('f-account').value = c.account || '';
    acList.hidden = true;
    toggleErr('fld-name', false); toggleErr('fld-account', false);
  }
  nameInp.addEventListener('input', showAC);
  nameInp.addEventListener('focus', showAC);
  nameInp.addEventListener('blur', function () { setTimeout(function () { acList.hidden = true; }, 140); });
  nameInp.addEventListener('keydown', function (e) {
    if (acList.hidden) return;
    var nodes = Array.prototype.slice.call(acList.children);
    var idx = nodes.indexOf(acList.querySelector('.hl'));
    if (e.key === 'ArrowDown') { e.preventDefault(); if (idx >= 0) nodes[idx].classList.remove('hl'); idx = (idx + 1) % nodes.length; nodes[idx].classList.add('hl'); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (idx >= 0) nodes[idx].classList.remove('hl'); idx = (idx - 1 + nodes.length) % nodes.length; nodes[idx].classList.add('hl'); }
    else if (e.key === 'Enter' && idx >= 0) { e.preventDefault(); pick(items[idx]); }
    else if (e.key === 'Escape') { acList.hidden = true; }
  });
  form.addEventListener('submit', function (e) { onSubmit(s, e); });
}
function onSubmit(s, e) {
  e.preventDefault();
  var form = e.target;
  var sel = form.querySelector('input[name="type"]:checked');
  var payload = {
    type: sel ? sel.value : 'petty',
    customerName: PC.el('f-name').value.trim(),
    customerAccount: PC.el('f-account').value.trim(),
    amount: Math.round(PC.parseAmount(PC.el('f-amount').value) * 100) / 100,
    reason: PC.el('f-reason').value.trim(),
    checkDate: (PC.el('f-checkdate') ? PC.el('f-checkdate').value : '')
  };
  if (payload.type !== 'check') payload.checkDate = '';
  var bad = false;
  toggleErr('fld-name', !payload.customerName); if (!payload.customerName) bad = true;
  toggleErr('fld-account', !payload.customerAccount); if (!payload.customerAccount) bad = true;
  toggleErr('fld-amount', !(payload.amount > 0)); if (!(payload.amount > 0)) bad = true;
  toggleErr('fld-reason', !payload.reason); if (!payload.reason) bad = true;
  if (bad) { toast(PC.t('form.err.fill'), 'err'); return; }

  var btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  var wasEdit = !!s.ui.editId;
  var p = wasEdit ? cur.actions.resubmitRequest(s.ui.editId, payload) : cur.actions.createRequest(payload);
  Promise.resolve(p).then(function () {
    s.ui.editId = null; s.ui.page = 'requests'; s.ui.filter = 'all';
    toast(wasEdit ? PC.t('form.saved.edit') : PC.t('form.saved.new'), 'ok');
    PC.render(s, cur.actions);
  }).catch(function (err) {
    btn.disabled = false;
    toast((err && err.message) ? err.message : PC.t('t.saveErr'), 'err');
  });
}

/* ======================= page: home (لوحة المعلومات) ======================= */
function byNewest(a, b) { return PC.time(b.createdAt) - PC.time(a.createdAt); }
function queueTest(role) {
  if (role === 'accounts') return function (r) { return r.status === 'pending_accounts'; };
  if (role === 'finance') return function (r) { return r.status === 'pending_finance'; };
  if (role === 'admin') return function (r) { return r.status === 'pending_accounts' || r.status === 'pending_finance'; };
  return function (r) { return r.status === 'returned' || r.status === 'approved'; };
}
function dashRow(s, r) {
  var stt = PC.STATUS[r.status] || PC.STATUS.pending_accounts;
  return '<button type="button" class="drow" data-act="open" data-id="' + PC.esc(r.id) + '">' +
    '<span class="drow-who"><span class="drow-id num">' + PC.esc(r.number) + '</span>' + PC.esc(r.customerName) + '</span>' +
    '<span class="drow-amt num">' + PC.money(r.amount) + ' <small>' + PC.esc(PC.currency(s.settings)) + '</small></span>' +
    '<span class="badge ' + stt.cls + '"><span class="dot"></span>' + PC.esc(PC.statusLabel(r.status)) + '</span>' +
    '<span class="drow-date num">' + PC.fmtDate(r.createdAt) + '</span>' +
  '</button>';
}
function pageHome(s, role) {
  var all = s.requests.slice().sort(byNewest);
  var today = PC.todayISO();
  var todayList = all.filter(function (r) { return r.status !== 'cancelled' && PC.isoDay(r.createdAt) === today; });
  var need = all.filter(queueTest(role));
  var ready = all.filter(function (r) { return r.status === 'approved'; });
  var total = todayList.reduce(function (x, r) { return x + PC.num(r.amount); }, 0);
  var readyTotal = ready.reduce(function (x, r) { return x + PC.num(r.amount); }, 0);
  function kpi(ico, cls, label, val, sub) {
    return '<div class="kpi"><div class="k-top"><span class="k-ico ' + cls + '">' + ico + '</span>' + PC.esc(label) + '</div>' +
      '<div class="k-val num">' + val + '</div><div class="k-sub">' + sub + '</div></div>';
  }
  var canNew = (role === 'employee' || role === 'admin');
  var newBtn = canNew ? '<button class="btn btn-primary" data-act="page" data-page="new">' + icon('plus') + PC.esc(PC.t('tab.newRequest')) + '</button>' : '';
  var head = '<div class="page-head"><div><h2>' + PC.esc(PC.t('tab.home')) + '</h2><p>' + PC.esc(PC.t('home.sub')) + '</p></div>' +
    '<div class="spacer"></div>' + newBtn + '</div>';
  if (!all.length && (role === 'accounts' || role === 'finance')) {
    return head + '<div class="card pad"><div class="empty"><div class="ico">' + icon('check') + '</div>' +
      '<h3>' + PC.esc(PC.t('req.empty.manager.title')) + '</h3><p>' + PC.esc(PC.t('home.none.queue')) + ' ' + PC.esc(PC.t('req.empty.manager.body')) + '</p></div></div>';
  }
  if (!all.length) {
    return head + '<div class="card pad"><div class="empty"><div class="ico">' + icon('inbox') + '</div>' +
      '<h3>' + PC.esc(PC.t('req.empty.employee.title')) + '</h3><p>' + PC.esc(PC.t('home.empty')) + '</p>' + newBtn + '</div></div>';
  }
  var kpis = '<div class="kpis">' +
    kpi(icon('doc'), 'k-brand', PC.t('home.kpi.total'), todayList.length, PC.esc(PC.t('home.kpi.count.sub'))) +
    kpi(icon('clock'), 'k-amber', PC.t('home.kpi.need'), need.length, PC.esc(PC.t('home.kpi.need.sub'))) +
    kpi(icon('check'), 'k-teal', PC.t('home.kpi.ready'), ready.length, moneyOf(readyTotal, s)) +
    kpi(icon('wallet'), 'k-indigo', PC.t('home.kpi.amount'), '<span class="k-val-sm">' + PC.money(total) + '</span>', PC.esc(PC.currency(s.settings))) +
    '</div>';
  var queueCard = '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('home.queue')) + '</div>' +
    (need.length ? need.slice(0, 5).map(function (r) { return dashRow(s, r); }).join('')
      : '<div class="muted-note">' + PC.esc(PC.t('home.none.queue')) + '</div>') + '</div>';
  /* لا نكرّر نفس الطلبات في اللوحتين: «آخر الطلبات» تعرض ما ليس في قائمة الانتظار */
  var recent = all.filter(function (r) { return need.indexOf(r) === -1; }).slice(0, 6);
  if (!recent.length) recent = all.slice(0, 6);
  var recentCard = '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('home.recent')) + '</div>' +
    recent.map(function (r) { return dashRow(s, r); }).join('') +
    '<div style="margin-top:14px"><button class="btn btn-ghost" data-act="page" data-page="requests">' + PC.esc(PC.t('home.viewAll')) + '</button></div></div>';
  return head + kpis + '<div class="dash-grid">' + queueCard + recentCard + '</div>';
}

/* ======================= page: reports ======================= */
function repRange(s) {
  var from = s.ui.repFrom || PC.monthStartISO();
  var to = s.ui.repTo || PC.todayISO();
  if (from > to) { var x = from; from = to; to = x; }
  return { from: from, to: to };
}
function repList(s) {
  var rg = repRange(s);
  return s.requests.filter(function (r) { return r.status !== 'cancelled' && PC.inRange(r.createdAt, rg.from, rg.to); })
    .sort(function (a, b) { return PC.time(b.createdAt) - PC.time(a.createdAt); });
}
function repRangeHTML(s) {
  var rg = repRange(s);
  return '<bdi dir="ltr">' + PC.esc(PC.dayRangeLabel(rg.from, rg.to)) + '</bdi>';
}
function repTools(s) {
  var rg = repRange(s);
  var pair = 'style="display:inline-flex;align-items:center;gap:8px;flex:0 0 auto"';
  return '<div class="card pad" style="margin-bottom:16px"><div class="rep-tools">' +
    '<span ' + pair + '><label class="rep-lbl" for="repFrom">' + PC.esc(PC.t('rep.from')) + '</label>' +
    '<input class="inp num" type="date" id="repFrom" dir="ltr" value="' + PC.esc(rg.from) + '"></span>' +
    '<span ' + pair + '><label class="rep-lbl" for="repTo">' + PC.esc(PC.t('rep.to')) + '</label>' +
    '<input class="inp num" type="date" id="repTo" dir="ltr" value="' + PC.esc(rg.to) + '"></span>' +
    '<span class="rep-period">' + PC.esc(PC.t('rep.period')) + '<b>' + repRangeHTML(s) + '</b></span>' +
  '</div></div>';
}
function pageReports(s) {
  var list = repList(s);
  var total = 0, tp = { petty: { c: 0, s: 0 }, check: { c: 0, s: 0 }, transfer: { c: 0, s: 0 } }, byStatus = {};
  list.forEach(function (r) {
    var a = PC.num(r.amount); total += a;
    if (!tp[r.type]) tp[r.type] = { c: 0, s: 0 };
    tp[r.type].c++; tp[r.type].s += a;
    if (!byStatus[r.status]) byStatus[r.status] = { c: 0, s: 0 };
    byStatus[r.status].c++; byStatus[r.status].s += a;
  });
  var periodLabel = PC.dayRangeLabel(repRange(s).from, repRange(s).to);
  var share = function (n) { return total > 0 ? Math.round(n / total * 100) : 0; };
  var pettyPct = total > 0 ? share(tp.petty.s) : 33;
  var checkPct = total > 0 ? share(tp.check.s) : 33;
  var transferPct = total > 0 ? Math.max(0, 100 - pettyPct - checkPct) : 34;
  function kpi(ico, cls, label, val, sub) {
    return '<div class="kpi"><div class="k-top"><span class="k-ico ' + cls + '">' + ico + '</span>' + PC.esc(label) + '</div>' +
      '<div class="k-val num">' + val + '</div><div class="k-sub">' + sub + '</div></div>';
  }
  var statusRows = PC.STATUS_KEYS.map(function (k) {
    var x = byStatus[k] || { c: 0, s: 0 };
    if (!x.c) return '';
    return '<tr><td><span class="badge ' + PC.STATUS[k].cls + '"><span class="dot"></span>' + PC.esc(PC.statusLabel(k)) + '</span></td>' +
      '<td class="num">' + x.c + '</td><td class="num strong">' + moneyOf(x.s, s) + '</td></tr>';
  }).join('');
  var detailRows = list.map(function (r) {
    var stt = PC.STATUS[r.status], t = PC.TYPE[r.type];
    return '<tr><td class="num strong">' + PC.esc(r.number) + '</td>' +
      '<td><span class="badge ' + t.cls + '">' + PC.esc(PC.typeLabel(r.type)) + '</span></td>' +
      '<td>' + PC.esc(r.customerName) + '</td>' +
      '<td class="num strong">' + PC.money(r.amount) + '</td>' +
      '<td><span class="badge ' + stt.cls + '">' + PC.esc(PC.statusLabel(r.status)) + '</span></td>' +
      '<td class="num muted">' + PC.fmtDate(r.createdAt) + '</td></tr>';
  }).join('');
  return '<div class="page-head"><div><h2>' + PC.esc(PC.t('rep.title')) + '</h2></div>' +
    '<div class="spacer"></div><button class="btn btn-ghost" data-act="print-report">' + icon('print') + PC.esc(PC.t('rep.print')) + '</button></div>' +
    repTools(s) +
    '<div class="kpis">' +
      kpi(icon('doc'), 'k-brand', PC.t('rep.kpi.count'), list.length, PC.esc(PC.t('rep.kpi.count.sub'))) +
      kpi(icon('wallet'), 'k-indigo', PC.t('rep.kpi.total'), '<span style="font-size:20px">' + PC.money(total) + '</span>', PC.esc(PC.currency(s.settings)) + ' — ' + PC.esc(PC.t('rep.kpi.total.sub'))) +
      kpi(icon('coins'), 'k-teal', PC.t('rep.kpi.petty'), tp.petty.c, moneyOf(tp.petty.s, s)) +
      kpi(icon('doc'), 'k-amber', PC.t('rep.kpi.check'), tp.check.c, moneyOf(tp.check.s, s)) +
      kpi(icon('bank'), 'k-magenta', PC.t('rep.kpi.transfer'), tp.transfer.c, moneyOf(tp.transfer.s, s)) +
    '</div>' +
    '<div class="grid-2" style="margin-bottom:16px">' +
      '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('rep.byStatus')) + '</div>' +
        (list.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + PC.esc(PC.t('rep.col.status')) + '</th><th>' + PC.esc(PC.t('rep.col.count')) + '</th><th>' + PC.esc(PC.t('rep.col.total')) + '</th></tr></thead><tbody>' + statusRows +
          '</tbody><tfoot><tr><td>' + PC.esc(PC.t('rep.total')) + '</td><td class="num">' + list.length + '</td><td class="num">' + moneyOf(total, s) + '</td></tr></tfoot></table></div>'
          : '<div class="muted-note">' + PC.esc(PC.t('rep.none')) + '</div>') +
      '</div>' +
      '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('rep.split')) + '</div>' +
        '<div class="split-bar"><i style="width:' + pettyPct + '%;background:linear-gradient(90deg,#12806d,#1fa88f)"></i>' +
        '<i style="width:' + checkPct + '%;background:linear-gradient(90deg,#4a55c7,#6f7ae8)"></i>' +
        '<i style="width:' + transferPct + '%;background:linear-gradient(90deg,#a33a7f,#d169a8)"></i></div>' +
        '<div class="legend" style="margin-bottom:16px">' +
          '<span><i style="background:#1fa88f"></i>' + PC.esc(PC.t('rep.kpi.petty')) + ' ' + pettyPct + '%</span>' +
          '<span><i style="background:#6f7ae8"></i>' + PC.esc(PC.t('rep.kpi.check')) + ' ' + checkPct + '%</span>' +
          '<span><i style="background:#d169a8"></i>' + PC.esc(PC.t('rep.kpi.transfer')) + ' ' + transferPct + '%</span>' +
        '</div>' +
        '<table class="tbl"><tbody>' +
          '<tr><td>' + PC.esc(PC.t('rep.pettyCount')) + '</td><td class="num strong end">' + tp.petty.c + '</td></tr>' +
          '<tr><td>' + PC.esc(PC.t('rep.pettyTotal')) + '</td><td class="num strong end">' + moneyOf(tp.petty.s, s) + '</td></tr>' +
          '<tr><td>' + PC.esc(PC.t('rep.checkCount')) + '</td><td class="num strong end">' + tp.check.c + '</td></tr>' +
          '<tr><td>' + PC.esc(PC.t('rep.checkTotal')) + '</td><td class="num strong end">' + moneyOf(tp.check.s, s) + '</td></tr>' +
          '<tr><td>' + PC.esc(PC.t('rep.transferCount')) + '</td><td class="num strong end">' + tp.transfer.c + '</td></tr>' +
          '<tr><td>' + PC.esc(PC.t('rep.transferTotal')) + '</td><td class="num strong end">' + moneyOf(tp.transfer.s, s) + '</td></tr>' +
        '</tbody></table>' +
      '</div>' +
    '</div>' +
    '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('rep.details')) + ' <bdi dir="ltr">' + PC.esc(periodLabel) + '</bdi></div>' +
      (list.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + PC.esc(PC.t('rep.col.number')) + '</th><th>' + PC.esc(PC.t('rep.col.type')) + '</th><th>' + PC.esc(PC.t('rep.col.payee')) + '</th><th>' + PC.esc(PC.t('rep.col.amount')) + '</th><th>' + PC.esc(PC.t('rep.col.status')) + '</th><th>' + PC.esc(PC.t('rep.col.date')) + '</th></tr></thead><tbody>' + detailRows + '</tbody></table></div>'
        : '<div class="muted-note">' + PC.esc(PC.t('rep.none')) + ' ' + PC.esc(PC.t('rep.none.hint')) + '</div>') +
    '</div>';
}

/* ======================= page: settings ======================= */
function pageSettings(s) {
  var role = roleOf(s);
  var canEdit = role === 'admin';
  var cfg = s.settings;
  return '<div class="page-head"><div><h2>' + PC.esc(PC.t('set.title')) + '</h2><p>' + PC.esc(PC.t('set.sub')) + '</p></div></div>' +
    '<div class="settings-grid" style="margin-bottom:16px">' +
      '<form class="card pad" id="settingsForm"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('set.hotelCard')) + '</div>' +
        '<div class="form-grid">' +
          '<div class="field full"><label for="s-hotel">' + PC.esc(PC.t('set.hotel')) + '</label>' +
            '<input class="inp" id="s-hotel" value="' + PC.esc(cfg.hotel) + '"' + (canEdit ? '' : ' disabled') + '></div>' +
          '<div class="field full"><label for="s-hotel-en">' + PC.esc(PC.t('set.hotelEn')) + '</label>' +
            '<input class="inp" id="s-hotel-en" dir="ltr" value="' + PC.esc(cfg.hotelEn || DEFAULT_HOTEL_EN) + '" placeholder="' + DEFAULT_HOTEL_EN + '"' + (canEdit ? '' : ' disabled') + '>' +
            '<div class="hint">' + PC.esc(PC.t('set.hotelEn.hint')) + '</div></div>' +
          '<div class="field"><label for="s-currency">' + PC.esc(PC.t('set.currencyAr')) + '</label>' +
            '<input class="inp" id="s-currency" value="' + PC.esc(cfg.currency) + '"' + (canEdit ? '' : ' disabled') + '>' +
            '<div class="hint">' + PC.esc(PC.t('set.currency.hint')) + '</div></div>' +
          '<div class="field"><label for="s-currency-en">' + PC.esc(PC.t('set.currencyEn')) + '</label>' +
            '<input class="inp" id="s-currency-en" value="' + PC.esc(cfg.currencyEn || '') + '"' + (canEdit ? '' : ' disabled') + '>' +
            '<div class="hint">' + PC.esc(PC.t('set.currencyEn.hint')) + '</div></div>' +
          '<div class="field"><label>' + PC.esc(PC.t('set.account')) + '</label>' +
            '<input class="inp" value="' + PC.esc(((s.session && s.session.name) || '') + ' — ' + PC.roleLabel(role)) + '" disabled></div>' +
        '</div>' +
        (canEdit ? '<div class="form-foot"><button type="submit" class="btn btn-primary">' + icon('check') + PC.esc(PC.t('common.save')) + '</button></div>'
                 : '<div class="form-foot"><span class="form-note">' + icon('shield') + PC.esc(PC.t('set.readonly')) + '</span></div>') +
      '</form>' +
      '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('set.dataCard')) + '</div>' +
        '<p class="muted-note" style="margin-top:0">' + PC.esc(s.mode === 'demo' ? PC.t('set.data.demo') : PC.t('set.data.firebase')) + '</p>' +
        '<div class="stack">' +
          '<button type="button" class="btn btn-ghost wide" data-act="export">' + icon('download') + PC.esc(PC.t('set.export')) + '</button>' +
          (s.mode === 'demo' ? '<button type="button" class="btn btn-ghost wide" data-act="reset-demo">' + icon('undo') + PC.esc(PC.t('set.reset')) + '</button>' : '') +
          (s.mode === 'firebase' ? '<button type="button" class="btn btn-danger wide" data-act="signout">' + icon('x') + PC.esc(PC.t('common.signout')) + '</button>' : '') +
        '</div>' +
        '<div class="set-stats">' +
          '<span>' + PC.esc(PC.t('set.count.requests')) + ': <b class="num">' + s.requests.length + '</b></span>' +
          '<span>' + PC.esc(PC.t('set.count.customers')) + ': <b class="num">' + s.customers.length + '</b></span>' +
          '<span>' + PC.esc(PC.t('set.mode')) + ': <b>' + PC.esc(s.mode === 'demo' ? PC.t('set.mode.demo') : PC.t('set.mode.firebase')) + '</b></span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('set.how')) + '</div>' +
      '<ol class="howto">' +
        ['set.step1', 'set.step2', 'set.step3', 'set.step4', 'set.step5'].map(function (k) { return '<li>' + PC.esc(PC.t(k)) + '</li>'; }).join('') +
      '</ol>' +
    '</div>';
}

/* ======================= page: users ======================= */
function pageUsers(s) {
  var users = s.users;
  var body;
  if (!users) {
    body = '<div class="muted-note">' + PC.esc(PC.t('app.loading')) + '</div>';
  } else if (!users.length) {
    body = '<div class="empty"><div class="ico">' + icon('users') + '</div><h3>' + PC.esc(PC.t('users.title')) + '</h3><p>' + PC.esc(PC.t('users.empty')) + '</p></div>';
  } else {
    var me = (s.session && s.session.uid) || '';
    body = '<div class="tbl-wrap"><table class="tbl users-tbl"><thead><tr>' +
      '<th>' + PC.esc(PC.t('users.col.name')) + '</th>' +
      '<th>' + PC.esc(PC.t('users.col.email')) + '</th>' +
      '<th>' + PC.esc(PC.t('users.col.role')) + '</th>' +
      '<th>' + PC.esc(PC.t('users.col.status')) + '</th>' +
      '<th>' + PC.esc(PC.t('users.col.actions')) + '</th></tr></thead><tbody>' +
      users.map(function (u) {
        var self = u.uid === me;
        var roleSel = '<select class="inp role-sel" data-uid="' + PC.esc(u.uid) + '"' + (self ? ' disabled' : '') + '>' +
          PC.ROLES.map(function (r) {
            return '<option value="' + r + '"' + (u.role === r ? ' selected' : '') + '>' + PC.esc(PC.roleLabel(r)) + '</option>';
          }).join('') + '</select>';
        return '<tr class="' + (u.active === false ? 'row-off' : '') + '">' +
          '<td><b>' + PC.esc(u.name) + '</b>' + (self ? ' <span class="tag">' + PC.esc(PC.t('users.selfTag')) + '</span>' : '') + '</td>' +
          '<td class="mono" dir="ltr">' + PC.esc(u.email) + '</td>' +
          '<td>' + roleSel + '</td>' +
          '<td><span class="badge ' + (u.active === false ? 'st-red' : 'st-green') + '"><span class="dot"></span>' +
            PC.esc(u.active === false ? PC.t('users.inactive') : PC.t('users.active')) + '</span></td>' +
          '<td><div class="row-acts">' +
            '<button type="button" class="btn btn-xs btn-ghost" data-act="user-edit" data-uid="' + PC.esc(u.uid) + '">' + icon('doc') + PC.esc(PC.t('users.edit')) + '</button>' +
            (self ? '<span class="muted-note sm">' + PC.esc(PC.t('users.you')) + '</span>' :
              '<button type="button" class="btn btn-xs ' + (u.active === false ? 'btn-ok' : 'btn-ghost') + '" data-act="user-toggle" data-uid="' + PC.esc(u.uid) + '" data-on="' + (u.active === false ? '1' : '0') + '" data-name="' + PC.esc(u.name) + '">' +
                PC.esc(u.active === false ? PC.t('users.enable') : PC.t('users.disable')) + '</button>' +
              '<button type="button" class="btn btn-xs btn-ghost" data-act="user-reset" data-uid="' + PC.esc(u.uid) + '">' + icon('key') + PC.esc(PC.t('users.reset')) + '</button>') +
          '</div></td></tr>';
      }).join('') +
      '</tbody></table></div>';
  }
  return '<div class="page-head"><div><h2>' + PC.esc(PC.t('users.title')) + '</h2><p>' + PC.esc(PC.t('users.sub')) + '</p></div>' +
    '<div class="spacer"></div><button class="btn btn-primary" data-act="user-add">' + icon('plus') + PC.esc(PC.t('users.add')) + '</button></div>' +
    (s.mode === 'demo' ? '<div class="ro-note">' + icon('shield') + PC.esc(PC.t('users.demoNote')) + '</div>' : '') +
    '<div class="card pad">' + body + '</div>';
}

/* ======================= modal ======================= */
function openModal(html) {
  PC.el('modalRoot').innerHTML = '<div class="modal-backdrop" data-act="close-modal"><div class="modal">' + html + '</div></div>';
  PC.el('modalRoot').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  PC.el('modalRoot').classList.remove('open');
  PC.el('modalRoot').innerHTML = '';
  document.body.style.overflow = '';
}
function modalHead(title, sub) {
  return '<div class="modal-head"><div><h3>' + title + '</h3>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' +
    '<button type="button" class="x" data-act="close-modal">' + icon('x') + '</button></div>';
}
function tlItem(h) {
  var cls = h.action === 'reject' ? 'd-red' : (h.action === 'return' ? 'd-warn' : ((h.action === 'approve' || h.action === 'disbursed') ? 'd-ok' : ''));
  return '<li class="' + cls + '"><span class="tl-dot"></span>' +
    '<div class="tl-t">' + PC.esc(PC.actionLabel(h.action)) + ' · ' + PC.esc(PC.roleLabel(h.role)) + '</div>' +
    '<div class="tl-m">' + PC.fmtDateTime(h.at) + (h.by ? ' · ' + PC.esc(h.by) : '') + '</div>' +
    (h.note ? '<div class="tl-n">' + PC.esc(h.note) + '</div>' : '') + '</li>';
}
function openDetail(s, id) {
  var r = s.requests.filter(function (x) { return x.id === id; })[0];
  if (!r) return;
  var role = roleOf(s);
  var stt = PC.STATUS[r.status] || PC.STATUS.pending_accounts, t = PC.TYPE[r.type] || PC.TYPE.petty;
  var acts = reqActions(r, role);
  var rows = [
    [PC.t('m.payee'), PC.esc(r.customerName), ''],
    [PC.accLabel(r.type), PC.esc(r.customerAccount), 'num'],
    [PC.t('m.type'), PC.esc(PC.typeLabel(r.type)), ''],
    [PC.t('m.date'), PC.fmtDateTime(r.createdAt), '']
  ];
  if (r.type === 'check' && r.checkDate) rows.push([PC.t('m.checkDate'), PC.fmtDate(r.checkDate), '']);
  rows.push([PC.t('m.createdBy'), PC.esc(r.createdBy || ''), '']);
  openModal(modalHead(PC.esc(PC.t('m.details', { n: r.number })), PC.esc(PC.typeLabel(r.type) + ' · ' + PC.fmtDate(r.createdAt))) +
    '<div class="modal-body">' +
      '<div class="detail-top">' +
        '<div class="req-amt num">' + PC.money(r.amount) + ' <small>' + PC.esc(PC.currency(s.settings)) + '</small></div>' +
        '<span class="badge ' + stt.cls + '"><span class="dot"></span>' + PC.esc(PC.statusLabel(r.status)) + '</span>' +
      '</div>' +
      '<div class="dl">' + rows.map(function (x) {
        return '<div><div class="k">' + PC.esc(x[0]) + '</div><div class="v ' + x[2] + '">' + x[1] + '</div></div>';
      }).join('') +
        '<div class="full"><div class="k">' + PC.esc(PC.t('m.reason')) + '</div><div class="v soft">' + PC.esc(r.reason) + '</div></div>' +
      '</div>' +
      '<div class="words">' + PC.esc(PC.tafqeet(r.amount)) + '</div>' +
      '<div class="section-title" style="margin-top:20px"><span class="bar"></span>' + PC.esc(PC.t('m.timeline')) + '</div>' +
      '<ul class="timeline">' + (r.history || []).map(tlItem).join('') + '</ul>' +
    '</div>' +
    '<div class="modal-foot">' + acts +
      '<button type="button" class="btn btn-ghost" data-act="print-req" data-id="' + r.id + '">' + icon('print') + PC.esc(PC.t('m.printVoucher')) + '</button>' +
      '<div class="spacer"></div><button type="button" class="btn btn-ghost" data-act="close-modal">' + PC.esc(PC.t('common.close')) + '</button></div>');
}
function openDecide(s, id, action) {
  var r = s.requests.filter(function (x) { return x.id === id; })[0];
  if (!r) return;
  var isFin = roleOf(s) === 'finance';
  var cfg = {
    approve: {
      title: PC.t('m.approve.title', { n: r.number }),
      sub: PC.t('m.approve.sub', { amount: moneyOf(r.amount, s), name: r.customerName }),
      btn: isFin ? PC.t('m.finance.approve.btn') : PC.t('m.approve.btn'),
      cls: 'btn-ok', noteLabel: PC.t('m.approve.note'), need: false, ph: PC.t('m.approve.ph')
    },
    return: {
      title: PC.t('m.return.title', { n: r.number }), sub: PC.t('m.return.sub'),
      btn: PC.t('m.return.btn'), cls: 'btn-warn', noteLabel: PC.t('m.return.note'), need: true, ph: PC.t('m.return.ph')
    },
    reject: {
      title: PC.t('m.reject.title', { n: r.number }), sub: PC.t('m.reject.sub'),
      btn: PC.t('m.reject.btn'), cls: 'btn-danger', noteLabel: PC.t('m.reject.note'), need: true, ph: PC.t('m.reject.ph')
    }
  }[action];
  if (!cfg) return;
  openModal(modalHead(PC.esc(cfg.title), PC.esc(cfg.sub)) +
    '<div class="modal-body"><div class="field" id="fld-note"><label>' + PC.esc(cfg.noteLabel) + '</label>' +
      '<textarea class="inp" id="d-note" placeholder="' + PC.esc(cfg.ph) + '"></textarea>' +
      '<div class="err-msg">' + PC.esc(cfg.need ? PC.t('m.err.note') : '') + '</div></div></div>' +
    '<div class="modal-foot"><button type="button" class="btn ' + cfg.cls + '" data-act="do-decide" data-id="' + r.id + '" data-do="' + action + '" data-need="' + (cfg.need ? '1' : '0') + '">' + PC.esc(cfg.btn) + '</button>' +
    '<div class="spacer"></div><button type="button" class="btn btn-ghost" data-act="close-modal">' + PC.esc(PC.t('common.cancel')) + '</button></div>');
  setTimeout(function () { var n = PC.el('d-note'); if (n) n.focus(); }, 40);
}
function openDisburse(s, id) {
  var r = s.requests.filter(function (x) { return x.id === id; })[0];
  if (!r) return;
  openModal(modalHead(PC.esc(PC.t('m.disburse.title', { n: r.number })), PC.esc(PC.t('m.disburse.sub'))) +
    '<div class="modal-body"><div class="dl">' +
      '<div><div class="k">' + PC.esc(PC.t('m.payee')) + '</div><div class="v">' + PC.esc(r.customerName) + '</div></div>' +
      '<div><div class="k">' + PC.esc(PC.t('m.amount')) + '</div><div class="v num">' + moneyOf(r.amount, s) + '</div></div>' +
    '</div><div class="hint" style="margin-top:14px">' + PC.esc(PC.t('m.disburse.note')) + '</div></div>' +
    '<div class="modal-foot"><button type="button" class="btn btn-ok" data-act="do-disburse" data-id="' + r.id + '">' + icon('check') + PC.esc(PC.t('m.disburse.btn')) + '</button>' +
    '<div class="spacer"></div><button type="button" class="btn btn-ghost" data-act="close-modal">' + PC.esc(PC.t('common.cancel')) + '</button></div>');
}
function openAdminReset(s, uid) {
  var u = (s.users || []).filter(function (x) { return x.uid === uid; })[0];
  if (!u) return;
  openModal(modalHead(PC.esc(PC.t('ar.title')), PC.esc(PC.t('ar.for') + ': ' + u.name)) +
    '<div class="modal-body"><div class="auth-err" id="ar-err"></div>' +
    '<div class="field"><label for="ar-pass">' + PC.esc(PC.t('ar.pass')) + '</label><input class="inp" id="ar-pass" type="text" dir="ltr" autocomplete="off">' +
    '<div class="hint">' + PC.esc(PC.t('ar.hint')) + '</div></div></div>' +
    '<div class="modal-foot"><button type="button" class="btn btn-primary" id="ar-btn" data-act="ar-save" data-uid="' + PC.esc(uid) + '">' + icon('key') + PC.esc(PC.t('ar.save')) + '</button>' +
    '<div class="spacer"></div><button type="button" class="btn btn-ghost" data-act="close-modal">' + PC.esc(PC.t('common.cancel')) + '</button></div>');
  setTimeout(function () { var n = PC.el('ar-pass'); if (n) n.focus(); }, 40);
}
/* تعيين كلمة مرور لمستخدم بدون سيرفر: نعمل حساب دخول جديد بنفس الاسم والدور،
   وننقل طلبات المستخدم له، ونربط إيميله القديم بالحساب الجديد (aliases). */
function adminResetPassword(uid, pass) {
  var db = firebase.firestore(), key = window.PC_CONFIG.firebase.apiKey, old, E, A, nu;
  return db.collection('users').doc(uid).get().then(function (doc) {
    if (!doc.exists) throw new Error(PC.t('err.notFound'));
    old = doc.data(); E = String(old.email || '').trim().toLowerCase();
    if (!E) throw new Error(PC.t('ar.fail'));
    var p = E.split('@'); A = p[0] + '.r' + Date.now().toString(36) + (p[1] ? '@' + p[1] : '');
    return fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + encodeURIComponent(key), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: A, password: pass, returnSecureToken: true })
    }).then(function (r) { return r.json().then(function (d) {
      if (r.ok && d.localId) return d;
      var m = (d && d.error && d.error.message) || '';
      if (m.indexOf('WEAK_PASSWORD') > -1) throw new Error(PC.t('err.weakPassword'));
      throw new Error(PC.t('ar.fail'));
    }); });
  }).then(function (res) {
    nu = res.localId;
    var prof = Object.assign({}, old, { email: E, authEmail: A, resetFrom: uid, resetAt: new Date().toISOString() });
    return db.collection('users').doc(nu).set(prof);
  }).then(function () {
    return db.collection('requests').where('createdByUid', '==', uid).get();
  }).then(function (snap) {
    var docs = snap.docs, chain = Promise.resolve();
    for (var i = 0; i < docs.length; i += 400) {
      (function (part) {
        chain = chain.then(function () {
          var b = db.batch();
          part.forEach(function (d) { b.update(d.ref, { createdByUid: nu }); });
          return b.commit();
        });
      })(docs.slice(i, i + 400));
    }
    return chain;
  }).then(function () {
    return db.collection('aliases').doc(E).set({ authEmail: A, uid: nu });
  }).then(function () {
    return db.collection('users').doc(uid).delete();
  });
}
function saveAdminReset(s, uid) {
  var box = PC.el('ar-err'), pass = PC.el('ar-pass').value, btn = PC.el('ar-btn');
  function bad(m) { box.textContent = m; box.classList.add('on'); }
  box.classList.remove('on');
  if (pass.length < 6) return bad(PC.t('err.weakPassword'));
  if (uid === (s.session && s.session.uid)) return bad(PC.t('ar.fail'));
  if (s.mode === 'demo') { closeModal(); toast(PC.t('ar.done'), 'ok'); return; }
  btn.disabled = true;
  adminResetPassword(uid, pass).then(function () {
    closeModal(); toast(PC.t('ar.done'), 'ok'); cur.actions.loadUsers();
  }).catch(function (err) {
    btn.disabled = false; bad((err && err.message) ? err.message : PC.t('ar.fail'));
  });
}
function openChangePw() {
  var f = function (id, k, ac) { return '<div class="field"><label for="' + id + '">' + PC.esc(PC.t(k)) + '</label><input class="inp" id="' + id + '" type="password" dir="ltr" autocomplete="' + ac + '"></div>'; };
  openModal(modalHead(PC.esc(PC.t('pw.title')), '') +
    '<div class="modal-body"><div class="auth-err" id="pw-err"></div>' + f('pw-old', 'pw.old', 'current-password') + f('pw-new', 'pw.new', 'new-password') + f('pw-new2', 'pw.new2', 'new-password') + '</div>' +
    '<div class="modal-foot"><button type="button" class="btn btn-primary" id="pw-btn" data-act="pw-save">' + icon('check') + PC.esc(PC.t('pw.save')) + '</button>' +
    '<div class="spacer"></div><button type="button" class="btn btn-ghost" data-act="close-modal">' + PC.esc(PC.t('common.cancel')) + '</button></div>');
  setTimeout(function () { var n = PC.el('pw-old'); if (n) n.focus(); }, 40);
}
function savePw() {
  var box = PC.el('pw-err'), o = PC.el('pw-old').value, n = PC.el('pw-new').value, n2 = PC.el('pw-new2').value;
  function bad(k) { box.textContent = PC.t(k); box.classList.add('on'); }
  if (!o || !n || !n2) return bad('pw.fill');
  if (n.length < 6) return bad('pw.short');
  if (n !== n2) return bad('pw.mismatch');
  if (n === o) return bad('pw.same');
  var u = firebase.auth().currentUser;
  if (!u || !u.email) return bad('pw.fail');
  var btn = PC.el('pw-btn'); btn.disabled = true; box.classList.remove('on');
  u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, o)).then(function () {
    return u.updatePassword(n);
  }).then(function () {
    closeModal(); toast(PC.t('pw.done'), 'ok');
  }).catch(function (err) {
    btn.disabled = false;
    var c = (err && err.code) || '';
    if (c.indexOf('wrong-password') > -1 || c.indexOf('invalid-credential') > -1) return bad('pw.wrong');
    if (c.indexOf('weak-password') > -1) return bad('pw.short');
    if (c.indexOf('too-many') > -1) return bad('pw.many');
    bad('pw.fail');
  });
}
function openEditUser(s, uid) {
  var u = (s.users || []).filter(function (x) { return x.uid === uid; })[0];
  if (!u) return;
  openModal(modalHead(PC.esc(PC.t('users.edit.title')), PC.esc(PC.roleLabel(u.role))) +
    '<form id="userEditForm" data-uid="' + PC.esc(uid) + '" novalidate><div class="modal-body">' +
      '<div class="auth-err" id="ue-err"></div>' +
      '<div class="field"><label for="ue-name">' + PC.esc(PC.t('users.f.name')) + '</label>' +
        '<input class="inp" id="ue-name" autocomplete="off" value="' + PC.esc(u.name) + '"></div>' +
      '<div class="field"><label for="ue-email">' + PC.esc(PC.t('users.f.email')) + '</label>' +
        '<input class="inp" id="ue-email" dir="ltr" value="' + PC.esc(u.email) + '" disabled style="opacity:.65;cursor:not-allowed">' +
        '<div class="hint">' + PC.esc(PC.t('users.edit.hint')) + '</div></div>' +
      '<div class="field"><div class="hint">' + PC.esc(PC.t('users.edit.note')) + '</div></div>' +
    '</div>' +
    '<div class="modal-foot"><button type="submit" class="btn btn-primary" id="ue-btn">' + icon('check') + PC.esc(PC.t('common.save')) + '</button>' +
    '<div class="spacer"></div><button type="button" class="btn btn-ghost" data-act="close-modal">' + PC.esc(PC.t('common.cancel')) + '</button></div></form>');
  setTimeout(function () { var n = PC.el('ue-name'); if (n) { n.focus(); n.select(); } }, 40);
}
function openAddUser(s) {
  var roles = PC.ROLES.map(function (r) {
    return '<option value="' + r + '"' + (r === 'employee' ? ' selected' : '') + '>' + PC.esc(PC.roleLabel(r)) + '</option>';
  }).join('');
  openModal(modalHead(PC.esc(PC.t('users.new.title')), PC.esc(PC.t('users.new.sub'))) +
    '<form id="userForm" novalidate><div class="modal-body">' +
      '<div class="auth-err" id="u-err"></div>' +
      '<div class="field"><label for="u-name">' + PC.esc(PC.t('users.f.name')) + '</label>' +
        '<input class="inp" id="u-name" autocomplete="off"></div>' +
      '<div class="field"><label for="u-email">' + PC.esc(PC.t('users.f.email')) + '</label>' +
        '<input class="inp" id="u-email" type="email" dir="ltr" autocomplete="off" placeholder="' + PC.esc(PC.t('users.emailPh')) + '"></div>' +
      '<div class="field"><label for="u-pass">' + PC.esc(PC.t('users.f.password')) + '</label>' +
        '<input class="inp" id="u-pass" type="text" dir="ltr" autocomplete="new-password" placeholder="' + PC.esc(PC.t('users.passPh')) + '">' +
        '<div class="hint">' + PC.esc(PC.t('users.new.hint')) + '</div></div>' +
      '<div class="field"><label for="u-role">' + PC.esc(PC.t('users.f.role')) + '</label>' +
        '<select class="inp" id="u-role">' + roles + '</select></div>' +
    '</div>' +
    '<div class="modal-foot"><button type="submit" class="btn btn-primary" id="u-btn">' + icon('plus') + PC.esc(PC.t('users.create')) + '</button>' +
    '<div class="spacer"></div><button type="button" class="btn btn-ghost" data-act="close-modal">' + PC.esc(PC.t('common.cancel')) + '</button></div></form>');
  setTimeout(function () { var n = PC.el('u-name'); if (n) n.focus(); }, 40);
}
function toast(msg, kind) {
  var d = document.createElement('div');
  d.className = 'toast ' + (kind === 'ok' ? 'ok' : (kind === 'err' ? 'err' : ''));
  d.innerHTML = (kind === 'ok' ? icon('check') : (kind === 'err' ? icon('x') : icon('clock'))) + '<span>' + PC.esc(msg) + '</span>';
  PC.el('toasts').appendChild(d);
  setTimeout(function () {
    d.style.transition = 'opacity .3s'; d.style.opacity = '0';
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 320);
  }, 3400);
}
PC.toast = toast;

/* ======================= print ======================= */
function printHTML(html) {
  var pa = PC.el('printArea');
  pa.setAttribute('dir', PC.dir());
  pa.setAttribute('lang', PC.lang === 'ar' ? 'ar' : 'en');
  pa.innerHTML = html;
  var imgs = pa.querySelectorAll('img'), left = imgs.length, fired = false;
  function go() { if (fired) return; fired = true; window.print(); }
  if (!left) { go(); return; }
  Array.prototype.forEach.call(imgs, function (im) {
    if (im.complete) { if (--left <= 0) go(); return; }
    im.onload = im.onerror = function () { if (--left <= 0) go(); };
  });
  setTimeout(go, 1500);
}
(function () {
  var el = document.createElement('style');
  el.textContent = '@media print{.pv-brand{display:flex;align-items:center;gap:14px}.pv-logo{height:62px;width:auto;display:block;-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
  document.head.appendChild(el);
})();
function printVoucher(s, id) {
  var r = s.requests.filter(function (x) { return x.id === id; })[0];
  if (!r) return;
  var accApprove = null, finApprove = null;
  (r.history || []).forEach(function (h) {
    if (h.role === 'accounts' && h.action === 'approve') accApprove = h;
    if (h.role === 'finance' && h.action === 'approve') finApprove = h;
  });
  var rows = [
    [PC.t('p.number'), '<span class="num">' + PC.esc(r.number) + '</span>'],
    [PC.t('p.date'), PC.fmtDateTime(r.createdAt)],
    [PC.t('p.type'), PC.typeLabel(r.type)],
    [PC.t('p.payee'), PC.esc(r.customerName)],
    [PC.accLabel(r.type), '<span class="num">' + PC.esc(r.customerAccount) + '</span>'],
    [PC.t('p.amount'), '<b>' + moneyOf(r.amount, s) + '</b>'],
    [PC.t('p.status'), PC.statusLabel(r.status)]
  ];
  if (r.type === 'check' && r.checkDate) rows.push([PC.t('p.checkDate'), PC.fmtDate(r.checkDate)]);
  rows.push([PC.t('p.accApproval'), accApprove ? PC.esc(accApprove.by || '') + ' — ' + PC.fmtDateTime(accApprove.at) : '—']);
  rows.push([PC.t('p.finApproval'), finApprove ? PC.esc(finApprove.by || '') + ' — ' + PC.fmtDateTime(finApprove.at) : '—']);
  var html = '<div class="pv"><div class="pv-head"><div class="pv-brand"><img class="pv-logo" src="' + LOGO_LIGHT_URI + '" alt=""><div><h1>' + PC.esc(hotelName(s)) + '</h1>' +
    '<div class="sub">' + PC.esc(PC.t('p.voucher.' + (PC.TYPE[r.type] ? r.type : 'petty'))) + '</div></div></div>' +
    '<div class="no">' + PC.esc(PC.t('p.number')) + ': <span class="num">' + PC.esc(r.number) + '</span><br>' + PC.esc(PC.t('p.date')) + ': ' + PC.fmtDateTime(r.createdAt) + '</div></div>' +
    '<table><tbody>' + rows.map(function (x) { return '<tr><th>' + PC.esc(x[0]) + '</th><td>' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>' +
    '<div class="words"><b>' + PC.esc(PC.t('p.reason')) + ':</b> ' + PC.esc(r.reason) + '</div>' +
    '<div class="words">' + PC.esc(PC.tafqeet(r.amount)) + '</div>' +
    '<div class="sign"><div>' + PC.esc(PC.t('p.signGM')) + '</div><div>' + PC.esc(PC.t('p.signFinance')) + '</div><div>' + PC.esc(PC.t('p.signEmployee')) + '</div><div>' + PC.esc(PC.t('p.signPayee')) + '</div></div>' +
    '<div class="pv-foot">' + PC.esc(PC.t('p.printedFrom')) + ' — ' + PC.fmtDateTime(new Date().toISOString()) + '</div></div>';
  closeModal();
  printHTML(html);
}
function printReport(s) {
  var list = repList(s);
  var total = 0, petty = 0, check = 0, transfer = 0;
  list.forEach(function (r) {
    var a = PC.num(r.amount); total += a;
    if (r.type === 'check') check += a; else if (r.type === 'transfer') transfer += a; else petty += a;
  });
  var label = PC.dayRangeLabel(repRange(s).from, repRange(s).to);
  var rows = list.map(function (r) {
    return '<tr><td>' + PC.esc(r.number) + '</td><td>' + PC.esc(PC.typeLabel(r.type)) + '</td><td>' + PC.esc(r.customerName) + '</td><td>' + PC.money(r.amount) + '</td><td>' + PC.esc(PC.statusLabel(r.status)) + '</td><td>' + PC.fmtDate(r.createdAt) + '</td></tr>';
  }).join('');
  printHTML('<div class="pv"><div class="pv-head"><div class="pv-brand"><img class="pv-logo" src="' + LOGO_LIGHT_URI + '" alt=""><div><h1>' + PC.esc(hotelName(s)) + '</h1><div class="sub">' + PC.esc(PC.t('p.report.title')) + '</div></div></div>' +
    '<div class="no">' + PC.esc(PC.t('p.period')) + ': <span dir="ltr">' + PC.esc(label) + '</span><br>' + PC.esc(PC.t('p.printedAt')) + ': ' + PC.fmtDateTime(new Date().toISOString()) + '</div></div>' +
    '<table><tbody>' +
      '<tr><th>' + PC.esc(PC.t('p.requests')) + '</th><td>' + list.length + '</td></tr>' +
      '<tr><th>' + PC.esc(PC.t('p.total')) + '</th><td><b>' + moneyOf(total, s) + '</b></td></tr>' +
      '<tr><th>' + PC.esc(PC.t('p.petty')) + '</th><td>' + moneyOf(petty, s) + '</td></tr>' +
      '<tr><th>' + PC.esc(PC.t('p.checks')) + '</th><td>' + moneyOf(check, s) + '</td></tr>' +
      '<tr><th>' + PC.esc(PC.t('p.transfer')) + '</th><td>' + moneyOf(transfer, s) + '</td></tr>' +
    '</tbody></table>' +
    '<table style="margin-top:14px"><thead><tr><th style="width:auto">' + PC.esc(PC.t('rep.col.number')) + '</th><th style="width:auto">' + PC.esc(PC.t('rep.col.type')) + '</th><th style="width:auto">' + PC.esc(PC.t('rep.col.payee')) + '</th><th style="width:auto">' + PC.esc(PC.t('rep.col.amount')) + '</th><th style="width:auto">' + PC.esc(PC.t('rep.col.status')) + '</th><th style="width:auto">' + PC.esc(PC.t('rep.col.date')) + '</th></tr></thead><tbody>' +
    (rows || '<tr><td colspan="6">' + PC.esc(PC.t('p.none')) + '</td></tr>') + '</tbody></table>' +
    '<div class="pv-foot">' + PC.esc(PC.t('p.printedFrom')) + '</div></div>');
}

/* ======================= events ======================= */
document.addEventListener('click', function (e) {
  var t = e.target.closest ? e.target.closest('[data-act]') : null;
  if (!t) return;
  var act = t.getAttribute('data-act');
  var id = t.getAttribute('data-id');
  var s = cur.state, a = cur.actions;

  if (act === 'lang') { a.setLang(PC.lang === 'ar' ? 'en' : 'ar'); return; }
  if (act === 'theme') { a.setTheme(PC.theme === 'dark' ? 'light' : 'dark'); return; }
  if (act === 'role') { a.switchRole(t.getAttribute('data-role')); return; }
  if (act === 'page') {
    s.ui.page = t.getAttribute('data-page');
    s.ui.editId = null;
    PC.render(s, a);
    if (s.ui.page === 'users') a.loadUsers();
    window.scrollTo(0, 0);
    return;
  }
  if (act === 'filter') { s.ui.filter = t.getAttribute('data-filter'); PC.render(s, a); return; }
  if (act === 'open') { openDetail(s, id); return; }
  if (act === 'edit') { s.ui.editId = id; s.ui.page = 'new'; PC.render(s, a); window.scrollTo(0, 0); return; }
  if (act === 'decide') { openDecide(s, id, t.getAttribute('data-do')); return; }
  if (act === 'do-decide') {
    var need = t.getAttribute('data-need') === '1';
    var noteEl = PC.el('d-note');
    var note = noteEl ? noteEl.value.trim() : '';
    if (need && !note) { toggleErr('fld-note', true); return; }
    var action = t.getAttribute('data-do');
    t.disabled = true;
    Promise.resolve(a.decide(id, action, note)).then(function () {
      closeModal();
      var msg = action === 'approve'
        ? (roleOf(s) === 'accounts' ? PC.t('t.approved.accounts') : PC.t('t.approved.finance'))
        : (action === 'return' ? PC.t('t.returned') : PC.t('t.rejected'));
      toast(msg, action === 'reject' ? 'err' : 'ok');
    }).catch(function (err) {
      t.disabled = false;
      toast((err && err.message) ? err.message : PC.t('t.actionErr'), 'err');
    });
    return;
  }
  if (act === 'cancel-req') {
    if (!window.confirm(PC.t('req.cancel.confirm'))) return;
    t.disabled = true;
    Promise.resolve(a.decide(id, 'cancel', '')).then(function () {
      closeModal(); toast(PC.t('t.cancelled'), 'ok');
    }).catch(function (err) {
      t.disabled = false;
      toast((err && err.message) ? err.message : PC.t('t.actionErr'), 'err');
    });
    return;
  }
  if (act === 'disburse') { openDisburse(s, id); return; }
  if (act === 'do-disburse') {
    t.disabled = true;
    Promise.resolve(a.disburse(id)).then(function () {
      closeModal(); toast(PC.t('t.disbursed'), 'ok');
    }).catch(function (err) {
      t.disabled = false;
      toast((err && err.message) ? err.message : PC.t('t.actionErr'), 'err');
    });
    return;
  }
  if (act === 'close-modal') {
    if (t.classList.contains('modal-backdrop') && e.target.closest('.modal')) return;
    closeModal(); return;
  }
  if (act === 'cancel-form') { s.ui.editId = null; s.ui.page = 'requests'; PC.render(s, a); return; }
  if (act === 'print-req') { printVoucher(s, id); return; }
  if (act === 'print-report') { printReport(s); return; }
  if (act === 'export') { a.exportData(); return; }
  if (act === 'reset-demo') {
    if (!confirm(PC.t('set.resetConfirm'))) return;
    a.resetDemo(); return;
  }
  if (act === 'pw-open') { um.open = false; var mm = document.querySelector('.um-menu'); if (mm) mm.classList.remove('on'); openChangePw(); return; }
  if (act === 'pw-save') { savePw(); return; }
  if (act === 'signout') { a.signOut(); return; }
  if (act === 'reload') { location.reload(); return; }
  if (act === 'forgot') {
    var fb = PC.el('li-err');
    fb.textContent = PC.t('login.forgotInfo'); fb.classList.remove('on'); fb.classList.add('good');
    return;
  }
  if (act === 'user-add') { openAddUser(s); return; }
  if (act === 'user-edit') { openEditUser(s, t.getAttribute('data-uid')); return; }
  if (act === 'user-toggle') {
    var uid = t.getAttribute('data-uid');
    var on = t.getAttribute('data-on') === '1';
    var uname = t.getAttribute('data-name') || '';
    if (!on && !confirm(PC.t('users.confirmDisable', { n: uname }))) return;
    t.disabled = true;
    Promise.resolve(a.setUserActive(uid, on)).then(function () {
      toast(on ? PC.t('t.userOn') : PC.t('t.userOff'), 'ok');
    }).catch(function (err) {
      t.disabled = false;
      toast((err && err.message) ? err.message : PC.t('users.err'), 'err');
    });
    return;
  }
  if (act === 'user-reset') { openAdminReset(s, t.getAttribute('data-uid')); return; }
  if (act === 'ar-save') { saveAdminReset(s, t.getAttribute('data-uid')); return; }
});

document.addEventListener('input', function (e) {
  if (e.target && e.target.id === 'searchBox') {
    var s = cur.state;
    s.ui.q = e.target.value;
    var pos = e.target.selectionStart;
    PC.render(s, cur.actions);
    var b = PC.el('searchBox');
    if (b) { b.focus(); try { b.setSelectionRange(pos, pos); } catch (err) {} }
  }
});

document.addEventListener('change', function (e) {
  var s = cur.state, a = cur.actions;
  if (!s) return;
  if (e.target && (e.target.id === 'repFrom' || e.target.id === 'repTo')) {
    var v = e.target.value;
    if (v) { if (e.target.id === 'repFrom') { s.ui.repFrom = v; } else { s.ui.repTo = v; } }
    PC.render(s, a);
    return;
  }
  if (e.target && e.target.classList && e.target.classList.contains('role-sel')) {
    var uid = e.target.getAttribute('data-uid');
    var role = e.target.value;
    e.target.disabled = true;
    Promise.resolve(a.updateUserRole(uid, role)).then(function () {
      toast(PC.t('t.userRole'), 'ok');
    }).catch(function (err) {
      e.target.disabled = false;
      toast((err && err.message) ? err.message : PC.t('users.err'), 'err');
      PC.render(s, a);
    });
  }
});

document.addEventListener('submit', function (e) {
  var s = cur.state, a = cur.actions;
  if (!s || !e.target) return;
  if (e.target.id === 'settingsForm') {
    e.preventDefault();
    var hotel = (PC.el('s-hotel').value || '').trim() || PC.t('app.subtitle');
    var hotelEn = (PC.el('s-hotel-en').value || '').trim();
    var currency = (PC.el('s-currency').value || '').trim() || 'ج.م';
    var currencyEn = (PC.el('s-currency-en').value || '').trim() || 'EGP';
    Promise.resolve(a.saveSettings({ hotel: hotel, hotelEn: hotelEn, currency: currency, currencyEn: currencyEn }))
      .then(function () { toast(PC.t('set.saved'), 'ok'); })
      .catch(function (err) { toast((err && err.message) ? err.message : PC.t('t.settingsErr'), 'err'); });
    return;
  }
  if (e.target.id === 'userEditForm') {
    e.preventDefault();
    var euid = e.target.getAttribute('data-uid');
    var nm = (PC.el('ue-name').value || '').trim();
    var eb = PC.el('ue-err'), ebtn = PC.el('ue-btn');
    eb.classList.remove('on');
    if (!nm) { eb.textContent = PC.t('err.needName'); eb.classList.add('on'); return; }
    ebtn.disabled = true;
    var done = function () {
      closeModal(); toast(PC.t('users.edit.saved'), 'ok');
      if (s.mode === 'demo') { (s.users || []).forEach(function (u) { if (u.uid === euid) u.name = nm; }); PC.render(s, a); }
      else a.loadUsers();
    };
    var p = (s.mode === 'demo') ? Promise.resolve() : firebase.firestore().collection('users').doc(euid).update({ name: nm });
    p.then(done).catch(function (err) {
      ebtn.disabled = false;
      eb.textContent = (err && err.message) ? err.message : PC.t('users.err'); eb.classList.add('on');
    });
    return;
  }
  if (e.target.id === 'userForm') {
    e.preventDefault();
    var btn = PC.el('u-btn');
    var errBox = PC.el('u-err');
    var data = {
      name: (PC.el('u-name').value || '').trim(),
      email: (PC.el('u-email').value || '').trim(),
      password: PC.el('u-pass').value || '',
      role: PC.el('u-role').value || 'employee'
    };
    errBox.classList.remove('on');
    if (!data.name || !data.email) { errBox.textContent = PC.t('err.needName'); errBox.classList.add('on'); return; }
    if (data.password.length < 6) { errBox.textContent = PC.t('err.weakPassword'); errBox.classList.add('on'); return; }
    btn.disabled = true;
    Promise.resolve(a.createUser(data)).then(function () {
      closeModal();
      toast(PC.t('t.userCreated'), 'ok');
    }).catch(function (err) {
      btn.disabled = false;
      errBox.textContent = (err && err.message) ? err.message : PC.t('users.err');
      errBox.classList.add('on');
    });
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && PC.el('modalRoot') && PC.el('modalRoot').classList.contains('open')) closeModal();
});
})();
