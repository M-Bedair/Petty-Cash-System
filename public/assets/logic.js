/* ============================================================
   منطق النظام المشترك: الأنواع، الحالات، الأدوار، التحويلات،
   التنسيقات، الترجمة (عربي/إنجليزي)، والوضع الليلي.
   ============================================================ */
window.PC = window.PC || {};

PC.TYPE = { petty: { code: 'PC', cls: 't-petty' }, check: { code: 'CH', cls: 't-check' }, transfer: { code: 'TR', cls: 't-transfer' } };
PC.TYPE_KEYS = ['petty', 'check', 'transfer'];
PC.STATUS = {
  pending_accounts:  { cls: 'st-amber',  acc: 'acc-amber' },
  pending_finance:   { cls: 'st-blue',   acc: 'acc-blue' },
  returned:          { cls: 'st-purple', acc: 'acc-purple' },
  rejected_accounts: { cls: 'st-red',    acc: 'acc-red' },
  rejected_finance:  { cls: 'st-red',    acc: 'acc-red' },
  approved:          { cls: 'st-green',  acc: 'acc-green' },
  disbursed:         { cls: 'st-slate',  acc: 'acc-slate' },
  cancelled:         { cls: 'st-slate',  acc: 'acc-slate' }
};
PC.STATUS_KEYS = ['pending_accounts', 'pending_finance', 'returned', 'rejected_accounts', 'rejected_finance', 'approved', 'disbursed', 'cancelled'];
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
  'type.transfer': ['تحويل بنكي', 'Bank transfer'],
  'type.transfer.hint': ['تحويل إلى حساب المستفيد البنكي', 'Transfer to the payee\'s bank account'],

  'status.pending_accounts': ['بانتظار مدير الحسابات', 'Pending accounts review'],
  'status.pending_finance': ['بانتظار المدير المالي', 'Pending finance approval'],
  'status.returned': ['مرتجع للتعديل', 'Returned for changes'],
  'status.rejected_accounts': ['مرفوض من مدير الحسابات', 'Rejected by accounts'],
  'status.rejected_finance': ['مرفوض من المدير المالي', 'Rejected by finance'],
  'status.approved': ['معتمد · جاهز للصرف', 'Approved · ready to pay'],
  'status.disbursed': ['تم الصرف', 'Paid'],
  'status.cancelled': ['ملغي', 'Cancelled'],
  'action.cancel': ['إلغاء الطلب', 'Request cancelled'],
  'req.cancel': ['إلغاء الطلب', 'Cancel request'],
  'req.cancel.confirm': ['هل تريد إلغاء هذا الطلب؟ لا يمكن التراجع عن الإلغاء.', 'Cancel this request? This cannot be undone.'],
  't.cancelled': ['تم إلغاء الطلب', 'Request cancelled'],
  'chip.cancelled': ['ملغي', 'Cancelled'],
  'form.account.petty': ['رقم البيتي كاش', 'Petty cash no.'],
  'form.account.check': ['رقم الشيك', 'Check no.'],
  'form.account.ph.num': ['مثال: 1025', 'e.g. 1025'],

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
  'common.you': ['أنت', 'you'],
  'common.search': ['بحث', 'Search'],

  'demo.bar': ['وضع تجريبي — البيانات محفوظة في هذا المتصفح فقط. لربط Firebase اتبع خطوات README.', 'Demo mode — data stays in this browser only. To connect Firebase, follow the README.'],
  'foot.demo': ['نسخة تجريبية · البيانات في هذا المتصفح فقط', 'Demo build · data stays in this browser'],
  'foot.firebase': ['البيانات محفوظة على Firebase', 'Data stored in Firebase'],

  'header.viewAs': ['الدخول باسم', 'Viewing as'],
  'header.lang': ['English', 'عربي'],
  'header.theme.toDark': ['الوضع الليلي', 'Dark mode'],
  'header.theme.toLight': ['الوضع النهاري', 'Light mode'],

  'login.title': ['تسجيل الدخول', 'Sign in'],
  'login.sub': ['سجّل الدخول بالبريد الإلكتروني وكلمة المرور التي أنشأها لك مدير النظام.', 'Use the email and password your admin set up for you.'],
  'login.email': ['البريد الإلكتروني', 'Email'],
  'login.password': ['كلمة المرور', 'Password'],
  'login.submit': ['دخول', 'Sign in'],
  'login.busy': ['جارٍ الدخول…', 'Signing in…'],
  'login.forgot': ['نسيت كلمة المرور؟', 'Forgot your password?'],
  'login.resetSent': ['أرسلنا إليك بريدًا لإعادة تعيين كلمة المرور.', 'Password reset email sent.'],
  'login.needCreds': ['أدخل البريد الإلكتروني وكلمة المرور', 'Enter your email and password'],
  'login.note': ['يُنشأ الحساب من صفحة المستخدمين داخل النظام (ويُنشأ أول مدير من لوحة Firebase).', 'Accounts are created from the Users page inside the app (the first admin is created in the Firebase console).'],
  'login.err': ['تعذر تسجيل الدخول', 'Could not sign in'],

  'noaccess.title': ['حسابك مسجّل ولكن لا توجد له صلاحية بعد', 'Your account has no role yet'],
  'noaccess.body': ['تواصل مع مدير النظام لإضافة دورك من صفحة المستخدمين، ثم حدّث الصفحة.', 'Ask your system admin to assign your role from the Users page, then reload.'],
  'disabled.title': ['الحساب موقوف', 'Account disabled'],
  'disabled.body': ['هذا الحساب موقوف حاليًا. تواصل مع مدير النظام إذا كنت تحتاج إلى استخدامه.', 'This account is currently disabled. Contact your system admin to restore access.'],

  'tab.myRequests': ['طلباتي', 'My requests'],
  'tab.newRequest': ['طلب جديد', 'New request'],
  'tab.toReview': ['طلبات للمراجعة', 'To review'],
  'tab.toApprove': ['طلبات للاعتماد', 'To approve'],
  'tab.allRequests': ['كل الطلبات', 'All requests'],
  'tab.users': ['المستخدمون', 'Users'],
  'tab.reports': ['التقارير', 'Reports'],
  'tab.settings': ['الإعدادات', 'Settings'],
  'tab.home': ['لوحة المعلومات', 'Dashboard'],

  'home.sub': ['ملخص سريع للطلبات والمبالغ وما ينتظر إجراءك.', 'A quick summary of requests, amounts, and what is waiting on you.'],
  'home.kpi.total': ['إجمالي الطلبات اليوم', 'Total requests today'],
  'home.kpi.count.sub': ['طلبات تم تسجيلها اليوم', 'Logged today'],
  'home.kpi.need': ['بانتظار إجرائك', 'Waiting for your action'],
  'home.kpi.need.sub': ['في قائمتك الآن', 'In your queue now'],
  'home.kpi.ready': ['معتمد وجاهز للصرف', 'Approved and ready'],
  'home.kpi.amount': ['إجمالي مبلغ الطلبات', 'Total required amount'],
  'home.queue': ['بانتظار إجرائك', 'Waiting for your action'],
  'home.recent': ['آخر الطلبات', 'Recent requests'],
  'home.empty': ['ابدأ بأول طلب بيتي كاش أو شيك أو تحويل بنكي، وسيظهر هنا ملخص الطلبات والمبالغ.', 'Start your first petty cash, check or bank transfer request; a summary of requests and amounts will appear here.'],
  'home.none.queue': ['لا يوجد ما ينتظر إجراءك الآن.', 'Nothing is waiting on you right now.'],
  'home.viewAll': ['عرض كل الطلبات', 'View all requests'],

  'err.loadTitle': ['تعذر تحميل البيانات من Firebase', 'Could not load data from Firebase'],
  'err.loadHint': ['قد يكون السبب في قواعد الأمان أو صلاحية حسابك. افتح Console في المتصفح لمعرفة رمز الخطأ، ثم أعد تحميل الصفحة.', 'Your security rules or your account permissions may be the cause. Open the browser Console for the error code, then reload the page.'],
  'err.createDenied': ['لم يتم حفظ الطلب: حسابك غير مسموح له بإنشاء طلبات. تواصل مع مدير النظام لتحديد دورك.', 'The request was not saved: your account is not allowed to create requests. Ask the system admin to set your role.'],

  'req.title.employee': ['طلباتي', 'My requests'],
  'req.sub.employee': ['تابع طلبات البيتي كاش والشيكات واعرف موقف كل طلب.', 'Track your petty cash and check requests and see where each one stands.'],
  'req.title.accounts': ['طلبات للمراجعة', 'Requests to review'],
  'req.sub.accounts': ['راجع الطلبات الجديدة: اعتمدها أو أعدها للتعديل أو ارفضها بسبب مكتوب.', 'Review new requests: approve, return with a note, or reject with a reason.'],
  'req.title.finance': ['طلبات للاعتماد', 'Requests to approve'],
  'req.sub.finance': ['الطلبات التي اعتمدها مدير الحسابات وتحتاج اعتمادك النهائي.', 'Requests the accounts manager approved that need your final sign-off.'],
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
  'req.empty.employee.title': ['لا توجد طلبات بعد', 'No requests yet'],
  'req.empty.employee.body': ['ابدأ بأول طلب بيتي كاش أو شيك أو تحويل بنكي، وسيُحال تلقائيًا إلى مدير الحسابات ثم المدير المالي.', 'Start your first petty cash, check or bank transfer request. It goes to the accounts manager, then to finance.'],
  'req.empty.manager.title': ['لا يوجد ما يحتاج قرارك الآن', 'Nothing needs your decision right now'],
  'req.empty.manager.body': ['أي طلب جديد سيظهر هنا فورًا.', 'New requests show up here automatically.'],
  'req.empty.none.title': ['لا توجد نتائج مطابقة', 'No matches'],
  'req.empty.none.body': ['جرّب تغيير الفلتر أو كلمة البحث.', 'Try a different filter or search term.'],
  'req.showAll': ['عرض كل الطلبات', 'Show all requests'],

  'chip.all': ['كل الطلبات', 'All'],
  'chip.action': ['بانتظار إجرائك', 'Waiting for your action'],
  'chip.pending': ['قيد المراجعة', 'In review'],
  'chip.approved': ['معتمد', 'Approved'],
  'chip.rejected': ['مرفوض', 'Rejected'],
  'chip.disbursed': ['تم الصرف', 'Paid'],
  'chip.returned': ['مرتجع', 'Returned'],

  'form.title.new': ['طلب جديد', 'New request'],
  'form.title.edit': ['تعديل الطلب {n}', 'Edit request {n}'],
  'form.sub.new': ['سجّل طلب بيتي كاش أو شيك أو تحويل بنكي، وسيراه مدير الحسابات فورًا.', 'Log a petty cash, check or bank transfer request and the accounts manager sees it right away.'],
  'form.sub.edit': ['عدّل البيانات المطلوبة وأعد الإرسال، وسيعود إلى مدير الحسابات مرة أخرى.', 'Update the details and resubmit; it goes back to the accounts manager.'],
  'form.type': ['نوع الطلب', 'Request type'],
  'form.beneficiary': ['اسم المستفيد / العميل', 'Payee name'],
  'form.beneficiary.ph': ['مثال: شركة النور للتوريدات', 'e.g. Al Noor Supplies'],
  'form.account': ['رقم الحساب / رقم العميل', 'Account number'],
  'form.account.ph': ['مثال: ACC-1042', 'e.g. ACC-1042'],
  'form.account.hint': ['يُحفظ تلقائيًا في ملف العميل.', 'Saved automatically to the payee record.'],
  'form.amount': ['المبلغ', 'Amount'],
  'form.date': ['تاريخ الطلب', 'Request date'],
  'form.checkDate': ['تاريخ استحقاق الشيك', 'Check due date'],
  'form.reason': ['البيان / سبب الصرف', 'Description / reason'],
  'form.reason.ph': ['مثال: سداد فاتورة توريد مستلزمات نظافة — فاتورة رقم 4412', 'e.g. Cleaning supplies invoice #4412'],
  'form.acHint': ['إذا كان العميل مسجلًا، سيُقترح اسمه عليك وستُستكمل بياناته تلقائيًا.', 'For a returning payee, pick the name and the details fill in.'],
  'form.submit.new': ['حفظ وإرسال للمراجعة', 'Save and send for review'],
  'form.submit.edit': ['حفظ وإعادة الإرسال', 'Save and resubmit'],
  'form.cancel': ['إلغاء', 'Cancel'],
  'form.note.accounts': ['ملاحظة مدير الحسابات: ', 'Accounts note: '],
  'form.afterSave': ['سيصل إلى مدير الحسابات فورًا بعد الحفظ', 'Goes to the accounts manager as soon as you save'],
  'form.err.name': ['اكتب اسم المستفيد', 'Enter the payee name'],
  'form.err.account': ['اكتب الرقم المطلوب', 'Enter the number'],
  'form.err.amount': ['أدخل مبلغًا صحيحًا أكبر من صفر', 'Enter a valid amount above zero'],
  'form.err.reason': ['اكتب سبب الصرف ليكون واضحًا للمراجعة', 'Add a reason so the review is clear'],
  'form.err.fill': ['أكمل البيانات الناقصة أولًا', 'Fill in the missing fields first'],
  'form.saved.new': ['تم حفظ الطلب وإرساله لمدير الحسابات', 'Request saved and sent to the accounts manager'],
  'form.saved.edit': ['تم تعديل الطلب وإعادة إرساله لمدير الحسابات', 'Request updated and resubmitted to the accounts manager'],

  'users.title': ['المستخدمون', 'Users'],
  'users.sub': ['أضف حسابات الموظفين وحدد دور كل واحد، وأوقف أي حساب غير مستخدم.', 'Add staff accounts, set each role, and disable accounts that no longer need access.'],
  'users.add': ['إضافة مستخدم', 'Add user'],
  'users.col.name': ['الاسم', 'Name'],
  'users.col.email': ['البريد الإلكتروني', 'Email'],
  'users.col.role': ['الدور', 'Role'],
  'users.col.status': ['الحالة', 'Status'],
  'users.col.actions': ['إجراءات', 'Actions'],
  'users.active': ['نشط', 'Active'],
  'users.inactive': ['موقوف', 'Disabled'],
  'users.disable': ['إيقاف', 'Disable'],
  'users.enable': ['تفعيل', 'Enable'],
  'users.empty': ['لا يوجد مستخدمون غيرك حتى الآن. اضغط «إضافة مستخدم» وابدأ.', 'No other users yet. Use “Add user” to create the first one.'],
  'users.new.title': ['مستخدم جديد', 'New user'],
  'users.new.sub': ['يُنشأ له حساب دخول بهذا البريد وكلمة المرور، ويمكنك تحديد دوره من البداية.', 'Creates a sign-in account with this email and password and sets the role.'],
  'users.f.name': ['الاسم', 'Name'],
  'users.f.email': ['البريد الإلكتروني', 'Email'],
  'users.f.password': ['كلمة المرور', 'Password'],
  'users.f.role': ['الدور', 'Role'],
  'users.new.hint': ['كلمة المرور 6 أحرف على الأقل. أخبر بها الموظف، ويمكنه تغييرها لاحقًا من «نسيت كلمة المرور».', 'At least 6 characters. Share it with the person; they can reset it later with “Forgot password”.'],
  'users.create': ['إنشاء الحساب', 'Create account'],
  'users.created': ['تم إنشاء الحساب', 'Account created'],
  'users.roleChanged': ['تم تحديث الدور', 'Role updated'],
  'users.disabled': ['تم إيقاف الحساب', 'Account disabled'],
  'users.enabled': ['تم تفعيل الحساب', 'Account enabled'],
  'users.err.self': ['لا يمكنك تغيير دورك أو إيقاف حسابك', 'You cannot change your own role or disable your own account'],
  'users.demoNote': ['في الوضع التجريبي تكون هذه الحسابات محلية على المتصفح وغير مرتبطة بـ Firebase.', 'In demo mode these accounts are local to this browser and not connected to Firebase.'],
  'users.confirmDisable': ['سيتم إيقاف {n} ومنعه من الدخول إلى النظام. هل أنت متأكد؟', 'Disable {n} and block their access?'],

  'rep.title': ['التقارير', 'Reports'],
  'rep.from': ['من تاريخ', 'From date'],
  'rep.to': ['إلى تاريخ', 'To date'],
  'rep.period': ['الفترة: ', 'Period: '],
  'rep.print': ['طباعة التقرير', 'Print report'],
  'rep.kpi.count': ['عدد الطلبات', 'Requests'],
  'rep.kpi.count.sub': ['طلب في الفترة', 'in this period'],
  'rep.kpi.total': ['إجمالي المبالغ', 'Total amount'],
  'rep.kpi.total.sub': ['بيتي كاش + شيكات + تحويلات', 'petty cash + checks + transfers'],
  'rep.kpi.petty': ['بيتي كاش', 'Petty cash'],
  'rep.kpi.check': ['شيكات', 'Checks'],
  'rep.kpi.transfer': ['تحويل بنكي', 'Bank transfers'],
  'rep.byStatus': ['التوزيع حسب الحالة', 'Breakdown by status'],
  'rep.split': ['توزيع المبالغ حسب نوع الصرف', 'Amounts by payment type'],
  'rep.details': ['تفاصيل طلبات', 'Requests in'],
  'rep.none': ['لا توجد طلبات في هذه الفترة.', 'No requests in this period.'],
  'rep.none.hint': ['جرّب فترة أخرى بالتواريخ أعلى الصفحة.', 'Try a different date range above.'],
  'rep.total': ['الإجمالي', 'Total'],
  'rep.pettyCount': ['عدد طلبات البيتي كاش', 'Petty cash requests'],
  'rep.pettyTotal': ['إجمالي البيتي كاش', 'Petty cash total'],
  'rep.checkCount': ['عدد الشيكات', 'Checks'],
  'rep.checkTotal': ['إجمالي الشيكات', 'Checks total'],
  'rep.transferCount': ['عدد التحويلات البنكية', 'Bank transfers'],
  'rep.transferTotal': ['إجمالي التحويلات البنكية', 'Bank transfers total'],
  'rep.col.number': ['رقم الطلب', 'Request'],
  'rep.col.type': ['النوع', 'Type'],
  'rep.col.payee': ['المستفيد', 'Payee'],
  'rep.col.amount': ['المبلغ', 'Amount'],
  'rep.col.status': ['الحالة', 'Status'],
  'rep.col.date': ['التاريخ', 'Date'],
  'rep.col.count': ['العدد', 'Count'],
  'rep.col.total': ['الإجمالي', 'Total'],

  'set.title': ['الإعدادات', 'Settings'],
  'set.sub': ['بيانات الفندق، والنسخة الاحتياطية، وطريقة عمل النظام.', 'Hotel details, backups, and how the workflow runs.'],
  'set.hotelCard': ['بيانات الفندق', 'Hotel details'],
  'set.hotel': ['اسم الفندق', 'Hotel name'],
  'set.currency': ['العملة', 'Currency'],
  'set.currency.hint': ['تظهر بجانب كل مبلغ', 'Shown next to every amount'],
  'set.account': ['الحساب الحالي', 'Signed in as'],
  'set.readonly': ['تعديل البيانات متاح لمدير النظام فقط.', 'Only the system admin can edit these.'],
  'set.dataCard': ['البيانات', 'Data'],
  'set.data.demo': ['الوضع التجريبي يحفظ الطلبات على هذا المتصفح فقط.', 'Demo mode keeps requests in this browser only.'],
  'set.data.firebase': ['كل الطلبات محفوظة على Firebase، وتُحدَّث لحظيًا على كل الأجهزة.', 'Requests live in Firebase and update live on every device.'],
  'set.export': ['تنزيل نسخة احتياطية (JSON)', 'Download a backup (JSON)'],
  'set.reset': ['إرجاع البيانات التجريبية', 'Reset demo data'],
  'set.resetConfirm': ['سيتم إرجاع البيانات التجريبية من البداية ومسح ما أنشأته. هل أنت متأكد؟', 'Reset the demo data and lose your changes?'],
  'set.count.requests': ['الطلبات', 'Requests'],
  'set.count.customers': ['العملاء', 'Payees'],
  'set.mode': ['الوضع', 'Mode'],
  'set.mode.demo': ['تجريبي', 'Demo'],
  'set.mode.firebase': ['Firebase', 'Firebase'],
  'set.how': ['كيف يعمل النظام', 'How it works'],
  'set.step1': ['يسجّل الموظف الطلب (بيتي كاش أو شيك أو تحويل بنكي) ببيانات المستفيد والمبلغ والبيان.', 'The employee logs a request (petty cash, check or bank transfer) with the payee, amount and reason.'],
  'set.step2': ['يظهر الطلب لدى مدير الحسابات: يعتمده، أو يعيده للتعديل بسبب مكتوب، أو يرفضه.', 'It lands with the accounts manager: approve, return with a note, or reject.'],
  'set.step3': ['بعد اعتماد مدير الحسابات، ينتقل الطلب إلى المدير المالي للاعتماد النهائي.', 'After accounts approves, it moves to finance for final approval.'],
  'set.step4': ['بعد الاعتماد النهائي، يعود إلى صفحة الموظف بعلامة «جاهز للصرف»، وبعد الصرف يؤكد إتمامه.', 'Once fully approved it returns to the employee marked ready to pay; they confirm the payout.'],
  'set.step5': ['تجمع صفحة التقارير أعداد ومبالغ البيتي كاش والشيكات والتحويلات البنكية خلال الفترة المحددة.', 'Reports total the counts and amounts of petty cash, checks and bank transfers for the selected period.'],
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
  'm.return.sub': ['سيعود إلى الموظف لتعديله وإعادة إرساله.', 'It goes back to the employee to update and resubmit.'],
  'm.return.btn': ['إرجاع للتعديل', 'Return for changes'],
  'm.return.note': ['سبب الإرجاع (مطلوب)', 'Reason for returning (required)'],
  'm.return.ph': ['مثال: مطلوب رقم الفاتورة وتوقيع المستلم', 'e.g. invoice number and payee signature needed'],
  'm.reject.title': ['رفض الطلب {n}', 'Reject request {n}'],
  'm.reject.sub': ['الرفض نهائي ويتطلب سببًا مكتوبًا.', 'Rejection is final and needs a written reason.'],
  'm.reject.btn': ['تأكيد الرفض', 'Confirm rejection'],
  'm.reject.note': ['سبب الرفض (مطلوب)', 'Reason for rejection (required)'],
  'm.reject.ph': ['مثال: المبلغ غير مطابق للفاتورة', 'e.g. amount does not match the invoice'],
  'm.err.note': ['السبب مطلوب ليعرف الموظف ما يجب فعله', 'A reason is required so the employee knows what to fix'],
  'm.disburse.title': ['تأكيد صرف الطلب {n}', 'Confirm payment for {n}'],
  'm.disburse.sub': ['تأكد من صرف المبلغ فعليًا للمستفيد.', 'Confirm the money was actually paid to the payee.'],
  'm.disburse.note': ['بعد التأكيد تتحول الحالة إلى «تم الصرف» ويُغلق الطلب.', 'After confirming, the request is marked paid and closed.'],
  'm.disburse.btn': ['نعم، تم الصرف', 'Yes, paid'],
  'm.amount': ['المبلغ', 'Amount'],

  't.approved.accounts': ['تم الاعتماد وتحويل الطلب للمدير المالي', 'Approved and sent to the finance manager'],
  't.approved.finance': ['تم الاعتماد النهائي — الطلب جاهز للصرف', 'Final approval done — ready to pay'],
  't.returned': ['تم إرجاع الطلب للموظف مع السبب', 'Returned to the employee with your reason'],
  't.rejected': ['تم رفض الطلب', 'Request rejected'],
  't.disbursed': ['تم تأكيد الصرف — تم إغلاق الطلب', 'Payment confirmed — request closed'],
  't.export': ['تم تنزيل النسخة الاحتياطية', 'Backup downloaded'],
  't.exportErr': ['تعذر تنزيل النسخة الاحتياطية', 'Could not download the backup'],
  't.actionErr': ['تعذر تنفيذ الإجراء', 'Could not complete the action'],
  't.saveErr': ['تعذر حفظ الطلب', 'Could not save the request'],
  't.settingsErr': ['تعذر حفظ الإعدادات', 'Could not save settings'],

  'p.voucher.petty': ['سند صرف بيتي كاش', 'Petty cash voucher'],
  'p.voucher.check': ['سند صرف شيك', 'Check voucher'],
  'p.voucher.transfer': ['سند صرف تحويل بنكي', 'Bank transfer voucher'],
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
  'p.signEmployee': ['الموظف', 'Employee'],
  'p.signGM': ['المدير العام', 'General Manager'],
  'p.signFinance': ['مدير الإدارة المالية', 'Director of Finance'],
  'p.signPayee': ['المستلم', 'Received'],
  'p.printedFrom': ['طُبع من نظام البيتي كاش والشيكات', 'Printed from the petty cash & checks system'],
  'p.report.title': ['تقرير البيتي كاش والشيكات', 'Petty cash & checks report'],
  'p.period': ['الفترة', 'Period'],
  'p.printedAt': ['تاريخ الطباعة', 'Printed on'],
  'p.requests': ['عدد الطلبات', 'Requests'],
  'p.total': ['إجمالي المبالغ', 'Total amount'],
  'p.petty': ['بيتي كاش', 'Petty cash'],
  'p.checks': ['شيكات', 'Checks'],
  'p.transfer': ['تحويلات بنكية', 'Bank transfers'],
  'p.none': ['لا توجد طلبات في هذه الفترة', 'No requests in this period'],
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
PC.accLabel = function (type) { return PC.t(type === 'petty' ? 'form.account.petty' : (type === 'check' ? 'form.account.check' : 'm.account')); };
PC.statusLabel = function (k) { return PC.t('status.' + k); };
PC.roleLabel = function (r) { return PC.t('role.' + r); };
PC.actionLabel = function (a) { return PC.t('action.' + a); };
PC.applyDoc = function () {
  var h = document.documentElement;
  h.setAttribute('lang', PC.lang === 'ar' ? 'ar' : 'en');
  h.setAttribute('dir', PC.dir());
  h.setAttribute('data-theme', PC.theme);
  try { h.style.colorScheme = PC.theme === 'dark' ? 'dark' : 'light'; } catch (e) {}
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
    if (action === 'cancel' && (current === 'pending_accounts' || current === 'returned')) return 'cancelled';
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
PC.isoDay = function (v) { var d = PC.toDate(v); if (!d) return PC.todayISO(); return d.getFullYear() + '-' + PC.p2(d.getMonth() + 1) + '-' + PC.p2(d.getDate()); };
PC.locale = function () { return PC.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB'; };
/* يقبل ISO string أو Firestore Timestamp أو Date ويرجع Date أو null */
PC.toDate = function (v) {
  if (!v) return null;
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v;
  if (typeof v === 'object') {
    if (typeof v.toDate === 'function') { try { return v.toDate(); } catch (e) {} }
    if (typeof v.seconds === 'number') return new Date(v.seconds * 1000);
    if (typeof v._seconds === 'number') return new Date(v._seconds * 1000);
  }
  var d = new Date(v);
  return isNaN(d.getTime()) ? null : d;
};
PC.time = function (v) { var d = PC.toDate(v); return d ? d.getTime() : 0; };
/* التاريخ كامل: يوم/شهر/سنة */
PC.fmtDate = function (v) {
  var d = PC.toDate(v);
  if (!d) return '—';
  return PC.p2(d.getDate()) + '/' + PC.p2(d.getMonth() + 1) + '/' + d.getFullYear();
};
PC.fmtDateTime = function (v) {
  var d = PC.toDate(v);
  if (!d) return '—';
  return PC.fmtDate(d) + ' · ' + PC.p2(d.getHours()) + ':' + PC.p2(d.getMinutes());
};
PC.fmtMonth = function (key) {
  try { return new Date(key + '-01T12:00:00').toLocaleDateString(PC.locale(), { month: 'long', year: 'numeric' }); }
  catch (e) { return key; }
};
/* أول وآخر يوم في الشهر */
PC.fmtRange = function (key) {
  var p = String(key || '').split('-');
  var y = Number(p[0]), m = Number(p[1]);
  if (!y || !m) return '';
  return PC.fmtDate(new Date(y, m - 1, 1)) + ' — ' + PC.fmtDate(new Date(y, m, 0));
};
PC.monthKeyOf = function (v) { var d = PC.toDate(v); return d ? PC.monthKey(d) : ''; };
/* ---------- مدى التواريخ (يوم/شهر/سنة) ---------- */
PC.dayDate = function (iso) {
  var p = String(iso || '').split('-');
  if (p.length !== 3) return null;
  var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  return isNaN(d.getTime()) ? null : d;
};
PC.fmtDateISO = function (iso) { var d = PC.dayDate(iso); return d ? PC.fmtDate(d) : '—'; };
PC.monthStartISO = function (d) { d = d || new Date(); return d.getFullYear() + '-' + PC.p2(d.getMonth() + 1) + '-01'; };
PC.monthEndISO = function (d) { d = d || new Date(); return PC.isoDay(new Date(d.getFullYear(), d.getMonth() + 1, 0)); };
/* هل التاريخ داخل المدى؟ (اليومان داخل المدى) */
PC.inRange = function (v, from, to) {
  var dt = PC.toDate(v); if (!dt) return false;
  var d = PC.isoDay(dt);
  if (from && d < from) return false;
  if (to && d > to) return false;
  return true;
};
PC.dayRangeLabel = function (from, to) { return PC.fmtDateISO(from) + ' — ' + PC.fmtDateISO(to); };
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
    'err.credsWrong': ['البريد الإلكتروني أو كلمة المرور غير صحيحة', 'Wrong email or password'],
    'err.invalidEmail': ['البريد الإلكتروني غير صحيح', 'That email address is not valid'],
    'err.weakPassword': ['كلمة المرور ضعيفة — 6 أحرف على الأقل', 'Password too weak — use at least 6 characters'],
    'err.emailExists': ['هذا البريد الإلكتروني مستخدم بالفعل', 'That email already has an account'],
    'err.tooMany': ['محاولات كثيرة — انتظر قليلًا ثم حاول مرة أخرى', 'Too many attempts — try again in a moment'],
    'err.network': ['توجد مشكلة في الاتصال بالإنترنت', 'Network problem — check your connection'],
    'err.authFailed': ['تعذر تسجيل الدخول', 'Could not sign in'],
    'err.userDisabled': ['هذا الحساب موقوف', 'This account is disabled'],
    'err.transition': ['الإجراء غير مسموح في هذه الحالة', 'That action is not allowed at this stage'],
    'err.notFound': ['الطلب غير موجود', 'Request not found'],
    'err.permission': ['ليس لديك صلاحية لهذا الإجراء', 'You do not have permission for that'],
    'err.generic': ['حدثت مشكلة — حاول مرة أخرى', 'Something went wrong — try again'],
    'err.needName': ['الاسم والبريد الإلكتروني مطلوبان', 'Name and email are required'],
    'err.self': ['لا يمكنك تغيير دورك أو إيقاف حسابك', 'You cannot change your own role or disable yourself'],
    'err.noRole': ['هذا الحساب ليس له دور', 'That account has no role']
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
    'users.reset': ['إرسال رابط تغيير كلمة المرور', 'Send password reset'],
    'users.resetSent': ['تم إرسال رابط تغيير كلمة المرور', 'Password reset link sent'],
    'users.selfTag': ['أنت', 'you'],
    'users.you': ['حسابك', 'Your account'],
    'users.err': ['تعذر تنفيذ العملية', 'Could not complete that'],
    'users.loadErr': ['تعذر تحميل المستخدمين', 'Could not load users'],
    'users.emailPh': ['name@hotel.com', 'name@hotel.com'],
    'users.passPh': ['6 أحرف على الأقل', 'At least 6 characters'],
    'set.currencyAr': ['العملة بالعربية', 'Currency (Arabic)'],
    'set.currencyEn': ['العملة بالإنجليزية', 'Currency (English)'],
    'set.currencyEn.hint': ['تظهر في النسخة الإنجليزية', 'Shown in the English version'],
    'req.admin.readonly': ['عرض للقراءة فقط — ليس من صلاحياتك الاعتماد أو الرفض.', 'Read-only — approving and rejecting is not part of the admin role.'],
    'm.readonly': ['عرض للقراءة فقط', 'Read-only view'],
    'login.theme': ['المظهر', 'Theme'],
    't.userCreated': ['تم إنشاء الحساب', 'Account created'],
    't.userRole': ['تم تحديث الدور', 'Role updated'],
    't.userOn': ['تم تفعيل الحساب', 'Account enabled'],
    't.userOff': ['تم إيقاف الحساب', 'Account disabled'],
    'err.userExists': ['هذا البريد الإلكتروني مستخدم بالفعل', 'That email already has an account']
  };
  for (var k in more) {
    PC.STR[k] = more[k];
    PC.I18N.ar[k] = more[k][0];
    PC.I18N.en[k] = more[k][1];
  }
})();
