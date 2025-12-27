
import React from 'react';
import { Cloud, ArrowLeftRight, Database, Bell, ShieldCheck, CheckCircle2 } from 'lucide-react';

const WebhookFlow: React.FC = () => {
  return (
    <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-sm border border-slate-100">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-slate-900 mb-4">كيف تضمن مزامنة الـ SaaS مع Stripe؟</h3>
        <p className="text-slate-500 max-w-2xl mx-auto italic">
          "لا تعتمد أبداً على المتصفح (Client-side) لتحديث قاعدة بياناتك، الـ Webhooks هي المصدر الوحيد والآمن للحقيقة."
        </p>
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 px-4 py-8">
        {/* Step 1: Stripe */}
        <div className="w-full md:w-64 bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center relative z-10 shadow-sm">
          <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200">
            <Cloud size={32} />
          </div>
          <h4 className="font-bold text-slate-900 mb-2">Stripe Server</h4>
          <p className="text-xs text-slate-500 italic">"أوكيه، المستخدم دفع أو غيّر خطته!"</p>
          <div className="mt-4 inline-block px-2 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-mono rounded font-bold">
            POST /api/webhook
          </div>
        </div>

        {/* Arrow 1 */}
        <div className="hidden md:block flex-grow border-t-2 border-dashed border-slate-200 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-indigo-500">
            <ArrowLeftRight size={20} />
          </div>
        </div>

        {/* Step 2: Verification */}
        <div className="w-full md:w-64 bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center relative z-10 shadow-sm">
          <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-200">
            <ShieldCheck size={32} />
          </div>
          <h4 className="font-bold text-slate-900 mb-2">التحقق الأمني</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            استخدام <code>signing secret</code> للتأكد أن الطلب قادم من Stripe وليس مخترقاً.
          </p>
        </div>

        {/* Arrow 2 */}
        <div className="hidden md:block flex-grow border-t-2 border-dashed border-slate-200 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-indigo-500">
            <ArrowLeftRight size={20} />
          </div>
        </div>

        {/* Step 3: Your App */}
        <div className="w-full md:w-64 bg-slate-900 text-white p-6 rounded-2xl text-center relative z-10 shadow-2xl scale-105 border-2 border-indigo-500">
          <div className="w-16 h-16 bg-white text-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <Database size={32} />
          </div>
          <h4 className="font-bold mb-2">تحديث الـ SaaS</h4>
          <p className="text-xs text-slate-300 leading-relaxed">تغيير حالة المستخدم في قاعدة بياناتك ومنحه الصلاحيات فوراً.</p>
          <div className="mt-4 flex justify-center">
            <CheckCircle2 size={16} className="text-emerald-400" />
          </div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 border-r-4 border-r-orange-500">
          <div className="flex items-center gap-3 mb-4 text-slate-900 font-bold">
            <Bell size={20} className="text-orange-500" />
            التنبيهات الفورية
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
             عند فشل الدفع، أرسل إيميلاً للمستخدم يحتوي على رابط الـ Portal ليحدّث بطاقته.
          </p>
        </div>
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 border-r-4 border-r-indigo-500">
          <div className="flex items-center gap-3 mb-4 text-slate-900 font-bold">
            <ShieldCheck size={20} className="text-indigo-500" />
            تجنب التكرار (Idempotency)
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            قد يرسل Stripe نفس الحدث مرتين، تأكد من تسجيل <code>event_id</code> لتجنب تنفيذ العملية مرتين.
          </p>
        </div>
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 border-r-4 border-r-blue-500">
          <div className="flex items-center gap-3 mb-4 text-slate-900 font-bold">
            <Cloud size={20} className="text-blue-500" />
            السرعة في الرد
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            رد بـ <code>200 OK</code> في أسرع وقت ممكن. إذا كانت معالجة البيانات تأخذ وقتاً، استخدم Queue/Background Job.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WebhookFlow;
