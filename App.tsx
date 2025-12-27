
import React, { useState } from 'react';
import { 
  CreditCard, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Clock, 
  AlertTriangle, 
  Zap, 
  Settings,
  Layers,
  Info,
  Calendar,
  XCircle,
  ExternalLink,
  ShieldCheck,
  RefreshCcw,
  CheckCircle2,
  Milestone,
  Route,
  Menu
} from 'lucide-react';
import { SCENARIOS, PLANS } from './constants';
import ProrationSimulator from './components/ProrationSimulator';
import WebhookFlow from './components/WebhookFlow';
import BestPractices from './components/BestPractices';
import SaaSLifecycle from './components/SaaSLifecycle';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lifecycle' | 'best_practices' | 'simulator' | 'scenarios' | 'webhooks'>('lifecycle');

  const tabs = [
    { id: 'lifecycle', label: 'دورة حياة المشترك' },
    { id: 'best_practices', label: 'أفضل الممارسات (Portal)' },
    { id: 'simulator', label: 'محاكي الترقية والتخفيض' },
    { id: 'scenarios', label: 'سيناريوهات الفوترة' },
    { id: 'webhooks', label: 'هندسة الـ Webhooks' },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/30">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center py-4 lg:h-24">
            <div className="flex items-center gap-4 mb-6 lg:mb-0">
              <div className="w-14 h-14 stripe-gradient rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
                <CreditCard size={32} />
              </div>
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Stripe SaaS Masterclass</h1>
                <span className="text-xs text-indigo-600 font-black uppercase tracking-widest mt-1 block">Advanced Billing Architecture</span>
              </div>
            </div>
            
            {/* Main Nav - Desktop & Tablet */}
            <nav className="flex items-center p-1 bg-slate-100/80 rounded-2xl backdrop-blur-md border border-slate-200 overflow-x-auto no-scrollbar max-w-full">
              {tabs.map((tab) => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-sm font-black transition-all px-6 py-3 rounded-xl whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tab.id 
                    ? 'bg-white text-indigo-600 shadow-sm border border-indigo-100' 
                    : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.id === 'lifecycle' && <Milestone size={16} />}
                  {tab.id === 'simulator' && <RefreshCcw size={16} />}
                  {tab.id === 'best_practices' && <Settings size={16} />}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'lifecycle' && (
          <section className="bg-slate-900 text-white py-12 lg:py-16 relative overflow-hidden">
             <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
             </div>
             <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-300 text-xs font-black mb-6">
                  <Route size={14} />
                  <span>دليل دورة حياة المشترك</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-4">من الصفر حتى الإلغاء</h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto italic">خارطة طريق كاملة لكل ما يمكن أن يحدث مع مشترك الـ SaaS</p>
             </div>
          </section>
        )}

        <div className="max-w-7xl mx-auto px-4 py-12 w-full">
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            {activeTab === 'lifecycle' && <SaaSLifecycle />}
            {activeTab === 'best_practices' && <BestPractices />}
            {activeTab === 'simulator' && (
               <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 overflow-hidden border border-slate-100">
                  <ProrationSimulator />
               </div>
            )}
            {activeTab === 'scenarios' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {SCENARIOS.map((scenario) => (
                  <div key={scenario.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:bg-indigo-50 transition-colors"></div>
                    <div className="relative z-10">
                      <div className="flex items-start gap-6 mb-8">
                        <div className="p-5 bg-slate-900 text-white rounded-2xl group-hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200">
                          {scenario.icon === 'ArrowUpCircle' && <ArrowUpCircle size={32} />}
                          {scenario.icon === 'ArrowDownCircle' && <ArrowDownCircle size={32} />}
                          {scenario.icon === 'Clock' && <Clock size={32} />}
                          {scenario.icon === 'AlertTriangle' && <AlertTriangle size={32} />}
                          {scenario.icon === 'Calendar' && <Calendar size={32} />}
                          {scenario.icon === 'XCircle' && <XCircle size={32} />}
                          {scenario.icon === 'RefreshCcw' && <RefreshCcw size={32} />}
                        </div>
                        <div>
                          <h3 className="text-2xl font-black text-slate-900 leading-tight">{scenario.title}</h3>
                          <p className="text-slate-500 mt-2 text-sm leading-relaxed">{scenario.description}</p>
                        </div>
                      </div>
                      <div className="space-y-4 mb-10 text-right bg-slate-50/80 p-8 rounded-3xl border border-slate-100">
                        {scenario.details.map((detail, i) => (
                          <div key={i} className="flex items-start gap-4 text-sm text-slate-700 leading-relaxed font-bold">
                            <CheckCircle2 size={16} className="text-indigo-500 mt-1 flex-shrink-0" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 block">Events Logged:</span>
                          <div className="flex flex-wrap gap-2">
                            {scenario.webhookEvents.map(event => (
                              <span key={event} className="px-3 py-1 bg-white text-slate-700 rounded-lg text-[10px] font-mono font-bold border border-slate-200">
                                {event}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'webhooks' && <WebhookFlow />}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
             <div className="text-center md:text-right">
                <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
                  <div className="w-8 h-8 stripe-gradient rounded-lg"></div>
                  <span className="font-black text-slate-900">Stripe SaaS Masterclass</span>
                </div>
                <p className="text-slate-500 text-sm font-bold">المرجع الأول لمهندسي SaaS لعام 2024</p>
             </div>
             <div className="flex flex-wrap justify-center gap-8">
               <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-xs font-black uppercase tracking-widest">Documentation</a>
               <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-xs font-black uppercase tracking-widest">API Samples</a>
               <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-xs font-black uppercase tracking-widest">Github</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
