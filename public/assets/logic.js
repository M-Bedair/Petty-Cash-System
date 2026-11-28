/* ============================================================
   منطق النظام المشترك: الأنواع، الحالات، الأدوار، التحويلات،
   التنسيقات، الترجمة (عربي/إنجليزي)، والوضع الليلي.
   ============================================================ */
window.PC = window.PC || {};

PC.TYPE = { petty: { code: 'PC', cls: 't-petty' }, check: { code: 'CH', cls: 't-check' } };
PC.TYPE_KEYS = ['petty', 'check'];
PC.STATUS = {
  pending_accounts:  { cls: 'st-amber',  acc: 'acc-amber' },
  pending_finance:   { cls: 'st-blue',   acc: 'acc-blue' },
  returned:          { cls: 'st-purple', acc: 'acc-purple' },
  rejected_accounts: { cls: 'st-red',    acc: 'acc-red' },
  rejected_finance:  { cls: 'st-red',    acc: 'acc-red' },
  approved:          { cls: 'st-green',  acc: 'acc-green' },
  disbursed:         { cls: 'st-slate',  acc: 'acc-slate' }
};
PC.STATUS_KEYS = ['pending_accounts', 'pending_finance', 'returned', 'rejected_accounts', 'rejected_finance', 'approved', 'disbursed'];
PC.ROLES = ['employee', 'accounts', 'finance', 'admin'];
PC.DEFAULT_SETTINGS = { hotel: 'فندق ريتاك', currency: 'ج.م', currencyEn: 'EGP' };

