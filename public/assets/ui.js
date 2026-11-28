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
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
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
/* الشعار: assets/logo.png (فاتح) و assets/logo-dark.png (للوضع الليلي)، وإلا الأيقونة الافتراضية */
function logoHTML() {
  return '<span class="logo">' +
    '<img src="assets/logo.png" alt="" class="logo-img logo-lt">' +
    '<img src="assets/logo-dark.png" alt="" class="logo-img logo-dk">' +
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
    '<h2>' + PC.esc(PC.t('login.title')) + '</h2>' +
    '<p class="sub">' + PC.esc(PC.t('login.sub')) + '</p>' +
    '<div class="auth-err" id="li-err"></div>' +
    '<form id="loginForm" novalidate>' +
      '<div class="field"><label for="li-email">' + PC.esc(PC.t('login.email')) + '</label>' +
        '<input class="inp" id="li-email" type="email" autocomplete="username" dir="ltr" placeholder="name@hotel.com"></div>' +
      '<div class="field"><label for="li-pass">' + PC.esc(PC.t('login.password')) + '</label>' +
        '<input class="inp" id="li-pass" type="password" autocomplete="current-password" dir="ltr" placeholder="********"></div>' +
      '<button class="btn btn-primary" type="submit" id="li-btn">' + icon('check') + PC.esc(PC.t('login.submit')) + '</button>' +
    '</form>' +
    '<div class="auth-links"><button type="button" class="link-btn" data-act="forgot">' + PC.esc(PC.t('login.forgot')) + '</button></div>' +
    '<div class="auth-note">' + PC.esc(PC.t('login.note')) + '</div>' +
  '</div></div>';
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
    Promise.resolve(cur.actions.signIn(email, pass)).catch(function (err) {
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
      }).join('') + '</div></div>';
  } else {
    var name = (s.session && s.session.name) || '';
    var initial = name.trim().charAt(0) || '?';
    who = '<div class="roles"><div class="user-chip"><span class="av">' + PC.esc(initial) + '</span>' +
      '<span><span class="un">' + PC.esc(name) + '</span><br><span class="ur">' + PC.esc(PC.roleLabel(role)) + '</span></span></div>' +
      '<button class="link-btn" data-act="signout">' + PC.esc(PC.t('common.signout')) + '</button></div>';
  }
  return '<header class="topbar"><div class="topbar-in">' +
    '<div class="brand">' + logoHTML() + '<div>' +
      '<h1>' + PC.esc(hotelName(s)) + '</h1><p>' + PC.esc(PC.t('app.subtitle')) + '</p></div></div>' +
    '<div class="head-right">' + ctrls + who + '</div></div></header>';
}
function pendingCount(s, role) {
  if (role === 'accounts') return s.requests.filter(function (r) { return r.status === 'pending_accounts'; }).length;
  if (role === 'finance') return s.requests.filter(function (r) { return r.status === 'pending_finance'; }).length;
  if (role === 'admin') return 0;
  return s.requests.filter(function (r) { return r.status === 'returned' || r.status === 'approved'; }).length;
}
function tabs(s, role) {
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
    ? ['home', 'requests', 'new', 'reports', 'settings']
    : (role === 'admin' ? ['home', 'requests', 'new', 'users', 'reports', 'settings'] : ['home', 'requests', 'reports', 'settings']);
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
  if (f === 'returned') return r.status === 'returned';
  if (f === 'accounts_pending') return r.status === 'pending_accounts';
  if (f === 'finance_pending') return r.status === 'pending_finance';
  return true;
}
function chipsFor(role, list) {
  function c(f, label) { return { f: f, label: label, n: list.filter(function (r) { return matchFilter(r, f); }).length }; }
  if (role === 'employee') {
    return [c('all', PC.t('chip.all')), c('action', PC.t('chip.action')), c('pending', PC.t('chip.pending')),
      c('approved', PC.t('chip.approved')), c('rejected', PC.t('chip.rejected')), c('disbursed', PC.t('chip.disbursed'))];
  }
  if (role === 'accounts') {
    return [c('accounts_pending', PC.t('chip.accounts')), c('all', PC.t('chip.all')), c('returned', PC.t('chip.returned')),
      c('approved', PC.t('chip.approved')), c('rejected', PC.t('chip.rejected'))];
  }
  if (role === 'finance') {
    return [c('finance_pending', PC.t('chip.finance')), c('all', PC.t('chip.all')), c('approved', PC.t('chip.approved')), c('rejected', PC.t('chip.rejected'))];
  }
  return [c('all', PC.t('chip.all')), c('pending', PC.t('chip.pending')), c('approved', PC.t('chip.approved')),
    c('rejected', PC.t('chip.rejected')), c('disbursed', PC.t('chip.disbursed'))];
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
      '<div class="req-who">' + PC.esc(r.customerName) + ' <span>· ' + PC.esc(r.customerAccount) + '</span></div>' +
    '</div>' +
    '<div class="req-why">' + PC.esc(r.reason) + '</div>' + noteHTML +
    '<div class="req-foot"><span class="req-meta">' + icon('clock') + PC.fmtDate(r.createdAt) + '</span>' +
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
      '</div>' +
    '</div>' +
    '<div class="form-grid">' +
      '<div class="field" id="fld-name"><label for="f-name">' + PC.esc(PC.t('form.beneficiary')) + ' <span class="req-star">*</span></label>' +
        '<input class="inp" id="f-name" autocomplete="off" placeholder="' + PC.esc(PC.t('form.beneficiary.ph')) + '" value="' + PC.esc(d.customerName) + '">' +
        '<div class="ac-list" id="ac-list" hidden></div>' +
        '<div class="hint">' + PC.esc(PC.t('form.acHint')) + '</div>' +
        '<div class="err-msg">' + PC.esc(PC.t('form.err.name')) + '</div></div>' +
      '<div class="field" id="fld-account"><label for="f-account">' + PC.esc(PC.t('form.account')) + ' <span class="req-star">*</span></label>' +
        '<input class="inp" id="f-account" autocomplete="off" placeholder="' + PC.esc(PC.t('form.account.ph')) + '" value="' + PC.esc(d.customerAccount) + '">' +
        '<div class="hint">' + PC.esc(PC.t('form.account.hint')) + '</div>' +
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
    PC.el('f-account').value = c.account || '';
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
  var need = all.filter(queueTest(role));
  var ready = all.filter(function (r) { return r.status === 'approved'; });
  var total = all.reduce(function (x, r) { return x + PC.num(r.amount); }, 0);
  var readyTotal = ready.reduce(function (x, r) { return x + PC.num(r.amount); }, 0);
  function kpi(ico, cls, label, val, sub) {
    return '<div class="kpi"><div class="k-top"><span class="k-ico ' + cls + '">' + ico + '</span>' + PC.esc(label) + '</div>' +
      '<div class="k-val num">' + val + '</div><div class="k-sub">' + sub + '</div></div>';
  }
  var canNew = (role === 'employee' || role === 'admin');
  var newBtn = canNew ? '<button class="btn btn-primary" data-act="page" data-page="new">' + icon('plus') + PC.esc(PC.t('tab.newRequest')) + '</button>' : '';
  var head = '<div class="page-head"><div><h2>' + PC.esc(PC.t('tab.home')) + '</h2><p>' + PC.esc(PC.t('home.sub')) + '</p></div>' +
    '<div class="spacer"></div>' + newBtn + '</div>';
  if (!all.length) {
    return head + '<div class="card pad"><div class="empty"><div class="ico">' + icon('inbox') + '</div>' +
      '<h3>' + PC.esc(PC.t('req.empty.employee.title')) + '</h3><p>' + PC.esc(PC.t('home.empty')) + '</p>' + newBtn + '</div></div>';
  }
  var kpis = '<div class="kpis">' +
    kpi(icon('doc'), 'k-brand', PC.t('home.kpi.total'), all.length, PC.esc(PC.t('home.kpi.count.sub'))) +
    kpi(icon('clock'), 'k-amber', PC.t('home.kpi.need'), need.length, PC.esc(PC.t('home.kpi.need.sub'))) +
    kpi(icon('check'), 'k-teal', PC.t('home.kpi.ready'), ready.length, moneyOf(readyTotal, s)) +
    kpi(icon('wallet'), 'k-indigo', PC.t('home.kpi.amount'), '<span style="font-size:20px">' + PC.money(total) + '</span>', PC.esc(PC.currency(s.settings))) +
    '</div>';
  var queueCard = '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('home.queue')) + '</div>' +
    (need.length ? need.slice(0, 5).map(function (r) { return dashRow(s, r); }).join('')
      : '<div class="muted-note">' + PC.esc(PC.t('home.none.queue')) + '</div>') + '</div>';
  var recentCard = '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('home.recent')) + '</div>' +
    all.slice(0, 6).map(function (r) { return dashRow(s, r); }).join('') +
    '<div style="margin-top:14px"><button class="btn btn-ghost" data-act="page" data-page="requests">' + PC.esc(PC.t('home.viewAll')) + '</button></div></div>';
  return head + kpis + '<div class="dash-grid">' + queueCard + recentCard + '</div>';
}

