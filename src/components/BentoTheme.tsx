import React, { useState } from 'react';
import { DataPlan, ThemeType } from '../types';
import { NETWORKS, TESTIMONIALS, FAQS, DATA_PLANS } from '../data';
import ProfitCalculator from './ProfitCalculator';
import ContactSection from './ContactSection';
import { 
  Zap, ShieldCheck, Cpu, ChevronDown, Check, Smartphone, Users, HelpCircle, 
  ArrowRight, Sparkles, Star, Award, ShieldAlert, ArrowUpRight, Copy, Terminal
} from 'lucide-react';

interface ThemeProps {
  plans: DataPlan[];
  onSelectPlan: (plan: DataPlan) => void;
}

export default function BentoTheme({ plans, onSelectPlan }: ThemeProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const formatNaira = (value: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900 pb-28">
      {/* Dynamic Alert Banner */}
      <div className="bg-indigo-900 text-indigo-100 py-2.5 px-4 text-xs font-semibold text-center flex items-center justify-center gap-2">
        <span className="bg-emerald-500 text-slate-950 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold animate-pulse">Online</span>
        <span>All SME and Corporate Gifting queues are live. Direct instant top-up is active with no login or account required.</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        
        {/* Navigation / Header */}
        <header className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <Zap className="w-5 h-5 text-white animate-bounce" />
            </div>
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
              NaijaData<span className="text-indigo-600">Bento</span>
            </span>
          </div>
          <nav className="flex gap-4 items-center">
            <a href="#plans-section" className="hidden sm:inline-block text-slate-600 font-semibold hover:text-indigo-600 text-sm">Tariffs</a>
            <a href="#calculator-bento" className="hidden sm:inline-block text-slate-600 font-semibold hover:text-indigo-600 text-sm">Profit Calculator</a>
            <a href="#contact-bento" className="hidden sm:inline-block text-slate-600 font-semibold hover:text-indigo-600 text-sm">Contact Support</a>
            <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-indigo-100">
              Bento Edition
            </span>
          </nav>
        </header>

        {/* Bento Grid Layout - Hero and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* 1. Hero Card (Left, Spans 8 columns on lg) */}
          <div className="lg:col-span-8 bg-indigo-600 rounded-[2rem] p-8 md:p-10 text-white flex flex-col justify-between relative overflow-hidden min-h-[340px] shadow-xl shadow-indigo-100/50">
            {/* Background vector orb shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500 rounded-full -ml-16 -mb-16 blur-2xl opacity-60" />

            <div className="relative z-10 space-y-4">
              <span className="px-3.5 py-1.5 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest inline-block backdrop-blur-xs">
                ⚡ No Login or Registration Required!
              </span>
              <h1 className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tight">
                Super cheap data.<br/>
                Instant top-up.<br/>
                <span className="text-indigo-200 underline decoration-indigo-300 decoration-wavy">No account needed.</span>
              </h1>
            </div>

            <div className="relative z-10 pt-6 space-y-4">
              <p className="text-indigo-100 text-sm md:text-base opacity-90 leading-relaxed max-w-md">
                Buy cheap SME & Corporate Gifting data across MTN, Airtel, Glo, & 9mobile instantly. No registration, no login, no stress. Just pay and get credited in &lt;15 seconds.
              </p>
              <div className="flex gap-3">
                <a 
                  href="#plans-section" 
                  className="bg-white text-indigo-600 hover:bg-indigo-50 font-extrabold py-3 px-6 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  Buy Bundles
                </a>
                <a 
                  href="#contact-bento" 
                  className="bg-indigo-700/50 text-white hover:bg-indigo-700 font-bold py-3 px-6 rounded-2xl text-xs uppercase tracking-wider transition-all"
                >
                  Get Help
                </a>
              </div>
            </div>
          </div>

          {/* 2. Quick Stats Card (Right, Spans 4 columns on lg) */}
          <div className="lg:col-span-4 bg-emerald-500 text-white rounded-[2rem] p-8 flex flex-col justify-between items-center text-center shadow-lg shadow-emerald-100 relative overflow-hidden min-h-[340px]">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mt-8 blur-lg" />
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-emerald-100 font-extrabold block">GATEWAY DISPATCH SPEED</span>
              <h3 className="text-4xl font-black">Real-Time</h3>
              <p className="text-emerald-50 text-xs leading-relaxed max-w-xs mx-auto">
                Direct integration with Nigerian telecom portals ensures that your line is credited instantly. No queue delay.
              </p>
            </div>
            <div className="w-full mt-4 space-y-1">
              <div className="flex justify-between text-[11px] font-bold text-emerald-100">
                <span>99.99% VTU UPTIME</span>
                <span>DELIVERED &lt;15s</span>
              </div>
              <div className="w-full h-2 bg-emerald-600/50 rounded-full overflow-hidden border border-emerald-400/20">
                <div className="w-[98%] h-full bg-white rounded-full animate-pulse" />
              </div>
            </div>
          </div>

        </div>

        {/* 4 Network Cards Section with Direct Price Lists */}
        <div id="plans-section" className="space-y-6 pt-4">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black text-indigo-600 uppercase tracking-widest block">No-Sign-Up Pricing</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Nigeria's Major Networks</h2>
            <p className="text-slate-500 text-sm">Select any high-speed data bundle directly from the 4 network cards below. Click to purchase instantly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['MTN', 'Airtel', 'Glo', '9mobile'] as const).map((net) => {
              const details = NETWORKS[net];
              const netPlans = plans.filter(p => p.network === net);
              return (
                <div 
                  key={net}
                  className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300 relative overflow-hidden group min-h-[460px]"
                >
                  {/* Subtle top indicator bar */}
                  <div className="absolute top-0 left-0 right-0 h-2" style={{ backgroundColor: details.color }} />
                  
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex justify-between items-center pb-4 border-b border-slate-50">
                      <div>
                        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0 animate-pulse" style={{ backgroundColor: details.color }} />
                          {net}
                        </h3>
                        <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{details.slogan.split(' - ')[0]}</p>
                      </div>
                      <span className="text-[9px] font-black uppercase bg-slate-50 text-slate-600 px-2 py-1 rounded-md border border-slate-100 shrink-0">
                        Check: {details.ussdCheck.split(' or ')[0]}
                      </span>
                    </div>

                    {/* Price list */}
                    <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin">
                      {netPlans.map((plan) => (
                        <div 
                          key={plan.id}
                          className="flex justify-between items-center p-3 bg-slate-50 hover:bg-indigo-50/40 rounded-xl border border-slate-100 transition-all"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1">
                              <span className="font-extrabold text-slate-900 text-sm">{plan.size}</span>
                              <span className="text-[8px] font-bold bg-white text-slate-400 px-1 rounded uppercase">
                                {plan.type === 'Corporate' ? 'CG' : plan.type}
                              </span>
                            </div>
                            <p className="text-[9px] text-slate-400 font-semibold">{plan.validity}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <span className="text-indigo-600 font-black text-sm block">{formatNaira(plan.price)}</span>
                              <span className="text-[9px] text-slate-400 line-through block">{formatNaira(plan.originalPrice)}</span>
                            </div>
                            <button
                              id={`bento-buy-${plan.id}`}
                              onClick={() => onSelectPlan(plan)}
                              className="p-1.5 bg-indigo-600 hover:bg-slate-900 text-white rounded-lg transition-all"
                              title={`Buy ${plan.size}`}
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-50 text-center text-[10px] text-slate-400 font-bold">
                    🚀 Fully Automated Credit
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. Interactive ROI Profit Tool Cell */}
        <div id="calculator-bento" className="pt-4">
          <ProfitCalculator theme="vibrant" />
        </div>

        {/* 6. Download Companion App Cell */}
        <div className="bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col md:flex-row justify-between items-center gap-6 min-h-[180px]">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-2">
              MOBILE COMPANION
            </span>
            <h3 className="text-2xl font-black leading-tight tracking-tight">
              Download Our Android APK Reseller App
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed mt-2">
              Log transactions, configure client prices, check USSD codes, and top-up client phone lines directly on your phone with zero hassle.
            </p>
          </div>

          <div className="flex items-center gap-4 p-4 bg-slate-800/40 rounded-2xl shrink-0">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Google Play Store</span>
              <span className="text-xs font-black text-slate-200">Coming soon • 4.9 ★ Rating</span>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div id="contact-bento" className="pt-8">
          <ContactSection theme="bento" />
        </div>

        {/* Testimonials */}
        <div className="space-y-6">
          <div className="flex justify-between items-end border-b border-slate-200 pb-3">
            <div>
              <span className="text-xs font-bold text-indigo-600 block uppercase">Real Partners</span>
              <h3 className="text-2xl font-black text-slate-950">Success Reseller Chronicles</h3>
            </div>
            <span className="text-xs text-slate-400 font-semibold uppercase">3 Real Stories</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-6 rounded-[1.5rem] border border-slate-150 flex flex-col justify-between shadow-xs">
                <p className="text-slate-600 text-xs leading-relaxed italic">"{t.content}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100 mt-4">
                  <img src={t.avatarUrl} alt={t.name} referrerPolicy="no-referrer" className="w-8 h-8 rounded-full object-cover shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{t.role} • {t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs Section */}
        <div className="space-y-6 max-w-4xl mx-auto">
          <div className="text-center space-y-1">
            <h3 className="text-xl font-bold text-slate-900">Need Guidance?</h3>
            <p className="text-slate-400 text-xs">Instantly resolve recurring questions on SME & Gifting balance routes.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
                  <button
                    id={`bento-faq-${faq.id}`}
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full py-4 px-6 flex items-center justify-between text-left transition-colors"
                  >
                    <span className="font-extrabold text-slate-800 text-xs">{faq.question}</span>
                    <span className="text-indigo-600 font-black">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="py-4 px-6 bg-slate-50 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-slate-400 tracking-widest uppercase gap-4">
          <div>© 2026 NAIJADATA BENTO CO. LIMITED</div>
          <div className="flex gap-4">
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
            <span className="text-indigo-600">Support: 0812-444-5555</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