/* ======================= strings ======================= */
PC.STR = {
  'app.subtitle': ['نظام البيتي كاش والشيكات', 'Petty cash & checks'],
  'app.loading': ['لحظة واحدة…', 'One moment…'],

  'role.employee': ['موظف', 'Employee'],
  'role.accounts': ['مدير الحسابات', 'Accounts manager'],
  'role.finance': ['المدير المالي', 'Finance manager'],
  'role.admin': ['مدير النظام', 'System admin'],
  'role.employee.name': ['الموظف', 'Employee'],
  'role.accounts.name': ['مدير الحسابات', 'Accounts manager'],
  'role.finance.name': ['المدير المالي', 'Finance manager'],
  'role.admin.name': ['مدير النظام', 'System admin'],

  'type.petty': ['بيتي كاش', 'Petty cash'],
  'type.check': ['شيك', 'Check'],
  'type.petty.hint': ['مبلغ نقدي يتصرف للمستفيد', 'Cash paid out to the payee'],
  'type.check.hint': ['شيك بنكي باسم المستفيد', 'Bank check issued to the payee'],

  'status.pending_accounts': ['بانتظار مدير الحسابات', 'Pending accounts review'],
  'status.pending_finance': ['بانتظار المدير المالي', 'Pending finance approval'],
  'status.returned': ['مرتجع للتعديل', 'Returned for changes'],
  'status.rejected_accounts': ['مرفوض من مدير الحسابات', 'Rejected by accounts'],
  'status.rejected_finance': ['مرفوض من المدير المالي', 'Rejected by finance'],
  'status.approved': ['معتمد · جاهز للصرف', 'Approved · ready to pay'],
  'status.disbursed': ['تم الصرف', 'Paid'],

  'action.created': ['إنشاء الطلب', 'Request created'],
  'action.resubmitted': ['إعادة إرسال بعد التعديل', 'Resubmitted after changes'],
  'action.approve': ['اعتماد', 'Approved'],
  'action.reject': ['رفض', 'Rejected'],
  'action.return': ['إرجاع للتعديل', 'Returned for changes'],
  'action.disbursed': ['تأكيد الصرف', 'Payment confirmed'],

  'common.cancel': ['إلغاء', 'Cancel'],
  'common.close': ['إغلاق', 'Close'],
  'common.save': ['حفظ', 'Save'],
  'common.print': ['طباعة', 'Print'],
  'common.reload': ['تحديث الصفحة', 'Reload page'],
  'common.signout': ['تسجيل خروج', 'Sign out'],
  'common.you': ['انت', 'you'],
  'common.search': ['بحث', 'Search'],

  'demo.bar': ['وضع تجريبي — البيانات محفوظة على المتصفح ده بس. لربط Firebase اتبع خطوات README.', 'Demo mode — data stays in this browser only. To connect Firebase, follow the README.'],
  'foot.demo': ['نسخة تجريبية · البيانات على المتصفح ده بس', 'Demo build · data stays in this browser'],
  'foot.firebase': ['البيانات محفوظة على Firebase', 'Data stored in Firebase'],

  'header.viewAs': ['الدخول باسم', 'Viewing as'],
  'header.lang': ['English', 'عربي'],
  'header.theme.toDark': ['الوضع الليلي', 'Dark mode'],
  'header.theme.toLight': ['الوضع النهاري', 'Light mode'],

  'login.title': ['تسجيل الدخول', 'Sign in'],
  'login.sub': ['ادخل بالإيميل والباسورد اللي مدير النظام عمله لك.', 'Use the email and password your admin set up for you.'],
  'login.email': ['الإيميل', 'Email'],
  'login.password': ['الباسورد', 'Password'],
  'login.submit': ['دخول', 'Sign in'],
  'login.busy': ['بيدخل…', 'Signing in…'],
  'login.forgot': ['نسيت الباسورد؟', 'Forgot your password?'],
  'login.resetSent': ['بعتنالك إيميل لإعادة تعيين الباسورد.', 'Password reset email sent.'],
  'login.needCreds': ['اكتب الإيميل والباسورد', 'Enter your email and password'],
  'login.note': ['الحساب بيتعمل من صفحة المستخدمين داخل النظام (أول مدير بيتعمل من لوحة Firebase).', 'Accounts are created from the Users page inside the app (the first admin is created in the Firebase console).'],
  'login.err': ['تعذر تسجيل الدخول', 'Could not sign in'],

  'noaccess.title': ['حسابك مسجّل بس لسه مفيش له صلاحية', 'Your account has no role yet'],
  'noaccess.body': ['كلّم مدير النظام يضيف دورك من صفحة المستخدمين، وبعدها اعمل تحديث للصفحة.', 'Ask your system admin to assign your role from the Users page, then reload.'],
  'disabled.title': ['الحساب موقوف', 'Account disabled'],
  'disabled.body': ['الحساب ده متوقف حاليًا. كلّم مدير النظام لو محتاج ترجع تستخدمه.', 'This account is currently disabled. Contact your system admin to restore access.'],

  'tab.myRequests': ['طلباتي', 'My requests'],
  'tab.newRequest': ['طلب جديد', 'New request'],
  'tab.toReview': ['طلبات للمراجعة', 'To review'],
  'tab.toApprove': ['طلبات للاعتماد', 'To approve'],
  'tab.allRequests': ['كل الطلبات', 'All requests'],
  'tab.users': ['المستخدمون', 'Users'],
  'tab.reports': ['التقارير', 'Reports'],
  'tab.settings': ['الإعدادات', 'Settings'],

  'req.title.employee': ['طلباتي', 'My requests'],
  'req.sub.employee': ['تابع طلبات البيتي كاش والشيكات واعرف كل طلب واقف فين.', 'Track your petty cash and check requests and see where each one stands.'],
  'req.title.accounts': ['طلبات للمراجعة', 'Requests to review'],
  'req.sub.accounts': ['راجع الطلبات الجديدة: اعتمدها أو ارجعها للتعديل أو ارفضها بسبب مكتوب.', 'Review new requests: approve, return with a note, or reject with a reason.'],
  'req.title.finance': ['طلبات للاعتماد', 'Requests to approve'],
  'req.sub.finance': ['الطلبات اللي مدير الحسابات اعتمدها ومحتاجة اعتمادك النهائي.', 'Requests the accounts manager approved that need your final sign-off.'],
  'req.title.admin': ['كل الطلبات', 'All requests'],
  'req.sub.admin': ['كل الطلبات في النظام — عرض للقراءة فقط.', 'Every request in the system — read-only.'],
  'req.new': ['طلب جديد', 'New request'],
  'req.count.one': ['طلب واحد', '1 request'],
  'req.count.many': ['{n} طلب', '{n} requests'],
  'req.total': ['إجمالي المبالغ', 'Total amount'],
  'req.search': ['ابحث بالاسم أو الرقم أو البيان…', 'Search by name, number or description…'],
  'req.account': ['حساب', 'Account'],
  'req.returnReason': ['سبب الإرجاع: ', 'Return reason: '],
  'req.rejectReason': ['سبب الرفض: ', 'Rejection reason: '],
  'req.empty.employee.title': ['لسه مفيش طلبات', 'No requests yet'],
  'req.empty.employee.body': ['ابدأ بأول طلب بيتي كاش أو شيك، وهيمشي تلقائي لمدير الحسابات وبعده المدير المالي.', 'Start your first petty cash or check request. It goes to the accounts manager, then to finance.'],
  'req.empty.manager.title': ['مفيش حاجة محتاجة قرارك دلوقتي', 'Nothing needs your decision right now'],
  'req.empty.manager.body': ['أي طلب جديد هيظهر هنا على طول.', 'New requests show up here automatically.'],
  'req.empty.none.title': ['مفيش نتايج مطابقة', 'No matches'],
  'req.empty.none.body': ['جرّب تغيّر الفلتر أو كلمة البحث.', 'Try a different filter or search term.'],
  'req.showAll': ['عرض كل الطلبات', 'Show all requests'],

  'chip.all': ['كل الطلبات', 'All'],
  'chip.action': ['محتاج إجراء', 'Needs action'],
  'chip.pending': ['قيد المراجعة', 'In review'],
  'chip.approved': ['معتمد', 'Approved'],
  'chip.rejected': ['مرفوض', 'Rejected'],
  'chip.disbursed': ['تم الصرف', 'Paid'],
  'chip.returned': ['مرتجع', 'Returned'],

  'form.title.new': ['طلب جديد', 'New request'],
  'form.title.edit': ['تعديل الطلب {n}', 'Edit request {n}'],
  'form.sub.new': ['سجّل طلب بيتي كاش أو شيك، ومدير الحسابات هيشوفه على طول.', 'Log a petty cash or check request and the accounts manager sees it right away.'],
  'form.sub.edit': ['عدّل البيانات المطلوبة وأعد الإرسال، وهيرجع تاني لمدير الحسابات.', 'Update the details and resubmit; it goes back to the accounts manager.'],
  'form.type': ['نوع الطلب', 'Request type'],
  'form.beneficiary': ['اسم المستفيد / العميل', 'Payee name'],
  'form.beneficiary.ph': ['مثال: شركة النور للتوريدات', 'e.g. Al Noor Supplies'],
  'form.account': ['رقم الحساب / رقم العميل', 'Account number'],
  'form.account.ph': ['مثال: ACC-1042', 'e.g. ACC-1042'],
  'form.account.hint': ['بيتحفظ تلقائي في ملف العميل.', 'Saved automatically to the payee record.'],
  'form.amount': ['المبلغ', 'Amount'],
  'form.date': ['تاريخ الطلب', 'Request date'],
  'form.checkDate': ['تاريخ استحقاق الشيك', 'Check due date'],
  'form.reason': ['البيان / سبب الصرف', 'Description / reason'],
  'form.reason.ph': ['مثال: سداد فاتورة توريد مستلزمات نظافة — فاتورة رقم 4412', 'e.g. Cleaning supplies invoice #4412'],
  'form.acHint': ['لو عميل قديم، اسمه هيتقترح عليك وبياناته هتتكمل لوحدها.', 'For a returning payee, pick the name and the details fill in.'],
  'form.submit.new': ['حفظ وإرسال للمراجعة', 'Save and send for review'],
  'form.submit.edit': ['حفظ وإعادة الإرسال', 'Save and resubmit'],
  'form.cancel': ['إلغاء', 'Cancel'],
  'form.note.accounts': ['ملاحظة مدير الحسابات: ', 'Accounts note: '],
  'form.afterSave': ['هيوصل لمدير الحسابات فورًا بعد الحفظ', 'Goes to the accounts manager as soon as you save'],
  'form.err.name': ['اكتب اسم المستفيد', 'Enter the payee name'],
  'form.err.account': ['اكتب رقم الحساب', 'Enter the account number'],
  'form.err.amount': ['اكتب مبلغ صحيح أكبر من صفر', 'Enter a valid amount above zero'],
  'form.err.reason': ['اكتب سبب الصرف عشان المراجعة تبقى واضحة', 'Add a reason so the review is clear'],
  'form.err.fill': ['كمّل البيانات الناقصة الأول', 'Fill in the missing fields first'],
  'form.saved.new': ['تم حفظ الطلب وإرساله لمدير الحسابات', 'Request saved and sent to the accounts manager'],
  'form.saved.edit': ['تم تعديل الطلب وإعادة إرساله لمدير الحسابات', 'Request updated and resubmitted to the accounts manager'],

  'users.title': ['المستخدمون', 'Users'],
  'users.sub': ['أضف حسابات الموظفين وحدد دور كل واحد، ووقّف أي حساب مش شغال.', 'Add staff accounts, set each role, and disable accounts that no longer need access.'],
  'users.add': ['إضافة مستخدم', 'Add user'],
  'users.col.name': ['الاسم', 'Name'],
  'users.col.email': ['الإيميل', 'Email'],
  'users.col.role': ['الدور', 'Role'],
  'users.col.status': ['الحالة', 'Status'],
  'users.col.actions': ['إجراءات', 'Actions'],
  'users.active': ['نشط', 'Active'],
  'users.inactive': ['موقوف', 'Disabled'],
  'users.disable': ['إيقاف', 'Disable'],
  'users.enable': ['تفعيل', 'Enable'],
  'users.empty': ['مفيش مستخدمين غيرك لحد دلوقتي. اضغط «إضافة مستخدم» وابدأ.', 'No other users yet. Use “Add user” to create the first one.'],
  'users.new.title': ['مستخدم جديد', 'New user'],
  'users.new.sub': ['بيتعمل له حساب دخول بالإيميل والباسورد دول، وتقدر تحدد دوره من الأول.', 'Creates a sign-in account with this email and password and sets the role.'],
  'users.f.name': ['الاسم', 'Name'],
  'users.f.email': ['الإيميل', 'Email'],
  'users.f.password': ['الباسورد', 'Password'],
  'users.f.role': ['الدور', 'Role'],
  'users.new.hint': ['الباسورد 6 حروف على الأقل. قوله للموظف، ويقدر يغيّره بعدين من «نسيت الباسورد».', 'At least 6 characters. Share it with the person; they can reset it later with “Forgot password”.'],
  'users.create': ['إنشاء الحساب', 'Create account'],
  'users.created': ['تم إنشاء الحساب', 'Account created'],
  'users.roleChanged': ['تم تحديث الدور', 'Role updated'],
  'users.disabled': ['تم إيقاف الحساب', 'Account disabled'],
  'users.enabled': ['تم تفعيل الحساب', 'Account enabled'],
  'users.err.self': ['مش ممكن تغيّر دورك أو توقف حسابك انت', 'You cannot change your own role or disable your own account'],
  'users.demoNote': ['في الوضع التجريبي الحسابات دي محلية على المتصفح ومش مربوطة بـ Firebase.', 'In demo mode these accounts are local to this browser and not connected to Firebase.'],
  'users.confirmDisable': ['هيتم إيقاف {n} ومنعه من الدخول للنظام. متأكد؟', 'Disable {n} and block their access?'],

  'rep.title': ['التقارير', 'Reports'],
  'rep.sub': ['أرقام الشهر واضحة قدامك: كام طلب، وكام بيتي كاش، وكام شيكات.', 'A clear monthly picture: how many requests, how much petty cash, how much in checks.'],
  'rep.month': ['الشهر', 'Month'],
  'rep.allPeriods': ['كل الفترات', 'All time'],
  'rep.period': ['الفترة: ', 'Period: '],
  'rep.print': ['طباعة التقرير', 'Print report'],
  'rep.kpi.count': ['عدد الطلبات', 'Requests'],
  'rep.kpi.count.sub': ['طلب في الفترة', 'in this period'],
  'rep.kpi.total': ['إجمالي المبالغ', 'Total amount'],
  'rep.kpi.total.sub': ['بيتي كاش + شيكات', 'petty cash + checks'],
  'rep.kpi.petty': ['بيتي كاش', 'Petty cash'],
  'rep.kpi.check': ['شيكات', 'Checks'],
  'rep.byStatus': ['التوزيع حسب الحالة', 'Breakdown by status'],
  'rep.split': ['بيتي كاش مقابل الشيكات', 'Petty cash vs checks'],
  'rep.details': ['تفاصيل طلبات', 'Requests in'],
  'rep.none': ['مفيش طلبات في الفترة دي.', 'No requests in this period.'],
  'rep.none.hint': ['جرّب تشوف شهر تاني أو كل الفترات.', 'Try another month or all time.'],
  'rep.total': ['الإجمالي', 'Total'],
  'rep.pettyCount': ['عدد طلبات البيتي كاش', 'Petty cash requests'],
  'rep.pettyTotal': ['إجمالي البيتي كاش', 'Petty cash total'],
  'rep.checkCount': ['عدد الشيكات', 'Checks'],
  'rep.checkTotal': ['إجمالي الشيكات', 'Checks total'],
  'rep.col.number': ['رقم الطلب', 'Request'],
  'rep.col.type': ['النوع', 'Type'],
  'rep.col.payee': ['المستفيد', 'Payee'],
  'rep.col.amount': ['المبلغ', 'Amount'],
  'rep.col.status': ['الحالة', 'Status'],
  'rep.col.date': ['التاريخ', 'Date'],
  'rep.col.count': ['العدد', 'Count'],
  'rep.col.total': ['الإجمالي', 'Total'],

  'set.title': ['الإعدادات', 'Settings'],
  'set.sub': ['بيانات الفندق، والنسخة الاحتياطية، وطريقة شغل النظام.', 'Hotel details, backups, and how the workflow runs.'],
  'set.hotelCard': ['بيانات الفندق', 'Hotel details'],
  'set.hotel': ['اسم الفندق', 'Hotel name'],
  'set.currency': ['العملة', 'Currency'],
  'set.currency.hint': ['تظهر جنب كل مبلغ', 'Shown next to every amount'],
  'set.account': ['الحساب الحالي', 'Signed in as'],
  'set.readonly': ['تعديل البيانات متاح لمدير النظام بس.', 'Only the system admin can edit these.'],
  'set.dataCard': ['البيانات', 'Data'],
  'set.data.demo': ['الوضع التجريبي بيحفظ الطلبات على المتصفح ده لوحده.', 'Demo mode keeps requests in this browser only.'],
  'set.data.firebase': ['كل الطلبات محفوظة على Firebase، وبتتحدث لحظيًا على كل الأجهزة.', 'Requests live in Firebase and update live on every device.'],
  'set.export': ['تنزيل نسخة احتياطية (JSON)', 'Download a backup (JSON)'],
  'set.reset': ['إرجاع البيانات التجريبية', 'Reset demo data'],
  'set.resetConfirm': ['هيتم إرجاع البيانات التجريبية من الأول ومسح اللي عملته. متأكد؟', 'Reset the demo data and lose your changes?'],
  'set.count.requests': ['الطلبات', 'Requests'],
  'set.count.customers': ['العملاء', 'Payees'],
  'set.mode': ['الوضع', 'Mode'],
  'set.mode.demo': ['تجريبي', 'Demo'],
  'set.mode.firebase': ['Firebase', 'Firebase'],
  'set.how': ['إزاي النظام بيشتغل', 'How it works'],
  'set.step1': ['الموظف بيسجّل الطلب (بيتي كاش أو شيك) ببيانات المستفيد والمبلغ والبيان.', 'The employee logs a request (petty cash or check) with the payee, amount and reason.'],
  'set.step2': ['الطلب بيظهر عند مدير الحسابات: يعتمده، أو يرجعه للتعديل بسبب مكتوب، أو يرفضه.', 'It lands with the accounts manager: approve, return with a note, or reject.'],
  'set.step3': ['بعد اعتماد مدير الحسابات، الطلب بيروح للمدير المالي للاعتماد النهائي.', 'After accounts approves, it moves to finance for final approval.'],
  'set.step4': ['لما يتعتمد نهائيًا، بيرجع لصفحة الموظف بعلامة «جاهز للصرف»، وبعد الصرف بيأكد إنه تم.', 'Once fully approved it returns to the employee marked ready to pay; they confirm the payout.'],
  'set.step5': ['صفحة التقارير بتجمع أعداد ومبالغ البيتي كاش والشيكات لكل شهر.', 'Reports total the counts and amounts of petty cash and checks per month.'],
  'set.saved': ['تم حفظ الإعدادات', 'Settings saved'],

  'm.details': ['طلب {n}', 'Request {n}'],
  'm.payee': ['المستفيد', 'Payee'],
  'm.account': ['رقم الحساب', 'Account'],
  'm.type': ['نوع الطلب', 'Type'],
  'm.date': ['تاريخ الطلب', 'Request date'],
  'm.checkDate': ['تاريخ استحقاق الشيك', 'Check due date'],
  'm.createdBy': ['أنشأه', 'Created by'],
  'm.reason': ['البيان', 'Description'],
  'm.timeline': ['مسار الطلب', 'Request history'],
  'm.printVoucher': ['طباعة سند', 'Print voucher'],
  'm.approve.title': ['اعتماد الطلب {n}', 'Approve request {n}'],
  'm.approve.sub': ['{amount} — {name}', '{amount} — {name}'],
  'm.approve.btn': ['تأكيد الاعتماد', 'Confirm approval'],
  'm.approve.note': ['ملاحظة (اختياري)', 'Note (optional)'],
  'm.approve.ph': ['مثال: مطابق للميزانية', 'e.g. matches the budget'],
  'm.finance.approve.btn': ['اعتماد نهائي', 'Final approval'],
  'm.return.title': ['إرجاع الطلب {n}', 'Return request {n}'],
  'm.return.sub': ['هيرجع للموظف يعدله ويعيد إرساله.', 'It goes back to the employee to update and resubmit.'],
  'm.return.btn': ['إرجاع للتعديل', 'Return for changes'],
  'm.return.note': ['سبب الإرجاع (مطلوب)', 'Reason for returning (required)'],
  'm.return.ph': ['مثال: محتاج رقم الفاتورة وتوقيع المستلم', 'e.g. invoice number and payee signature needed'],
  'm.reject.title': ['رفض الطلب {n}', 'Reject request {n}'],
  'm.reject.sub': ['الرفض نهائي ومحتاج سبب مكتوب.', 'Rejection is final and needs a written reason.'],
  'm.reject.btn': ['تأكيد الرفض', 'Confirm rejection'],
  'm.reject.note': ['سبب الرفض (مطلوب)', 'Reason for rejection (required)'],
  'm.reject.ph': ['مثال: المبلغ مش مطابق للفاتورة', 'e.g. amount does not match the invoice'],
  'm.err.note': ['السبب مطلوب عشان الموظف يعرف يعمل إيه', 'A reason is required so the employee knows what to fix'],
  'm.disburse.title': ['تأكيد صرف الطلب {n}', 'Confirm payment for {n}'],
  'm.disburse.sub': ['تأكد إن المبلغ اتصرف فعلًا للمستفيد.', 'Confirm the money was actually paid to the payee.'],
  'm.disburse.note': ['بعد التأكيد الحالة بتتحول لـ«تم الصرف» والطلب بيقفل.', 'After confirming, the request is marked paid and closed.'],
  'm.disburse.btn': ['أيوه، تم الصرف', 'Yes, paid'],
  'm.amount': ['المبلغ', 'Amount'],

  't.approved.accounts': ['تم الاعتماد وتحويل الطلب للمدير المالي', 'Approved and sent to the finance manager'],
  't.approved.finance': ['تم الاعتماد النهائي — الطلب جاهز للصرف', 'Final approval done — ready to pay'],
  't.returned': ['تم إرجاع الطلب للموظف مع السبب', 'Returned to the employee with your reason'],
  't.rejected': ['تم رفض الطلب', 'Request rejected'],
  't.disbursed': ['تم تأكيد الصرف — الطلب اتقفل', 'Payment confirmed — request closed'],
  't.export': ['تم تنزيل النسخة الاحتياطية', 'Backup downloaded'],
  't.exportErr': ['تعذر تنزيل النسخة الاحتياطية', 'Could not download the backup'],
  't.actionErr': ['تعذر تنفيذ الإجراء', 'Could not complete the action'],
  't.saveErr': ['تعذر حفظ الطلب', 'Could not save the request'],
  't.settingsErr': ['تعذر حفظ الإعدادات', 'Could not save settings'],

  'p.voucher.petty': ['سند صرف بيتي كاش', 'Petty cash voucher'],
  'p.voucher.check': ['سند صرف شيك', 'Check voucher'],
  'p.number': ['رقم السند', 'Voucher no.'],
  'p.date': ['التاريخ', 'Date'],
  'p.type': ['نوع الطلب', 'Type'],
  'p.payee': ['اسم المستفيد', 'Payee'],
  'p.account': ['رقم الحساب', 'Account'],
  'p.amount': ['المبلغ', 'Amount'],
  'p.status': ['الحالة', 'Status'],
  'p.checkDate': ['تاريخ استحقاق الشيك', 'Check due date'],
  'p.accApproval': ['اعتماد مدير الحسابات', 'Accounts approval'],
  'p.finApproval': ['الاعتماد المالي', 'Finance approval'],
  'p.reason': ['البيان', 'Description'],
  'p.signEmployee': ['توقيع الموظف', 'Employee'],
  'p.signAccounts': ['مدير الحسابات', 'Accounts manager'],
  'p.signFinance': ['المدير المالي', 'Finance manager'],
  'p.signPayee': ['توقيع المستلم', 'Received by'],
  'p.printedFrom': ['طُبع من نظام البيتي كاش والشيكات', 'Printed from the petty cash & checks system'],
  'p.report.title': ['تقرير البيتي كاش والشيكات', 'Petty cash & checks report'],
  'p.period': ['الفترة', 'Period'],
  'p.printedAt': ['تاريخ الطباعة', 'Printed on'],
  'p.requests': ['عدد الطلبات', 'Requests'],
  'p.total': ['إجمالي المبالغ', 'Total amount'],
  'p.petty': ['بيتي كاش', 'Petty cash'],
  'p.checks': ['شيكات', 'Checks'],
  'p.none': ['مفيش طلبات في الفترة دي', 'No requests in this period'],
  'p.allPeriods': ['كل الفترات', 'All time']
};