/* ======================= page: reports ======================= */
function monthSelect(s) {
  var set = {};
  s.requests.forEach(function (r) { set[PC.monthKeyOf(r.createdAt)] = 1; });
  set[PC.monthKey(new Date())] = 1;
  var keys = Object.keys(set).sort().reverse();
  return '<select class="inp month-sel num" id="repMonth">' +
    '<option value="all"' + (s.ui.repAll ? ' selected' : '') + '>' + PC.esc(PC.t('rep.allPeriods')) + '</option>' +
    keys.map(function (k) {
      return '<option value="' + k + '"' + (!s.ui.repAll && s.ui.repMonth === k ? ' selected' : '') + '>' + PC.esc(PC.fmtMonth(k)) + '</option>';
    }).join('') + '</select>';
}
function pageReports(s) {
  var list = s.requests.filter(function (r) { return s.ui.repAll || PC.monthKeyOf(r.createdAt) === s.ui.repMonth; })
    .sort(function (a, b) { return PC.time(b.createdAt) - PC.time(a.createdAt); });
  var total = 0, tp = { petty: { c: 0, s: 0 }, check: { c: 0, s: 0 } }, byStatus = {};
  list.forEach(function (r) {
    var a = PC.num(r.amount); total += a;
    if (!tp[r.type]) tp[r.type] = { c: 0, s: 0 };
    tp[r.type].c++; tp[r.type].s += a;
    if (!byStatus[r.status]) byStatus[r.status] = { c: 0, s: 0 };
    byStatus[r.status].c++; byStatus[r.status].s += a;
  });
  var periodLabel = s.ui.repAll ? PC.t('rep.allPeriods') : PC.fmtRange(s.ui.repMonth);
  var pettyPct = total > 0 ? Math.round(tp.petty.s / total * 100) : 0;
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
  return '<div class="page-head"><div><h2>' + PC.esc(PC.t('rep.title')) + '</h2><p>' + PC.esc(PC.t('rep.sub')) + '</p></div>' +
    '<div class="spacer"></div><button class="btn btn-ghost" data-act="print-report">' + icon('print') + PC.esc(PC.t('rep.print')) + '</button></div>' +
    '<div class="card pad" style="margin-bottom:16px"><div class="rep-tools">' +
      '<label class="rep-lbl">' + PC.esc(PC.t('rep.month')) + '</label>' + monthSelect(s) +
      '<span class="rep-period">' + PC.esc(PC.t('rep.period')) + '<b>' + PC.esc(periodLabel) + '</b></span>' +
    '</div></div>' +
    '<div class="kpis">' +
      kpi(icon('doc'), 'k-brand', PC.t('rep.kpi.count'), list.length, PC.esc(PC.t('rep.kpi.count.sub'))) +
      kpi(icon('wallet'), 'k-indigo', PC.t('rep.kpi.total'), '<span style="font-size:20px">' + PC.money(total) + '</span>', PC.esc(PC.currency(s.settings)) + ' — ' + PC.esc(PC.t('rep.kpi.total.sub'))) +
      kpi(icon('coins'), 'k-teal', PC.t('rep.kpi.petty'), tp.petty.c, moneyOf(tp.petty.s, s)) +
      kpi(icon('doc'), 'k-amber', PC.t('rep.kpi.check'), tp.check.c, moneyOf(tp.check.s, s)) +
    '</div>' +
    '<div class="grid-2" style="margin-bottom:16px">' +
      '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('rep.byStatus')) + '</div>' +
        (list.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + PC.esc(PC.t('rep.col.status')) + '</th><th>' + PC.esc(PC.t('rep.col.count')) + '</th><th>' + PC.esc(PC.t('rep.col.total')) + '</th></tr></thead><tbody>' + statusRows +
          '</tbody><tfoot><tr><td>' + PC.esc(PC.t('rep.total')) + '</td><td class="num">' + list.length + '</td><td class="num">' + moneyOf(total, s) + '</td></tr></tfoot></table></div>'
          : '<div class="muted-note">' + PC.esc(PC.t('rep.none')) + '</div>') +
      '</div>' +
      '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('rep.split')) + '</div>' +
        '<div class="split-bar"><i style="width:' + (total ? pettyPct : 50) + '%;background:linear-gradient(90deg,#12806d,#1fa88f)"></i>' +
        '<i style="width:' + (total ? 100 - pettyPct : 50) + '%;background:linear-gradient(90deg,#4a55c7,#6f7ae8)"></i></div>' +
        '<div class="legend" style="margin-bottom:16px">' +
          '<span><i style="background:#1fa88f"></i>' + PC.esc(PC.t('rep.kpi.petty')) + ' ' + (total ? pettyPct : 0) + '%</span>' +
          '<span><i style="background:#6f7ae8"></i>' + PC.esc(PC.t('rep.kpi.check')) + ' ' + (total ? 100 - pettyPct : 0) + '%</span>' +
        '</div>' +
        '<table class="tbl"><tbody>' +
          '<tr><td>' + PC.esc(PC.t('rep.pettyCount')) + '</td><td class="num strong end">' + tp.petty.c + '</td></tr>' +
          '<tr><td>' + PC.esc(PC.t('rep.pettyTotal')) + '</td><td class="num strong end">' + moneyOf(tp.petty.s, s) + '</td></tr>' +
          '<tr><td>' + PC.esc(PC.t('rep.checkCount')) + '</td><td class="num strong end">' + tp.check.c + '</td></tr>' +
          '<tr><td>' + PC.esc(PC.t('rep.checkTotal')) + '</td><td class="num strong end">' + moneyOf(tp.check.s, s) + '</td></tr>' +
        '</tbody></table>' +
      '</div>' +
    '</div>' +
    '<div class="card pad"><div class="section-title"><span class="bar"></span>' + PC.esc(PC.t('rep.details')) + ' ' + PC.esc(periodLabel) + '</div>' +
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
            (self ? '<span class="muted-note sm">' + PC.esc(PC.t('users.you')) + '</span>' :
              '<button type="button" class="btn btn-xs ' + (u.active === false ? 'btn-ok' : 'btn-ghost') + '" data-act="user-toggle" data-uid="' + PC.esc(u.uid) + '" data-on="' + (u.active === false ? '1' : '0') + '" data-name="' + PC.esc(u.name) + '">' +
                PC.esc(u.active === false ? PC.t('users.enable') : PC.t('users.disable')) + '</button>' +
              '<button type="button" class="btn btn-xs btn-ghost" data-act="user-reset" data-email="' + PC.esc(u.email) + '">' + icon('key') + PC.esc(PC.t('users.reset')) + '</button>') +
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
    [PC.t('m.account'), PC.esc(r.customerAccount), 'num'],
    [PC.t('m.type'), PC.esc(PC.typeLabel(r.type)), ''],
    [PC.t('m.date'), PC.fmtDate(r.createdAt), '']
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
  window.print();
}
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
    [PC.t('p.date'), PC.fmtDate(r.createdAt)],
    [PC.t('p.type'), PC.typeLabel(r.type)],
    [PC.t('p.payee'), PC.esc(r.customerName)],
    [PC.t('p.account'), '<span class="num">' + PC.esc(r.customerAccount) + '</span>'],
    [PC.t('p.amount'), '<b>' + moneyOf(r.amount, s) + '</b>'],
    [PC.t('p.status'), PC.statusLabel(r.status)]
  ];
  if (r.type === 'check' && r.checkDate) rows.push([PC.t('p.checkDate'), PC.fmtDate(r.checkDate)]);
  rows.push([PC.t('p.accApproval'), accApprove ? PC.esc(accApprove.by || '') + ' — ' + PC.fmtDate(accApprove.at) : '—']);
  rows.push([PC.t('p.finApproval'), finApprove ? PC.esc(finApprove.by || '') + ' — ' + PC.fmtDate(finApprove.at) : '—']);
  var html = '<div class="pv"><div class="pv-head"><div><h1>' + PC.esc(hotelName(s)) + '</h1>' +
    '<div class="sub">' + PC.esc(r.type === 'check' ? PC.t('p.voucher.check') : PC.t('p.voucher.petty')) + '</div></div>' +
    '<div class="no">' + PC.esc(PC.t('p.number')) + ': <span class="num">' + PC.esc(r.number) + '</span><br>' + PC.esc(PC.t('p.date')) + ': ' + PC.fmtDate(r.createdAt) + '</div></div>' +
    '<table><tbody>' + rows.map(function (x) { return '<tr><th>' + PC.esc(x[0]) + '</th><td>' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>' +
    '<div class="words"><b>' + PC.esc(PC.t('p.reason')) + ':</b> ' + PC.esc(r.reason) + '</div>' +
    '<div class="words">' + PC.esc(PC.tafqeet(r.amount)) + '</div>' +
    '<div class="sign"><div>' + PC.esc(PC.t('p.signEmployee')) + '</div><div>' + PC.esc(PC.t('p.signAccounts')) + '</div><div>' + PC.esc(PC.t('p.signFinance')) + '</div><div>' + PC.esc(PC.t('p.signPayee')) + '</div></div>' +
    '<div class="pv-foot">' + PC.esc(PC.t('p.printedFrom')) + ' — ' + PC.fmtDate(new Date().toISOString()) + '</div></div>';
  closeModal();
  printHTML(html);
}
function printReport(s) {
  var list = s.requests.filter(function (r) { return s.ui.repAll || PC.monthKeyOf(r.createdAt) === s.ui.repMonth; })
    .sort(function (a, b) { return PC.time(b.createdAt) - PC.time(a.createdAt); });
  var total = 0, petty = 0, check = 0;
  list.forEach(function (r) { var a = PC.num(r.amount); total += a; if (r.type === 'check') check += a; else petty += a; });
  var label = s.ui.repAll ? PC.t('p.allPeriods') : PC.fmtRange(s.ui.repMonth);
  var rows = list.map(function (r) {
    return '<tr><td>' + PC.esc(r.number) + '</td><td>' + PC.esc(PC.typeLabel(r.type)) + '</td><td>' + PC.esc(r.customerName) + '</td><td>' + PC.money(r.amount) + '</td><td>' + PC.esc(PC.statusLabel(r.status)) + '</td><td>' + PC.fmtDate(r.createdAt) + '</td></tr>';
  }).join('');
  printHTML('<div class="pv"><div class="pv-head"><div><h1>' + PC.esc(hotelName(s)) + '</h1><div class="sub">' + PC.esc(PC.t('p.report.title')) + '</div></div>' +
    '<div class="no">' + PC.esc(PC.t('p.period')) + ': ' + PC.esc(label) + '<br>' + PC.esc(PC.t('p.printedAt')) + ': ' + PC.fmtDate(new Date().toISOString()) + '</div></div>' +
    '<table><tbody>' +
      '<tr><th>' + PC.esc(PC.t('p.requests')) + '</th><td>' + list.length + '</td></tr>' +
      '<tr><th>' + PC.esc(PC.t('p.total')) + '</th><td><b>' + moneyOf(total, s) + '</b></td></tr>' +
      '<tr><th>' + PC.esc(PC.t('p.petty')) + '</th><td>' + moneyOf(petty, s) + '</td></tr>' +
      '<tr><th>' + PC.esc(PC.t('p.checks')) + '</th><td>' + moneyOf(check, s) + '</td></tr>' +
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
  if (act === 'signout') { a.signOut(); return; }
  if (act === 'reload') { location.reload(); return; }
  if (act === 'forgot') {
    var em = (PC.el('li-email') && PC.el('li-email').value.trim()) || '';
    var box = PC.el('li-err');
    if (!em) { box.textContent = PC.t('login.email'); box.classList.add('on'); PC.el('li-email').focus(); return; }
    Promise.resolve(a.resetPassword(em)).then(function () {
      box.textContent = PC.t('login.resetSent'); box.classList.remove('on'); box.classList.add('good');
    }).catch(function (err) {
      box.textContent = (err && err.message) ? err.message : PC.t('err.generic');
      box.classList.add('on');
    });
    return;
  }
  if (act === 'user-add') { openAddUser(s); return; }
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
  if (act === 'user-reset') {
    var mail = t.getAttribute('data-email') || '';
    t.disabled = true;
    Promise.resolve(a.resetPassword(mail)).then(function () {
      t.disabled = false;
      toast(PC.t('users.resetSent'), 'ok');
    }).catch(function (err) {
      t.disabled = false;
      toast((err && err.message) ? err.message : PC.t('users.err'), 'err');
    });
    return;
  }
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
  if (e.target && e.target.id === 'repMonth') {
    if (e.target.value === 'all') { s.ui.repAll = true; }
    else { s.ui.repAll = false; s.ui.repMonth = e.target.value; }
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
