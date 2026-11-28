/* ============================================================
   نقطة التشغيل: بتختار الوضع (تجريبي أو Firebase)، وتربط الـ store
   بالواجهة، وبتنفّذ الأوامر اللي جاية من الشاشات.
   كمان بتحفظ اختيار اللغة والمظهر (عربي/إنجليزي، نهاري/ليلي)
   لكل مستخدم على حدة، وبتفضل محفوظة بعد إعادة تحميل الصفحة.
   ============================================================ */
(function () {
  'use strict';

  var state = {
    ready: false,
    fatal: null,
    error: null,
    mode: 'demo',
    session: null,
    requests: [],
    customers: [],
    users: null,
    settings: Object.assign({}, PC.DEFAULT_SETTINGS),
    ui: {
      page: 'home',
      filter: 'all',
      q: '',
      repFrom: PC.monthStartISO(),
      repTo: PC.monthEndISO(),
      editId: null
    }
  };

  var store = null;
  var unsubData = null;
  var lastUid = null;

  /* ---------- تفضيلات اللغة والمظهر ---------- */
  function readPref(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writePref(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }
  function userKey(uid, kind) { return 'pc_u_' + uid + '_' + kind; }

  function applyPrefs(uid) {
    var lang = (uid && readPref(userKey(uid, 'lang'))) || readPref('pc_lang') || 'ar';
    var theme = (uid && readPref(userKey(uid, 'theme'))) || readPref('pc_theme') || 'light';
    PC.lang = (lang === 'en') ? 'en' : 'ar';
    PC.theme = (theme === 'dark') ? 'dark' : 'light';
    PC.applyDoc();
  }

  function defaultFilter(role) {
    if (role === 'accounts') return 'accounts_pending';
    if (role === 'finance') return 'finance_pending';
    return 'all';
  }
  function actor() {
    var s = state.session || {};
    return { uid: s.uid || 'anon', name: s.name || 'User', role: (s.role || 'employee') };
  }
  function onDataError(msg) {
    state.error = msg || PC.t('err.loadTitle');
    render();
  }
  function render() { PC.render(state, actions); }

  function onData(snap) {
    state.error = null;
    state.requests = snap.requests || [];
    state.customers = snap.customers || [];
    state.settings = Object.assign({}, PC.DEFAULT_SETTINGS, snap.settings || {});
    render();
  }

  var actions = {
    setLang: function (lang) {
      PC.lang = (lang === 'en') ? 'en' : 'ar';
      writePref('pc_lang', PC.lang);
      if (state.session && state.session.uid) writePref(userKey(state.session.uid, 'lang'), PC.lang);
      PC.applyDoc();
      render();
    },
    setTheme: function (theme) {
      PC.theme = (theme === 'dark') ? 'dark' : 'light';
      writePref('pc_theme', PC.theme);
      if (state.session && state.session.uid) writePref(userKey(state.session.uid, 'theme'), PC.theme);
      PC.applyDoc();
      render();
    },
    switchRole: function (role) {
      if (!store || store.mode !== 'demo') return;
      state.ui.page = 'home';
      state.ui.editId = null;
      state.ui.filter = defaultFilter(role);
      state.users = null;
      store.setRole(role);
    },
    signIn: function (email, password) {
      return store.signIn(email, password);
    },
    signOut: function () {
      return Promise.resolve(store.signOut()).then(function () {
        if (unsubData) { unsubData(); unsubData = null; }
        lastUid = null;
        state.requests = []; state.customers = []; state.users = null; state.session = null;
        state.ui.page = 'requests'; state.ui.editId = null; state.ui.q = '';
        render();
      });
    },
    resetPassword: function (email) {
      return store.resetPassword(email);
    },
    createRequest: function (payload) {
      return Promise.resolve(store.createRequest(payload, actor())).then(function (rec) {
        /* يظهر الطلب فورًا لصاحبه حتى لو تأخر التحديث اللحظي */
        if (rec && rec.id) {
          state.requests = [rec].concat(state.requests.filter(function (r) { return r.id !== rec.id; }));
          render();
        }
        return rec;
      });
    },
    resubmitRequest: function (id, payload) {
      return store.resubmitRequest(id, payload, actor());
    },
    decide: function (id, action, note) {
      return store.decide(id, action, note, actor());
    },
    disburse: function (id) {
      return store.disburse(id, actor());
    },
    saveSettings: function (patch) {
      return store.saveSettings(patch);
    },
    resetDemo: function () {
      if (!store.resetDemo) return Promise.resolve();
      state.users = null;
      return store.resetDemo();
    },

    /* ---------- المستخدمون (مدير النظام) ---------- */
    loadUsers: function () {
      if (!store.listUsers) return Promise.resolve();
      return Promise.resolve(store.listUsers()).then(function (list) {
        state.users = list;
        render();
      }).catch(function (err) {
        state.users = [];
        PC.toast((err && err.message) ? err.message : PC.t('users.loadErr'), 'err');
        render();
      });
    },
    createUser: function (data) {
      data.createdBy = (state.session && state.session.name) || '';
      return Promise.resolve(store.createUser(data)).then(function (u) {
        return actions.loadUsers().then(function () { return u; });
      });
    },
    updateUserRole: function (uid, role) {
      return Promise.resolve(store.updateUserRole(uid, role)).then(function () {
        return actions.loadUsers();
      });
    },
    setUserActive: function (uid, active) {
      return Promise.resolve(store.setUserActive(uid, active)).then(function () {
        return actions.loadUsers();
      });
    },

    exportData: function () {
      try {
        var src = (store && store.exportData) ? store.exportData() : null;
        var data = src || {
          hotel: state.settings.hotel,
          exportedAt: new Date().toISOString(),
          mode: state.mode,
          requests: state.requests,
          customers: state.customers
        };
        var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'petty-cash-' + PC.todayISO() + '.json';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
          URL.revokeObjectURL(a.href);
          if (a.parentNode) a.parentNode.removeChild(a);
        }, 1500);
        PC.toast(PC.t('t.export'), 'ok');
      } catch (e) {
        PC.toast(PC.t('t.exportErr'), 'err');
      }
    }
  };

  function onSession(session) {
    state.session = session;
    if (session && session.role) {
      applyPrefs(session.uid);
      if (!unsubData || lastUid !== session.uid) {
        if (unsubData) { unsubData(); unsubData = null; }
        lastUid = session.uid;
        state.users = null;
        state.ui.page = 'home';
        state.ui.editId = null;
        state.error = null;
        unsubData = store.subscribe(onData, session, onDataError);
        if (session.role === 'admin') actions.loadUsers();
      }
    } else {
      if (unsubData) { unsubData(); unsubData = null; }
      lastUid = null;
      state.requests = [];
      state.customers = [];
      state.users = null;
    }
    render();
  }

  function boot() {
    applyPrefs(null);
    var configured = PC.isFirebaseConfigured();
    try {
      store = configured ? PC.createFirebaseStore(window.PC_CONFIG.firebase) : PC.createDemoStore();
    } catch (e) {
      state.fatal = e.message || String(e);
      state.ready = true;
      render();
      return;
    }
    state.mode = store.mode;

    Promise.resolve(store.init()).then(function () {
      state.ready = true;
      store.onAuth(onSession);
      render();
    }).catch(function (err) {
      state.fatal = (err && err.message) ? err.message : String(err);
      state.ready = true;
      render();
    });
  }

  window.addEventListener('error', function (e) {
    if (window.console) console.error(e.message);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