PC.I18N = { ar: {}, en: {} };
(function () {
  for (var k in PC.STR) {
    PC.I18N.ar[k] = PC.STR[k][0];
    PC.I18N.en[k] = PC.STR[k][1];
  }
})();

PC.lang = 'ar';
PC.theme = 'light';
PC.t = function (key, vars) {
  var pack = PC.I18N[PC.lang] || PC.I18N.ar;
  var s = pack[key];
  if (s == null) s = PC.I18N.ar[key];
  if (s == null) return key;
  if (vars) {
    for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
  }
  return s;
};
PC.dir = function () { return PC.lang === 'ar' ? 'rtl' : 'ltr'; };
PC.typeLabel = function (k) { return PC.t('type.' + k); };
PC.statusLabel = function (k) { return PC.t('status.' + k); };
PC.roleLabel = function (r) { return PC.t('role.' + r); };
PC.actionLabel = function (a) { return PC.t('action.' + a); };
PC.applyDoc = function () {
  var h = document.documentElement;
  h.setAttribute('lang', PC.lang === 'ar' ? 'ar' : 'en');
  h.setAttribute('dir', PC.dir());
  h.setAttribute('data-theme', PC.theme);
  try { document.title = PC.t('app.subtitle'); } catch (e) {}
};
PC.currency = function (settings) {
  settings = settings || {};
  return PC.lang === 'ar' ? (settings.currency || 'ج.م') : (settings.currencyEn || 'EGP');
};

