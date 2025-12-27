
import { Plan, Scenario } from './types';

export const PLANS: Plan[] = [
  { id: 'gold', name: 'Gold (ذهبي)', price: 10, color: 'bg-amber-400' },
  { id: 'diamond', name: 'Diamond (الماسي)', price: 20, color: 'bg-cyan-400' },
];

export const SCENARIOS: Scenario[] = [
  {
    id: 'yearly_to_monthly_downgrade',
    title: 'تحويل (سنوي) إلى (شهري) - تخفيض الخطة',
    description: 'ماذا يحدث للمبلغ المتبقي من السنة عند العودة للدفع الشهري؟',
    icon: 'RefreshCcw',
    details: [
      'مثال: مشترك دفع 120$ للسنة، وقرر في الشهر الرابع التحويل لخطة شهرية بـ 10$.',
      'حساب الرصيد المتبقي: Stripe يحسب الأيام المتبقية (8 أشهر = 80$) ويضعها كـ Credit Balance في حساب العميل.',
      'الاستفادة من الرصيد: الفواتير الشهرية القادمة ستسحب من الـ 80$ تدريجياً. لن يدفع العميل فعلياً من بطاقته لعدة أشهر.',
      'تغيير الفواتير: ستبدأ الفاتورة القادمة بإظهار رصيد سالب (Credit) يتم استهلاكه شهرياً.',
      'ملاحظة: Stripe لا يعيد المال للبطاقة تلقائياً في التخفيض، بل يبقيه كرصيد مشتريات.'
    ],
    webhookEvents: ['customer.subscription.updated', 'customer.balance_transaction.created', 'invoice.created']
  },
  {
    id: 'upgrade',
    title: 'ترقية فورية (Upgrade)',
    description: 'تحويل المستخدم من خطة 10$ إلى 20$ في منتصف الشهر.',
    icon: 'ArrowUpCircle',
    details: [
      'حساب المبلغ المتبقي من الخطة القديمة كرصيد (Credit).',
      'حساب تكلفة الخطة الجديدة للأيام المتبقية.',
      'خصم الفرق فقط فوراً من البطاقة.',
      'تاريخ الفوترة يبقى كما هو.'
    ],
    webhookEvents: ['customer.subscription.updated', 'invoice.created', 'invoice.paid']
  },
  {
    id: 'upgrade_failure',
    title: 'فشل الدفع أثناء الترقية',
    description: 'ماذا يحدث لو فشلت البطاقة في سداد مبلغ الفرق (Proration)؟',
    icon: 'XCircle',
    details: [
      'إذا استخدمت `allow_incomplete: true` سيتم تحديث الخطة لكن الحالة تصبح `past_due`.',
      'بإمكانك استخدام `error_if_incomplete` لمنع الترقية تماماً في حال فشل الدفع.',
      'يتم إنشاء `PaymentIntent` غير مكتمل يتطلب تدخل المستخدم (مثل 3D Secure).',
      'يجب مراقبة الـ Webhooks لتجنب منح ميزات "الماسية" قبل نجاح الدفع.'
    ],
    webhookEvents: ['invoice.payment_failed', 'payment_intent.payment_failed', 'customer.subscription.updated']
  },
  {
    id: 'downgrade',
    title: 'تخفيض الخطة الشهري (Downgrade)',
    description: 'العودة من الخطة الماسية إلى الذهبية.',
    icon: 'ArrowDownCircle',
    details: [
      'افتراضياً: يتم التغيير في نهاية دورة الفوترة (Scheduled).',
      'لا يتم إرجاع مبالغ فوراً للمستخدم لضمان استمراره في الميزات المدفوعة.',
      'يمكنك برمجياً إجبار التغيير الفوري وخلق رصيد (Credit Balance) للمستقبل.'
    ],
    webhookEvents: ['customer.subscription.updated']
  },
  {
    id: 'trialing',
    title: 'الفترة التجريبية (Trials)',
    description: 'كيف يتعامل Stripe مع انتهاء الفترة المجانية.',
    icon: 'Clock',
    details: [
      'جمع بيانات البطاقة مسبقاً (أو لا).',
      'إرسال إيميل تذكير قبل 3 أيام من انتهاء التجربة.',
      'تحول الحالة تلقائياً إلى active عند نجاح أول دفعة.'
    ],
    webhookEvents: ['customer.subscription.trial_will_end', 'invoice.created']
  },
  {
    id: 'payment_failure',
    title: 'فشل الدفع (Dunning)',
    description: 'ماذا يحدث لو انتهت صلاحية البطاقة؟',
    icon: 'AlertTriangle',
    details: [
      'محاولات إعادة دفع ذكية (Smart Retries).',
      'إرسال روابط تحديث البطاقة تلقائياً.',
      'تغيير حالة الاشتراك إلى past_due ثم canceled إذا فشل كل شيء.'
    ],
    webhookEvents: ['invoice.payment_failed', 'customer.subscription.updated']
  }
];
