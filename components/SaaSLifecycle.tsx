
import React from 'react';
import { 
  Rocket, 
  CreditCard, 
  TrendingUp, 
  AlertOctagon, 
  UserX,
  ArrowRight,
  Code2,
  CheckCircle2,
  BellRing
} from 'lucide-react';

const SaaSLifecycle: React.FC = () => {
  return (
    <div className="space-y-16 py-8">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h3 className="text-3xl font-bold text-slate-900 italic">"رحلة العميل من الصفر حتى الإلغاء"</h3>
        <p className="text-slate-500">تعرف على كل سيناريو سيواجهك في الـ SaaS وكيف تبرمج الحل الصحيح له.</p>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-100 hidden lg:block -translate-x-1/2"></div>

        <div className="space-y-24 relative">
          <LifecycleStep 
            side="right"
            icon={<Rocket className="text-indigo-600" />}
            title="1. مرحلة التجربة (Trialing)"
            scenario="المستخدم سجل وبدأ الفترة التجريبية (مثلاً 14 يوم)."
            problem="كيف أمنع المستخدم من دخول التطبيق فور انتهاء التجربة؟"
            solution="برمجياً: راقب حدث trial_will_end (يرسل قبل 3 أيام). إذا انتهى الوقت ولم يدفع، سيرسل Stripe حدث subscription.updated مع حالة trialing -> past_due. عطّل الوصول فوراً في قاعدة بياناتك."
            badge="الاحتمالية: 100%"
          />

          <LifecycleStep 
            side="left"
            icon={<CreditCard className="text-emerald-600" />}
            title="2. أول دفع ناجح (Active)"
            scenario="المستخدم أدخل بطاقته وتم سحب أول مبلغ بنجاح."
            problem="كيف أضمن تفعيل الحساب حتى لو المستخدم أغلق الصفحة؟"
            solution="الحل: لا تعتمد على Redirect URL. اعتمد حصراً على webhook checkout.session.completed. بمجرد وصوله، غيّر status إلى active في قاعدة بياناتك."
            badge="الاحتمالية: مرتفعة"
          />

          <LifecycleStep 
            side="right"
            icon={<TrendingUp className="text-blue-600" />}
            title="3. الترقية (Upgrade)"
            scenario="المستخدم قرر الانتقال من الخطة الأساسية إلى الاحترافية."
            problem="كيف أحسب الفرق المالي وأعطيه الميزات فوراً؟"
            solution="الحل: استخدم Stripe Portal. هو يحسب الـ Proration تلقائياً. أنت فقط استقبل webhook subscription.updated، حدّث الـ plan_id في الـ DB وفعّل ميزات الخطة الجديدة فوراً."
            badge="الاحتمالية: متوسطة"
          />

          <LifecycleStep 
            side="left"
            icon={<AlertOctagon className="text-orange-600" />}
            title="4. فشل الدفع (Dunning)"
            scenario="البطاقة انتهت صلاحيتها أو لا يوجد رصيد عند التجديد."
            problem="هل ألغي حسابه فوراً؟"
            solution="لا! اجعل الحالة past_due. أرسل إيميل تلقائي (عبر Stripe) يحتوي على رابط الـ Portal لتحديث البطاقة. إذا فشلت 4 محاولات، سيعطيك Stripe حدث subscription.deleted، وقتها فقط أغلق الحساب."
            badge="الاحتمالية: 20%"
          />

          <LifecycleStep 
            side="right"
            icon={<UserX className="text-red-600" />}
            title="5. الإلغاء (Cancellation)"
            scenario="المستخدم قرر الرحيل."
            problem="هل أحذف بياناته فوراً؟"
            solution="الأفضل: اجعل الإلغاء في نهاية المدة (At period end). سيبقى المشترك active حتى نهاية الشهر. استقبل حدث subscription.updated حيث cancel_at_period_end = true، وأظهر له رسالة تطلب منه العودة."
            badge="الاحتمالية: حتمية"
          />
        </div>
      </div>

      <div className="bg-indigo-900 rounded-[3rem] p-10 lg:p-16 text-white text-center shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <BellRing className="mx-auto mb-6 text-indigo-300" size={48} />
          <h4 className="text-2xl lg:text-3xl font-bold mb-6 italic">القاعدة الذهبية لمطور الـ SaaS</h4>
          <p className="text-indigo-100 max-w-2xl mx-auto text-lg leading-relaxed mb-8">
            "دائماً اجعل الـ Database الخاصة بك مجرد مرآة (Mirror) لما يحدث في Stripe. لا تقم بتغيير حالة المستخدم يدوياً أبداً؛ دع الـ Webhook هو من يقود تطبيقك."
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <div className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-400" />
                <span>أمان مالي 100%</span>
             </div>
             <div className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-400" />
                <span>تجربة مستخدم احترافية</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LifecycleStep: React.FC<{ 
  side: 'left' | 'right', 
  icon: React.ReactNode, 
  title: string, 
  scenario: string, 
  problem: string, 
  solution: string,
  badge: string
}> = ({ side, icon, title, scenario, problem, solution, badge }) => (
  <div className={`flex flex-col lg:flex-row items-center gap-8 ${side === 'left' ? 'lg:flex-row-reverse' : ''}`}>
    {/* Content Card */}
    <div className="flex-1 w-full">
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 relative group">
        <div className="absolute -top-3 right-8 px-3 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-full z-20">
          {badge}
        </div>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:bg-indigo-50 transition-colors">
            {icon}
          </div>
          <h4 className="text-xl font-bold text-slate-900">{title}</h4>
        </div>

        <div className="space-y-4 text-right">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">السيناريو</div>
            <p className="text-slate-700 font-medium">{scenario}</p>
          </div>
          
          <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
            <div className="text-[10px] font-bold text-red-600 uppercase mb-1">المشكلة التقنية</div>
            <p className="text-sm text-red-900 leading-relaxed">{problem}</p>
          </div>

          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <div className="text-[10px] font-bold text-emerald-600 uppercase mb-1 flex items-center gap-1">
              <Code2 size={14} />
              الحل البرمجي (The Logic)
            </div>
            <p className="text-sm text-emerald-900 leading-relaxed font-semibold">{solution}</p>
          </div>
        </div>
      </div>
    </div>

    {/* Center Circle */}
    <div className="hidden lg:flex w-12 h-12 bg-white border-4 border-slate-100 rounded-full items-center justify-center z-10 relative">
      <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse"></div>
    </div>

    {/* Spacer for the other side */}
    <div className="flex-1 hidden lg:block"></div>
  </div>
);

export default SaaSLifecycle;
