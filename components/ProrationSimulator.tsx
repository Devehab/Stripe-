
import React, { useState, useMemo } from 'react';
import { Info, HelpCircle, Receipt, Calendar, CreditCard, ArrowLeftRight, TrendingUp, TrendingDown } from 'lucide-react';
import { PLANS } from '../constants';
import { ProrationResult } from '../types';

const ProrationSimulator: React.FC = () => {
  const [dayOfMonth, setDayOfMonth] = useState<number>(15);
  const [isUpgrade, setIsUpgrade] = useState<boolean>(true);

  const currentPlan = isUpgrade ? PLANS[0] : PLANS[1];
  const newPlan = isUpgrade ? PLANS[1] : PLANS[0];

  const results: ProrationResult = useMemo(() => {
    const totalDays = 30;
    const daysPassed = dayOfMonth;
    const daysRemaining = totalDays - dayOfMonth;

    const usedValueCurrent = (currentPlan.price / totalDays) * daysPassed;
    const remainingCredit = currentPlan.price - usedValueCurrent;
    const costNewPlanRemainder = (newPlan.price / totalDays) * daysRemaining;
    
    // In Stripe, if credit is more than the cost (downgrade), totalDueNow is 0
    const totalDueNow = Math.max(0, costNewPlanRemainder - remainingCredit);
    const unusedCreditRemaining = Math.max(0, remainingCredit - costNewPlanRemainder);

    return {
      remainingCurrentPlanCredit: remainingCredit,
      costNewPlanRemainder,
      totalDueNow,
      daysPassed,
      daysRemaining,
      unusedCreditRemaining // Added conceptually for logic explanation
    };
  }, [dayOfMonth, currentPlan.price, newPlan.price]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2">
      {/* Simulation Controls */}
      <div className="p-8 lg:p-12 bg-white">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">محاكي التغيير التفاعلي</h3>
            <p className="text-slate-500 text-sm">جرب الترقية أو التخفيض لترى الفرق في الحسابات المالية.</p>
          </div>
          <button 
            onClick={() => setIsUpgrade(!isUpgrade)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-bold hover:bg-indigo-100 transition-colors border border-indigo-100"
          >
            <ArrowLeftRight size={18} />
            {isUpgrade ? 'تبديل للتخفيض (Downgrade)' : 'تبديل للترقية (Upgrade)'}
          </button>
        </div>

        <div className="space-y-10">
          {/* Plans Preview */}
          <div className="flex items-center justify-between gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100 relative overflow-hidden group">
            <div className={`absolute top-0 left-0 w-1 h-full ${isUpgrade ? 'bg-indigo-500' : 'bg-orange-500'}`}></div>
            <div className="text-center flex-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">الخطة الحالية</span>
              <div className="font-bold text-slate-900">{currentPlan.name}</div>
              <div className="text-slate-500 text-xl font-black">${currentPlan.price}<span className="text-xs text-slate-400">/mo</span></div>
            </div>
            <div className="w-12 h-12 flex items-center justify-center bg-white rounded-2xl shadow-sm border border-slate-100">
               {isUpgrade ? <TrendingUp className="text-indigo-500" /> : <TrendingDown className="text-orange-500" />}
            </div>
            <div className="text-center flex-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">الخطة الجديدة</span>
              <div className="font-bold text-slate-900">{newPlan.name}</div>
              <div className={`${isUpgrade ? 'text-indigo-600' : 'text-orange-600'} text-xl font-black`}>${newPlan.price}<span className="text-xs text-slate-400">/mo</span></div>
            </div>
          </div>

          {/* Day Selector */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Calendar size={16} className="text-indigo-500" />
                اليوم الذي تم فيه طلب التغيير:
              </label>
              <span className={`px-4 py-1 ${isUpgrade ? 'bg-indigo-600' : 'bg-orange-600'} text-white rounded-full text-sm font-black`}>يوم {dayOfMonth}</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="30" 
              value={dayOfMonth}
              onChange={(e) => setDayOfMonth(parseInt(e.target.value))}
              className={`w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer ${isUpgrade ? 'accent-indigo-600' : 'accent-orange-600'}`}
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-mono uppercase tracking-widest">
              <span>Day 1</span>
              <span>Day 30</span>
            </div>
          </div>

          {/* Logic Breakdown */}
          <div className="space-y-4 bg-slate-50 p-6 rounded-3xl border border-slate-100">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="w-8 h-8 rounded-xl bg-white shadow-sm flex items-center justify-center text-xs font-black text-slate-400 border border-slate-100">1</div>
              <p>استخدم من الخطة السابقة <span className="font-bold text-slate-900">{results.daysPassed} يوم</span>.</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="w-8 h-8 rounded-xl bg-white shadow-sm flex items-center justify-center text-xs font-black text-slate-400 border border-slate-100">2</div>
              <p>المبلغ المتبقي كـ "Credit": <span className="font-bold text-emerald-600">${results.remainingCurrentPlanCredit.toFixed(2)}</span></p>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="w-8 h-8 rounded-xl bg-white shadow-sm flex items-center justify-center text-xs font-black text-slate-400 border border-slate-100">3</div>
              <p>تكلفة الخطة الجديدة لـ <span className="font-bold text-slate-900">{results.daysRemaining} يوم</span>: <span className="font-bold text-indigo-600">${results.costNewPlanRemainder.toFixed(2)}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Invoice */}
      <div className="p-8 lg:p-12 bg-slate-50 border-r border-slate-100 flex flex-col justify-center items-center">
        <div className="max-w-sm w-full bg-white rounded-[2.5rem] shadow-2xl shadow-slate-300/50 border border-white p-10 relative overflow-hidden transition-all duration-500">
          {/* Stripe Branding Mockup */}
          <div className={`absolute top-0 left-0 right-0 h-1.5 ${isUpgrade ? 'bg-indigo-600' : 'bg-orange-500'}`} />
          
          <div className="flex justify-between items-start mb-10">
            <div>
              <div className={`w-14 h-14 ${isUpgrade ? 'bg-slate-900' : 'bg-orange-50'} rounded-2xl flex items-center justify-center text-white mb-4 shadow-xl`}>
                <Receipt size={28} className={isUpgrade ? 'text-white' : 'text-orange-600'} />
              </div>
              <h4 className="text-xl font-black text-slate-900">فاتورة Stripe</h4>
              <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-mono font-bold mt-1">INV-PRORATION-{(Math.random() * 1000).toFixed(0)}</p>
            </div>
            <div className="text-right">
              <span className={`inline-block px-3 py-1 ${results.totalDueNow > 0 ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'} text-[10px] font-black rounded-lg uppercase tracking-wider`}>
                {results.totalDueNow > 0 ? 'دفع فوري' : 'رصيد مستخدم'}
              </span>
            </div>
          </div>

          <div className="space-y-5 mb-10">
             <div className="flex justify-between text-sm items-center">
                <span className="text-slate-500 italic">Unused time on {currentPlan.name}</span>
                <span className="text-emerald-600 font-mono font-bold">-${results.remainingCurrentPlanCredit.toFixed(2)}</span>
             </div>
             <div className="flex justify-between text-sm items-center">
                <span className="text-slate-500 italic">Remaining time on {newPlan.name}</span>
                <span className="text-slate-900 font-mono font-bold">+${results.costNewPlanRemainder.toFixed(2)}</span>
             </div>
             {results.totalDueNow === 0 && (
               <div className="pt-4 border-t border-slate-100 flex justify-between text-xs text-emerald-600 font-bold">
                 <span>المتبقي في رصيد العميل (Balance):</span>
                 <span>${(results.remainingCurrentPlanCredit - results.costNewPlanRemainder).toFixed(2)}</span>
               </div>
             )}
          </div>

          <div className="pt-8 border-t border-dashed border-slate-200 flex justify-between items-center">
            <span className="text-sm font-black text-slate-400 uppercase tracking-widest">المجموع</span>
            <div className="text-right">
               <span className={`text-4xl font-black ${isUpgrade ? 'text-indigo-600' : 'text-slate-900'}`}>${results.totalDueNow.toFixed(2)}</span>
               <p className="text-[10px] text-slate-400 mt-1 font-bold">
                 {results.totalDueNow > 0 ? 'سيتم خصمه من البطاقة' : 'تمت تغطيته بالرصيد المتبقي'}
               </p>
            </div>
          </div>

          <button className={`w-full mt-10 py-5 ${isUpgrade ? 'bg-slate-900 hover:bg-black shadow-slate-900/20' : 'bg-orange-600 hover:bg-orange-700 shadow-orange-600/20'} text-white font-black rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 uppercase tracking-widest text-xs`}>
            <CreditCard size={20} />
            {isUpgrade ? 'تأكيد الترقية' : 'تأكيد التخفيض'}
          </button>
        </div>

        <div className={`mt-10 p-5 rounded-2xl border ${isUpgrade ? 'bg-blue-50 border-blue-100 text-blue-800' : 'bg-orange-50 border-orange-100 text-orange-800'} flex gap-4 max-w-sm`}>
          <Info className="shrink-0 mt-0.5" size={20} />
          <div className="text-xs leading-relaxed">
            <p className="font-bold mb-1">{isUpgrade ? 'في حال الترقية:' : 'في حال التخفيض:'}</p>
            {isUpgrade 
              ? 'يُخصم الفرق فوراً لضمان حصول المستخدم على الميزات الجديدة في اللحظة ذاتها.' 
              : 'Stripe لا يخصم مبلغاً جديداً، بل يحول المبلغ المتبقي لـ "رصيد" يُستخدم تلقائياً في الفواتير القادمة.'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProrationSimulator;
