/* ============================================================
   وضع Firebase: تسجيل الدخول بـ Firebase Auth، والبيانات على
   Firestore، مع تحديث لحظي. كل دور بيقرا الطلبات المسموحة له بس.
   مفيش Cloud Functions — إنشاء الحسابات بيتم من المتصفح عن طريق
   Identity Toolkit REST API بمفتاح الويب بتاع المشروع.
   ============================================================ */
window.PC = window.PC || {};

PC.createFirebaseStore = function (cfg) {
  var SDK = '10.12.2';
  var auth = null, db = null, ready = false;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error(PC.t('err.network'))); };
      document.head.appendChild(s);
    });
  }
  function loadSDK() {
    if (ready) return Promise.resolve();
    return loadScript('https://www.gstatic.com/firebasejs/' + SDK + '/firebase-app-compat.js')
      .then(function () { return loadScript('https://www.gstatic.com/firebasejs/' + SDK + '/firebase-auth-compat.js'); })
      .then(function () { return loadScript('https://www.gstatic.com/firebasejs/' + SDK + '/firebase-firestore-compat.js'); })
      .then(function () { ready = true; });
  }

  function authError(err) {
    var code = (err && err.code) || '';
    if (code.indexOf('user-not-found') > -1 || code.indexOf('wrong-password') > -1 || code.indexOf('invalid-credential') > -1) return PC.t('err.credsWrong');
    if (code.indexOf('invalid-email') > -1) return PC.t('err.invalidEmail');
    if (code.indexOf('too-many-requests') > -1) return PC.t('err.tooMany');
    if (code.indexOf('network') > -1) return PC.t('err.network');
    if (code.indexOf('user-disabled') > -1) return PC.t('err.userDisabled');
    return PC.t('err.authFailed');
  }

  function nextNumber(type) {
    var code = PC.TYPE[type].code;
    var year = new Date().getFullYear();
    var ref = db.collection('counters').doc(year + '-' + code);
    return db.runTransaction(function (tx) {
      return tx.get(ref).then(function (doc) {
        var current = doc.exists ? PC.num((doc.data() || {}).value) : 0;
        var next = current + 1;
        tx.set(ref, { value: next, updatedAt: new Date().toISOString() }, { merge: true });
        return code + '-' + year + '-' + String(next).padStart(4, '0');
      });
    });
  }

  function upsertCustomer(payload) {
    var id = String(payload.customerAccount || payload.customerName).trim().replace(/[\/\\#\[\]*?]+/g, '-').slice(0, 120);
    if (!id) return Promise.resolve();
    return db.collection('customers').doc(id).set({
      name: payload.customerName,
      account: payload.customerAccount,
      lastAt: new Date().toISOString(),
      count: firebase.firestore.FieldValue.increment(1)
    }, { merge: true });
  }

  /* بدون orderBy: أي ترتيب مع شرط يساوي يحتاج فهرس مركب في Firestore،
     وغيابه كان بيخلي الاستعلام يفشل والطلبات متظهرش. الترتيب بيتم في الواجهة. */
  function requestsQuery(session) {
    var col = db.collection('requests');
    if (session.role === 'employee') return col.where('createdByUid', '==', session.uid);
    if (session.role === 'accounts') return col.where('status', '==', 'pending_accounts');
    if (session.role === 'finance') return col.where('status', '==', 'pending_finance');
    return col;
  }

  function errText(err, what) {
    var code = (err && err.code) ? String(err.code) : 'error';
    if (code === 'failed-precondition') return PC.t('err.loadTitle') + ' — ' + what + ': ' + code + ' (index)';
    return PC.t('err.loadTitle') + ' — ' + what + ': ' + code;
  }

  function createAuthUser(email, password) {
    var url = 'https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + encodeURIComponent(cfg.apiKey);
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true })
    }).then(function (res) {
      return res.json().then(function (data) {
        if (res.ok && data.localId) return data;
        var msg = (data && data.error && data.error.message) || '';
        if (msg.indexOf('EMAIL_EXISTS') > -1) throw new Error(PC.t('err.emailExists'));
        if (msg.indexOf('WEAK_PASSWORD') > -1) throw new Error(PC.t('err.weakPassword'));
        if (msg.indexOf('INVALID_EMAIL') > -1) throw new Error(PC.t('err.invalidEmail'));
        throw new Error(PC.t('err.generic'));
      });
    }).catch(function (err) {
      if (err && err.message && err.message !== 'Failed to fetch') throw err;
      throw new Error(PC.t('err.network'));
    });
  }

  return {
    mode: 'firebase',

    init: function () {
      return loadSDK().then(function () {
        if (firebase.apps && firebase.apps.length) firebase.app();
        else firebase.initializeApp(cfg);
        auth = firebase.auth();
        db = firebase.firestore();
      });
    },

    onAuth: function (cb) {
      auth.onAuthStateChanged(function (user) {
        if (!user) { cb(null); return; }
        db.collection('users').doc(user.uid).get().then(function (doc) {
          var d = doc.exists ? doc.data() : {};
          cb({
            uid: user.uid,
            email: user.email || '',
            name: d.name || (user.email || '').split('@')[0],
            role: d.role || null,
            active: d.active !== false,
            demo: false
          });
        }).catch(function () {
          cb({ uid: user.uid, email: user.email || '', name: user.email || '', role: null, active: true, demo: false });
        });
      });
    },

    signIn: function (email, password) {
      return auth.signInWithEmailAndPassword(email, password).catch(function (err) { throw new Error(authError(err)); });
    },
    signOut: function () { return auth.signOut(); },
    resetPassword: function (email) {
      return auth.sendPasswordResetEmail(email).catch(function (err) { throw new Error(authError(err)); });
    },

    subscribe: function (cb, session, onErr) {
      function fail(what) {
        return function (err) {
          if (window.console) console.error(what, err);
          if (onErr) onErr(errText(err, what));
        };
      }
      var data = { requests: [], customers: [], settings: Object.assign({}, PC.DEFAULT_SETTINGS) };
      function push() {
        cb({
          requests: data.requests.slice(),
          customers: data.customers.slice(),
          settings: Object.assign({}, data.settings)
        });
      }
      var u1 = requestsQuery(session).onSnapshot(function (snap) {
        data.requests = snap.docs.map(function (d) { var o = d.data(); o.id = d.id; return o; });
        push();
      }, fail('requests'));
      var u2 = db.collection('customers').onSnapshot(function (snap) {
        data.customers = snap.docs.map(function (d) { var o = d.data(); o.id = d.id; return o; });
        push();
      }, fail('customers'));
      var u3 = db.collection('settings').doc('app').onSnapshot(function (doc) {
        data.settings = doc.exists ? Object.assign({}, PC.DEFAULT_SETTINGS, doc.data()) : Object.assign({}, PC.DEFAULT_SETTINGS);
        push();
      }, fail('settings'));
      return function () { u1(); u2(); u3(); };
    },

    createRequest: function (payload, actor) {
      return nextNumber(payload.type).then(function (number) {
        var now = new Date().toISOString();
        var record = {
          number: number,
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
        return db.collection('requests').add(record).then(function (ref) {
          record.id = ref.id;
          /* ملف العميل مش حرج: لو فشل ما نضيّعش الطلب اللي اتحفظ */
          return upsertCustomer(payload).catch(function (e) {
            if (window.console) console.warn('customer upsert:', e && (e.code || e.message));
          }).then(function () { return record; });
        });
      }).catch(function (err) {
        var code = (err && err.code) ? String(err.code) : '';
        if (code === 'permission-denied') throw new Error(PC.t('err.createDenied'));
        if (code === 'failed-precondition') throw new Error(PC.t('err.loadTitle') + ' — counters: ' + code);
        if (code === 'unavailable' || code === 'deadline-exceeded') throw new Error(PC.t('err.network'));
        throw err;
      });
    },

    resubmitRequest: function (id, payload, actor) {
      var ref = db.collection('requests').doc(id);
      return ref.get().then(function (doc) {
        if (!doc.exists) throw new Error(PC.t('err.notFound'));
        if (doc.data().status !== 'returned') throw new Error(PC.t('err.transition'));
        return ref.update({
          type: payload.type,
          customerName: payload.customerName,
          customerAccount: payload.customerAccount,
          amount: payload.amount,
          reason: payload.reason,
          checkDate: payload.checkDate || '',
          status: 'pending_accounts',
          history: firebase.firestore.FieldValue.arrayUnion(PC.historyEntry('employee', 'resubmitted', '', actor.name))
        }).then(function () { return upsertCustomer(payload); });
      });
    },

    decide: function (id, action, note, actor) {
      var ref = db.collection('requests').doc(id);
      return ref.get().then(function (doc) {
        if (!doc.exists) throw new Error(PC.t('err.notFound'));
        var next = PC.nextStatus(doc.data().status, actor.role, action);
        if (!next) throw new Error(PC.t('err.transition'));
        var patch = {
          status: next,
          history: firebase.firestore.FieldValue.arrayUnion(PC.historyEntry(actor.role, action, note, actor.name))
        };
        if (next === 'approved') patch.approvedAt = new Date().toISOString();
        if (next === 'disbursed') patch.disbursedAt = new Date().toISOString();
        return ref.update(patch);
      }).catch(function (err) {
        if (err && err.code === 'permission-denied') throw new Error(PC.t('err.permission'));
        throw err;
      });
    },
    disburse: function (id, actor) { return this.decide(id, 'disburse', '', actor); },

    saveSettings: function (patch) {
      return db.collection('settings').doc('app').set(patch, { merge: true });
    },

    /* ---------- إدارة المستخدمين ---------- */
    listUsers: function () {
      return db.collection('users').get().then(function (snap) {
        return snap.docs.map(function (d) {
          var o = d.data();
          return { uid: d.id, name: o.name || '', email: o.email || '', role: o.role || '', active: o.active !== false };
        }).sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
      });
    },
    createUser: function (data) {
      var email = String(data.email || '').trim().toLowerCase();
      if (!data.name || !email) return Promise.reject(new Error(PC.t('err.needName')));
      if (!data.password || String(data.password).length < 6) return Promise.reject(new Error(PC.t('err.weakPassword')));
      return createAuthUser(email, data.password).then(function (res) {
        return db.collection('users').doc(res.localId).set({
          name: String(data.name).trim(),
          email: email,
          role: data.role || 'employee',
          active: true,
          createdAt: new Date().toISOString(),
          createdBy: data.createdBy || ''
        }).then(function () {
          return { uid: res.localId, name: data.name, email: email, role: data.role || 'employee', active: true };
        });
      });
    },
    updateUserRole: function (uid, role) {
      return db.collection('users').doc(uid).update({ role: role });
    },
    setUserActive: function (uid, active) {
      return db.collection('users').doc(uid).update({ active: !!active });
    }
  };
};
