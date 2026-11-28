/* ============================================================
   الوضع التجريبي: نفس واجهة التطبيق بالظبط، بس البيانات بتتخزن
   في المتصفح (localStorage) من غير أي حساب أو سيرفر.
   ============================================================ */
window.PC = window.PC || {};

PC.createDemoStore = function () {
  var KEY = 'pc_demo_v3';
  var DEMO_USERS = [
    { uid: 'u-admin', name: 'محمد بدير', email: 'admin@ritaj.local', role: 'admin', active: true },
    { uid: 'u-emp', name: 'مصطفى كامل', email: 'employee@ritaj.local', role: 'employee', active: true },
    { uid: 'u-acc', name: 'هدى عبد الرحمن', email: 'accounts@ritaj.local', role: 'accounts', active: true },
    { uid: 'u-fin', name: 'خالد منصور', email: 'finance@ritaj.local', role: 'finance', active: true }
  ];
  var db = load();
  var authCb = null;
  var dataCbs = [];

  function blank() {
    return {
      version: 3,
      role: 'employee',
      settings: Object.assign({}, PC.DEFAULT_SETTINGS),
      users: DEMO_USERS.map(function (u) { return Object.assign({}, u); }),
      requests: [],
      customers: []
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var d = JSON.parse(raw);
      var base = blank();
      d.settings = Object.assign(base.settings, d.settings || {});
      d.users = Array.isArray(d.users) && d.users.length ? d.users : base.users;
      d.requests = Array.isArray(d.requests) ? d.requests : [];
      d.customers = Array.isArray(d.customers) ? d.customers : [];
      d.role = d.role || 'employee';
      return d;
    } catch (e) { return blank(); }
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
  }
  function userFor(role) {
    for (var i = 0; i < db.users.length; i++) if (db.users[i].role === role && db.users[i].active !== false) return db.users[i];
    return db.users[0];
  }
  function session() {
    var u = userFor(db.role);
    return { uid: u.uid, email: u.email, name: u.name, role: u.role, demo: true };
  }
  function visible(r, s) {
    if (s.role === 'employee') return r.createdByUid === s.uid;
    if (s.role === 'accounts') return r.status === 'pending_accounts';
    if (s.role === 'finance') return r.status === 'pending_finance';
    return true;
  }
  function snapshot() {
    var s = session();
    return {
      requests: db.requests.filter(function (r) { return visible(r, s); }).slice(),
      customers: db.customers.slice(),
      settings: Object.assign({}, db.settings)
    };
  }
  function emit() {
    var snap = snapshot();
    dataCbs.forEach(function (fn) { try { fn(snap); } catch (e) {} });
  }
  function nextNumber(type) {
    var code = PC.TYPE[type].code, year = new Date().getFullYear();
    var prefix = code + '-' + year + '-';
    var max = 0;
    db.requests.forEach(function (r) {
      if (r.number && r.number.indexOf(prefix) === 0) {
        var n = parseInt(r.number.slice(prefix.length), 10);
        if (isFinite(n) && n > max) max = n;
      }
    });
    return prefix + String(max + 1).padStart(4, '0');
  }
  function upsertCustomer(name, account) {
    var c = null;
    for (var i = 0; i < db.customers.length; i++) {
      if (String(db.customers[i].name).trim() === name) { c = db.customers[i]; break; }
    }
    if (c) { c.account = account; c.lastAt = new Date().toISOString(); c.count = (c.count || 0) + 1; }
    else db.customers.push({ name: name, account: account, count: 1, lastAt: new Date().toISOString() });
  }
  function find(id) {
    for (var i = 0; i < db.requests.length; i++) if (db.requests[i].id === id) return db.requests[i];
    return null;
  }
  function findUser(uid) {
    for (var i = 0; i < db.users.length; i++) if (db.users[i].uid === uid) return db.users[i];
    return null;
  }

  return {
    mode: 'demo',

    init: function () {
      if (!db.requests.length) {
        var emp = userFor('employee');
        var s = PC.sampleData(emp.name, emp.uid);
        db.requests = s.requests;
        db.customers = s.customers;
        persist();
      }
      return Promise.resolve();
    },

    onAuth: function (cb) {
      authCb = cb;
      cb(session());
      return function () { authCb = null; };
    },
    signIn: function () { return Promise.resolve(); },
    signOut: function () { return Promise.resolve(); },
    resetPassword: function () { return Promise.resolve(); },
    setRole: function (role) {
      db.role = role;
      persist();
      if (authCb) authCb(session());
      emit();
    },

    subscribe: function (cb) {
      dataCbs.push(cb);
      cb(snapshot());
      return function () { dataCbs = dataCbs.filter(function (f) { return f !== cb; }); };
    },

    createRequest: function (payload, actor) {
      var now = new Date().toISOString();
      var r = {
        id: PC.uid(),
        number: nextNumber(payload.type),
        type: payload.type,
        customerName: payload.customerName,
        customerAccount: payload.customerAccount,
        amount: payload.amount,
        reason: payload.reason,
        checkDate: payload.checkDate || '',
        status: 'pending_accounts',
        createdAt: now,
        createdBy: actor.name,
        createdByUid: actor.uid,
        history: [{ at: now, role: 'employee', action: 'created', note: '', by: actor.name }]
      };
      db.requests.push(r);
      upsertCustomer(payload.customerName, payload.customerAccount);
      persist(); emit();
      return Promise.resolve(r);
    },

    resubmitRequest: function (id, payload, actor) {
      var r = find(id);
      if (!r || r.status !== 'returned') return Promise.reject(new Error('الطلب مش مرتجع للتعديل'));
      r.type = payload.type;
      r.customerName = payload.customerName;
      r.customerAccount = payload.customerAccount;
      r.amount = payload.amount;
      r.reason = payload.reason;
      r.checkDate = payload.checkDate || '';
      r.status = 'pending_accounts';
      r.history.push(PC.historyEntry('employee', 'resubmitted', '', actor.name));
      upsertCustomer(payload.customerName, payload.customerAccount);
      persist(); emit();
      return Promise.resolve(r);
    },

    decide: function (id, action, note, actor) {
      var r = find(id);
      if (!r) return Promise.reject(new Error('الطلب مش موجود'));
      var next = PC.nextStatus(r.status, actor.role, action);
      if (!next) return Promise.reject(new Error('الإجراء مش مسموح في الحالة دي'));
      r.status = next;
      if (next === 'approved') r.approvedAt = new Date().toISOString();
      if (next === 'disbursed') r.disbursedAt = new Date().toISOString();
      r.history.push(PC.historyEntry(actor.role, action, note, actor.name));
      persist(); emit();
      return Promise.resolve(r);
    },
    disburse: function (id, actor) { return this.decide(id, 'disburse', '', actor); },

    saveSettings: function (patch) {
      db.settings = Object.assign({}, db.settings, patch);
      persist(); emit();
      return Promise.resolve(db.settings);
    },

    /* ---------- إدارة المستخدمين ---------- */
    listUsers: function () {
      return Promise.resolve(db.users.map(function (u) { return Object.assign({}, u); }));
    },
    createUser: function (data) {
      var email = String(data.email || '').trim().toLowerCase();
      if (!data.name || !email) return Promise.reject(new Error('الاسم والإيميل مطلوبين'));
      if (!data.password || String(data.password).length < 6) return Promise.reject(new Error('الباسورد لازم 6 حروف على الأقل'));
      var dup = db.users.filter(function (u) { return String(u.email).toLowerCase() === email; })[0];
      if (dup) return Promise.reject(new Error('الإيميل ده مستخدم بالفعل'));
      var u = {
        uid: 'u-' + Date.now().toString(36),
        name: String(data.name).trim(),
        email: email,
        role: data.role || 'employee',
        active: true,
        createdAt: new Date().toISOString()
      };
      db.users.push(u);
      persist();
      return Promise.resolve(u);
    },
    updateUserRole: function (uid, role) {
      var u = findUser(uid);
      if (!u) return Promise.reject(new Error('المستخدم مش موجود'));
      if (session().uid === uid) return Promise.reject(new Error('مش ممكن تغيّر دورك انت'));
      u.role = role;
      persist(); emit();
      return Promise.resolve(u);
    },
    setUserActive: function (uid, active) {
      var u = findUser(uid);
      if (!u) return Promise.reject(new Error('المستخدم مش موجود'));
      if (session().uid === uid) return Promise.reject(new Error('مش ممكن توقف حسابك انت'));
      u.active = !!active;
      persist(); emit();
      return Promise.resolve(u);
    },

    resetDemo: function () {
      var role = db.role;
      db = blank();
      db.role = role;
      var emp = userFor('employee');
      var s = PC.sampleData(emp.name, emp.uid);
      db.requests = s.requests;
      db.customers = s.customers;
      persist(); emit();
      return Promise.resolve();
    },

    exportData: function () {
      return { settings: db.settings, requests: db.requests, customers: db.customers, users: db.users };
    }
  };
};
