/* ============================================================
   بيانات تجريبية للوضع التجريبي (من غير Firebase).
   بتتحمّل أول مرة يفتح فيها التطبيق، وتقدر تمسحها من الإعدادات.
   ============================================================ */
window.PC = window.PC || {};

PC.sampleData = function (employeeName, employeeUid) {
  var now = new Date(), y = now.getFullYear(), m = now.getMonth(), maxDay = now.getDate();
  var by = employeeName || 'مصطفى كامل';
  var byUid = employeeUid || 'u-emp';

  function dayOf(d) { return Math.max(1, Math.min(maxDay, d)); }
  function at(d, hh, mm) { return new Date(y, m, dayOf(d), hh, mm || 0, 0).toISOString(); }

  var rows = [
    { type: 'petty', name: 'شركة النور للتوريدات', acct: 'ACC-1042', amt: 1250, reason: 'مستلزمات نظافة للدور الثالث — فاتورة 4412', status: 'disbursed', d: maxDay - 9 },
    { type: 'check', name: 'مؤسسة الأمانة للمقاولات', acct: 'ACC-2087', amt: 18500, reason: 'دفعة أولى أعمال صيانة المصعد', status: 'approved', d: maxDay - 7 },
    { type: 'petty', name: 'أحمد مصطفى', acct: 'CUST-331', amt: 320, reason: 'مصاريف انتقالات مندوب المشتريات', status: 'pending_finance', d: maxDay - 5 },
    { type: 'check', name: 'شركة دلتا للأغذية', acct: 'ACC-1190', amt: 7400, reason: 'سداد فاتورة توريد أغذية المطعم', status: 'pending_accounts', d: maxDay - 2 },
    { type: 'petty', name: 'مكتبة المعرفة', acct: 'CUST-512', amt: 480, reason: 'أدوات مكتبية للاستقبال', status: 'returned', d: maxDay - 4 },
    { type: 'check', name: 'شركة الرواد للتكييف', acct: 'ACC-3004', amt: 12300, reason: 'صيانة وحدات تكييف قاعة المؤتمرات', status: 'rejected_finance', d: maxDay - 6 },
    { type: 'petty', name: 'محمد عبد الله', acct: 'CUST-708', amt: 900, reason: 'سلفة مصاريف تشغيل — وردية ليلية', status: 'pending_accounts', d: maxDay - 1 },
    { type: 'petty', name: 'شركة النور للتوريدات', acct: 'ACC-1042', amt: 2100, reason: 'مستلزمات ضيافة للغرف', status: 'rejected_accounts', d: maxDay - 8 }
  ];

  var counters = { petty: 0, check: 0 };
  var customers = [];
  var requests = rows.map(function (s) {
    counters[s.type]++;
    var number = PC.TYPE[s.type].code + '-' + y + '-' + String(counters[s.type]).padStart(4, '0');
    var created = at(s.d, 9, 20);
    var r = {
      id: PC.uid(),
      number: number,
      type: s.type,
      customerName: s.name,
      customerAccount: s.acct,
      amount: s.amt,
      reason: s.reason,
      checkDate: '',
      status: 'pending_accounts',
      createdAt: created,
      createdBy: by,
      createdByUid: byUid,
      history: [{ at: created, role: 'employee', action: 'created', note: '', by: by }]
    };
    function step(role, action, note, hh) {
      r.history.push({ at: at(s.d, hh, 5), role: role, action: action, note: note || '', by: role === 'accounts' ? 'مدير الحسابات' : 'المدير المالي' });
    }
    if (s.status !== 'pending_accounts') {
      if (s.status === 'rejected_accounts') { r.status = 'rejected_accounts'; step('accounts', 'reject', 'المبلغ مش مطابق للفاتورة المرفقة', 11); }
      else if (s.status === 'returned') { r.status = 'returned'; step('accounts', 'return', 'محتاج رقم الفاتورة وتوقيع المستلم', 11); }
      else {
        step('accounts', 'approve', '', 11);
        if (s.status === 'pending_finance') { r.status = 'pending_finance'; }
        else if (s.status === 'rejected_finance') { r.status = 'rejected_finance'; step('finance', 'reject', 'مش مدرج في ميزانية الشهر', 13); }
        else {
          r.status = 'approved'; step('finance', 'approve', '', 13);
          if (s.status === 'disbursed') { r.status = 'disbursed'; r.disbursedAt = at(s.d, 15, 5); step('employee', 'disbursed', '', 15); }
        }
      }
    }
    var c = customers.filter(function (x) { return x.name === s.name; })[0];
    if (c) c.count++;
    else customers.push({ name: s.name, account: s.acct, count: 1, lastAt: created });
    return r;
  });

  return { requests: requests, customers: customers };
};