/* ---------- تحويلات الحالة المسموحة ---------- */
PC.nextStatus = function (current, role, action) {
  if (role === 'accounts' && current === 'pending_accounts') {
    if (action === 'approve') return 'pending_finance';
    if (action === 'return') return 'returned';
    if (action === 'reject') return 'rejected_accounts';
  }
  if (role === 'finance' && current === 'pending_finance') {
    if (action === 'approve') return 'approved';
    if (action === 'reject') return 'rejected_finance';
  }
  if (role === 'employee') {
    if (action === 'disburse' && current === 'approved') return 'disbursed';
    if (action === 'resubmit' && current === 'returned') return 'pending_accounts';
  }
  return null;
};

PC.historyEntry = function (role, action, note, by) {
  return { at: new Date().toISOString(), role: role, action: action, note: note || '', by: by || '' };
};

/* ---------- أدوات عامة ---------- */
PC.el = function (id) { return document.getElementById(id); };
PC.uid = function () { return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
PC.p2 = function (n) { return String(n).padStart(2, '0'); };
PC.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};
PC.num = function (v) { var n = Number(v); return isFinite(n) ? n : 0; };
PC.money = function (n) { return PC.num(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
PC.moneyTxt = function (n, settings) { return PC.money(n) + ' ' + PC.currency(settings); };
PC.countLabel = function (n) {
  if (PC.lang === 'en') return n === 1 ? '1 request' : n + ' requests';
  if (n === 1) return 'طلب واحد';
  if (n === 2) return 'طلبان';
  if (n >= 3 && n <= 10) return n + ' طلبات';
  return n + ' طلبًا';
};
PC.monthKey = function (d) { return d.getFullYear() + '-' + PC.p2(d.getMonth() + 1); };
PC.todayISO = function () { var d = new Date(); return d.getFullYear() + '-' + PC.p2(d.getMonth() + 1) + '-' + PC.p2(d.getDate()); };
PC.locale = function () { return PC.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB'; };
PC.fmtDate = function (iso) {
  try { return new Date(iso).toLocaleDateString(PC.locale(), { day: 'numeric', month: 'long', year: 'numeric' }); }
  catch (e) { return ''; }
};
PC.fmtDateTime = function (iso) {
  try { return new Date(iso).toLocaleString(PC.locale(), { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  catch (e) { return ''; }
};
PC.fmtMonth = function (key) {
  try { return new Date(key + '-01T12:00:00').toLocaleDateString(PC.locale(), { month: 'long', year: 'numeric' }); }
  catch (e) { return key; }
};
PC.digitsToLatin = function (s) {
  return String(s).replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
                  .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
};
PC.parseAmount = function (v) {
  var s = PC.digitsToLatin(v).replace(/[,\s\u066C]/g, '');
  var n = parseFloat(s);
  return isFinite(n) ? n : 0;
};

/* ---------- تفقيط المبلغ ---------- */
var AR_ONES = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
var AR_TEENS = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
var AR_TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
var AR_HUND = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة'];

function threeWords(n) {
  var out = [], h = Math.floor(n / 100), r = n % 100;
  if (h) out.push(AR_HUND[h]);
  if (r) {
    if (r < 10) out.push(AR_ONES[r]);
    else if (r < 20) out.push(AR_TEENS[r - 10]);
    else {
      var t = Math.floor(r / 10), o = r % 10;
      out.push(o ? AR_ONES[o] + ' و' + AR_TENS[t] : AR_TENS[t]);
    }
  }
  return out.join(' و');
}
function groupWords(n, one, two, few, many) {
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return threeWords(n) + ' ' + few;
  return threeWords(n) + ' ' + many;
}
function intWords(n) {
  if (n === 0) return 'صفر';
  var parts = [];
  var millions = Math.floor(n / 1000000), thousands = Math.floor((n % 1000000) / 1000), rest = n % 1000;
  if (millions) parts.push(groupWords(millions, 'مليون', 'مليونان', 'ملايين', 'مليون'));
  if (thousands) parts.push(groupWords(thousands, 'ألف', 'ألفان', 'آلاف', 'ألف'));
  if (rest) parts.push(threeWords(rest));
  return parts.join(' و');
}
function tafqeetAr(amount) {
  var total = Math.round(PC.num(amount) * 100);
  var pounds = Math.floor(total / 100), piasters = total % 100;
  var s;
  if (pounds === 0) s = 'صفر جنيه';
  else if (pounds === 1) s = 'جنيه واحد مصري';
  else if (pounds === 2) s = 'جنيهان مصريان';
  else s = intWords(pounds) + ' جنيهًا مصريًا';
  if (piasters) {
    if (piasters === 1) s += ' وقرش واحد';
    else if (piasters === 2) s += ' وقرشان';
    else s += ' و' + intWords(piasters) + ' قرشًا';
  }
  return 'فقط ' + s + ' لا غير';
}

/* ---------- تفقيط إنجليزي ---------- */
var EN_ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
var EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function enThree(n) {
  var out = [], h = Math.floor(n / 100), r = n % 100;
  if (h) out.push(EN_ONES[h] + ' hundred');
  if (r) {
    if (r < 20) out.push(EN_ONES[r]);
    else {
      var t = Math.floor(r / 10), o = r % 10;
      out.push(o ? EN_TENS[t] + '-' + EN_ONES[o] : EN_TENS[t]);
    }
  }
  return out.join(' ');
}
function enInt(n) {
  if (n === 0) return 'zero';
  var parts = [];
  var millions = Math.floor(n / 1000000), thousands = Math.floor((n % 1000000) / 1000), rest = n % 1000;
  if (millions) parts.push(enInt(millions) + ' million');
  if (thousands) parts.push((thousands === 1 ? 'one' : enThree(thousands)) + ' thousand');
  if (rest) parts.push(enThree(rest));
  return parts.join(' ');
}
function tafqeetEn(amount) {
  var total = Math.round(PC.num(amount) * 100);
  var pounds = Math.floor(total / 100), piasters = total % 100;
  var s = 'Only ' + enInt(pounds) + ' Egyptian pound' + (pounds === 1 ? '' : 's');
  if (piasters) s += ' and ' + enInt(piasters) + ' piastre' + (piasters === 1 ? '' : 's');
  return s + ' only';
}
PC.tafqeet = function (amount) {
  return PC.lang === 'ar' ? tafqeetAr(amount) : tafqeetEn(amount);
};

/* ---------- رسائل الأخطاء ---------- */
(function () {
  var extra = {
    'err.credsWrong': ['الإيميل أو الباسورد غلط', 'Wrong email or password'],
    'err.invalidEmail': ['الإيميل مش صحيح', 'That email address is not valid'],
    'err.weakPassword': ['الباسورد ضعيف — 6 حروف على الأقل', 'Password too weak — use at least 6 characters'],
    'err.emailExists': ['الإيميل ده مستخدم بالفعل', 'That email already has an account'],
    'err.tooMany': ['محاولات كتير — استنى شوية وجرب تاني', 'Too many attempts — try again in a moment'],
    'err.network': ['في مشكلة في الاتصال بالإنترنت', 'Network problem — check your connection'],
    'err.authFailed': ['تعذر تسجيل الدخول', 'Could not sign in'],
    'err.userDisabled': ['الحساب ده متوقف', 'This account is disabled'],
    'err.transition': ['الإجراء مش مسموح في الحالة دي', 'That action is not allowed at this stage'],
    'err.notFound': ['الطلب مش موجود', 'Request not found'],
    'err.permission': ['مالكش صلاحية للحركة دي', 'You do not have permission for that'],
    'err.generic': ['حصلت مشكلة — جرب تاني', 'Something went wrong — try again'],
    'err.needName': ['الاسم والإيميل مطلوبين', 'Name and email are required'],
    'err.self': ['مش ممكن تغيّر دورك أو توقف حسابك انت', 'You cannot change your own role or disable yourself'],
    'err.noRole': ['الحساب ده مفيش له دور', 'That account has no role']
  };
  for (var k in extra) {
    PC.STR[k] = extra[k];
    PC.I18N.ar[k] = extra[k][0];
    PC.I18N.en[k] = extra[k][1];
  }
})();

/* ---------- مفاتيح إضافية للواجهة ---------- */
(function () {
  var more = {
    'req.edit': ['تعديل وإعادة إرسال', 'Edit and resubmit'],
    'req.confirmPay': ['تأكيد الصرف', 'Confirm payment'],
    'chip.accounts': ['بانتظار مراجعتي', 'Waiting on my review'],
    'chip.finance': ['بانتظار اعتمادي', 'Waiting on my approval'],
    'users.reset': ['إرسال رابط تغيير الباسورد', 'Send password reset'],
    'users.resetSent': ['تم إرسال رابط تغيير الباسورد', 'Password reset link sent'],
    'users.selfTag': ['أنت', 'you'],
    'users.you': ['حسابك', 'Your account'],
    'users.err': ['تعذر تنفيذ العملية', 'Could not complete that'],
    'users.loadErr': ['تعذر تحميل المستخدمين', 'Could not load users'],
    'users.emailPh': ['name@hotel.com', 'name@hotel.com'],
    'users.passPh': ['6 حروف على الأقل', 'At least 6 characters'],
    'set.currencyAr': ['العملة بالعربي', 'Currency (Arabic)'],
    'set.currencyEn': ['العملة بالإنجليزي', 'Currency (English)'],
    'set.currencyEn.hint': ['تظهر في النسخة الإنجليزية', 'Shown in the English version'],
    'req.admin.readonly': ['عرض للقراءة فقط — مش من صلاحياتك تعتمد أو ترفض.', 'Read-only — approving and rejecting is not part of the admin role.'],
    'm.readonly': ['عرض للقراءة فقط', 'Read-only view'],
    'login.theme': ['المظهر', 'Theme'],
    't.userCreated': ['تم إنشاء الحساب', 'Account created'],
    't.userRole': ['تم تحديث الدور', 'Role updated'],
    't.userOn': ['تم تفعيل الحساب', 'Account enabled'],
    't.userOff': ['تم إيقاف الحساب', 'Account disabled'],
    'err.userExists': ['الإيميل ده مستخدم بالفعل', 'That email already has an account']
  };
  for (var k in more) {
    PC.STR[k] = more[k];
    PC.I18N.ar[k] = more[k][0];
    PC.I18N.en[k] = more[k][1];
  }
})();
