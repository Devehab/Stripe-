
import React from 'react';
import { 
  Settings, 
  CheckCircle2, 
  RefreshCcw, 
  CreditCard, 
  FileText, 
  UserCircle, 
  Zap,
  ShieldCheck,
  Database,
  ArrowRightCircle,
  ExternalLink,
  Ban,
  ArrowLeftRight,
  ReceiptText,
  Info
} from 'lucide-react';

const BestPractices: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Stripe Billing Portal Section */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 lg:p-12 border-b border-slate-50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl text-right">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-4">
                <CheckCircle2 size={14} />
                أفضل ممارسة: استخدام Stripe Billing Portal
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">وداعاً لبرمجة لوحة تحكم الاشتراكات 👋</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                بدلاً من قضاء أسابيع في بناء واجهات لإدارة البطاقات وإلغاء الاشتراكات، تفعّل هذه الصفحة من إعدادات Stripe وتكتفي بإرسال المستخدم إليها عبر رابط. **Stripe يتكفل بكل شيء!**
              </p>
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl text-white text-center shadow-xl min-w-[200px]">
              <Settings className="mx-auto mb-3 text-indigo-400" size={40} />
              <div className="text-2xl font-bold italic">صفر كود!</div>
              <div className="text-xs text-slate-400 mt-2">تفعيل بضغطة زر واحدة</div>
            </div>
          </div>
        </div>

        <div className="p-8 lg:p-12 bg-slate-50/50">
          <h4 className="text-xl font-bold text-slate-900 mb-8 text-center">ماذا يستطيع المستخدم فعله من هذه الصفحة؟</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Ban className="text-red-500" />} 
              title="1. إلغاء الاشتراك" 
              desc="التحكم الكامل بقرار الإلغاء فوراً أو في نهاية المدة (Cancel at period end) دون تدخل منك."
            />
            <FeatureCard 
              icon={<ArrowLeftRight className="text-blue-500" />} 
              title="2. تغيير الخطة" 
              desc="التحويل بين الشهري والسنوي، أو الترقية (Upgrade) والتخفيض (Downgrade) مع حساب الفرق تلقائياً."
            />
            <FeatureCard 
              icon={<CreditCard className="text-purple-500" />} 
              title="3. تحديث بطاقة الدفع" 
              desc="إضافة بطاقة جديدة، حذف القديمة، أو تغيير البطاقة الأساسية لسحب الرصيد."
            />
            <FeatureCard 
              icon={<ReceiptText className="text-orange-500" />} 
              title="4. مشاهدة الفواتير" 
              desc="سجل كامل للفواتير السابقة مع إمكانية تحميلها بصيغة PDF ومعرفة موعد الخصم القادم."
            />
            <FeatureCard 
              icon={<UserCircle className="text-indigo-500" />} 
              title="5. تحديث معلومات الفوترة" 
              desc="تعديل الاسم، الإيميل، العنوان، ومعلومات الضرائب لضمان صحة الفواتير قانونياً."
            />
            <div className="bg-indigo-900 rounded-2xl p-6 text-white flex flex-col justify-center items-center text-center">
               <Zap className="text-yellow-400 mb-2" size={32} />
               <div className="font-bold text-lg leading-tight">كل هذا بدون أي سطر كود من طرفك! 😮</div>
            </div>
          </div>
        </div>
      </div>

      {/* Webhook Strategy Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <ShieldCheck className="text-emerald-400" />
            استراتيجية استقبال الـ Webhooks (المزامنة)
          </h3>
          
          <div className="space-y-10">
            <div className="flex gap-6 items-start">
              <div className="bg-indigo-500/20 text-indigo-400 p-3 rounded-xl border border-indigo-500/30">
                <Zap size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2 text-indigo-300">أول دفعة (First Payment)</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  راقب حدث <code>checkout.session.completed</code>. بمجرد وصوله، أنشئ سجل المستخدم في قاعدة بياناتك وفعّل اشتراكه. لا تعتمد أبداً على صفحة "Success" لأن المستخدم قد يغلقها.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-xl border border-emerald-500/30">
                <RefreshCcw size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2 text-emerald-300">الترقية المباشرة (Instant Upgrade)</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  عند تغيير الخطة في الـ Portal، ابحث عن <code>customer.subscription.updated</code>. قارن الـ <code>plan_id</code> الجديد بالقديم وحدّث الـ SaaS الخاص بك فوراً لمنح الميزات الجديدة.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-red-500/20 text-red-400 p-3 rounded-xl border border-red-500/30">
                <Ban size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2 text-red-300">إلغاء أو فشل الدفع</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  حدث <code>customer.subscription.deleted</code> يعني أن الاشتراك انتهى. عطّل وصول المستخدم فوراً. أما <code>invoice.payment_failed</code> فيعني أنه يجب تنبيه المستخدم لتحديث بطاقته.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-indigo-600 rounded-3xl p-8 text-white">
            <Info className="mb-4 opacity-70" size={32} />
            <h4 className="text-xl font-bold mb-4">نصيحة ذهبية ✨</h4>
            <p className="text-indigo-100 text-sm leading-relaxed">
              اجعل نظامك "Webhook-Driven". أي تغيير في قاعدة بياناتك يجب أن يكون رد فعل (Trigger) قادم من Stripe حصراً. هذا يضمن أن بياناتك مطابقة للواقع البنكي 100%.
            </p>
          </div>
          
          <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4 font-bold text-slate-900">
              <Database size={20} className="text-indigo-600" />
              قاعدة البيانات المقترحة
            </div>
            <div className="space-y-2 text-xs font-mono bg-slate-50 p-4 rounded-xl text-slate-600">
               <div>user_id: 123</div>
               <div>stripe_customer_id: cus_...</div>
               <div>stripe_subscription_id: sub_...</div>
               <div className="text-indigo-600 font-bold">plan_status: "active"</div>
               <div className="text-indigo-600 font-bold">plan_id: "pro_yearly"</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4 text-2xl">
      {icon}
    </div>
    <h5 className="font-bold text-slate-900 mb-2">{title}</h5>
    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

export default BestPractices;
