import React, { useState } from 'react';
import { DataPlan, ThemeType } from '../types';
import { NETWORKS, TESTIMONIALS, FAQS } from '../data';
import ProfitCalculator from './ProfitCalculator';
import ContactSection from './ContactSection';
import { 
  Zap, ShieldCheck, Cpu, ChevronDown, Check, Smartphone, Users, HelpCircle, 
  ArrowRight, Sparkles, Star, Award, Landmark 
} from 'lucide-react';

interface ThemeProps {
  plans: DataPlan[];
  onSelectPlan: (plan: DataPlan) => void;
}

export default function FintechTheme({ plans, onSelectPlan }: ThemeProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const formatNaira = (value: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Mini top-bar */}
      <div className="bg-slate-900 text-slate-400 py-1.5 px-4 text-xs font-semibold text-center flex items-center justify-center gap-2">
        <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold animate-pulse">Live</span>
        <span>Automated SME & Corporate VTU credit servers fully operational. No account or registration required.</span>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 bg-white border-b border-slate-100 overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />
        
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center space-y-8">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-bold border border-emerald-100">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>No Account or Registration Required - Buy Instantly!</span>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-950 leading-[1.1]">
              Instant cheap data for <span className="text-emerald-600 relative inline-block">all devices<span className="absolute left-0 bottom-1 w-full h-1 bg-emerald-100 -z-10" /></span>
            </h1>
            <p className="text-slate-500 text-base md:text-xl leading-relaxed max-w-2xl mx-auto">
              Buy cheap SME & Corporate Gifting data across MTN, Airtel, Glo, & 9mobile. No passwords, no signups, no logins. Enter your number, pay securely, and get credited in seconds.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6">
            {[
              { label: 'MTN SME 1GB', value: '₦245' },
              { label: 'Airtel CG 1GB', value: '₦255' },
              { label: 'Glo CG 1GB', value: '₦230' },
              { label: '9mobile CG 1GB', value: '₦180' }
            ].map((stat, i) => (
              <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-center items-center">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{stat.label}</span>
                <span className="text-xl font-bold text-slate-950 mt-1">{stat.value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="#price-list" className="bg-slate-950 text-white font-semibold py-3 px-6 rounded-xl hover:bg-slate-900 transition-colors duration-200 shadow-md inline-flex items-center gap-2">
              <span>View Data Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="bg-slate-100 text-slate-700 font-semibold py-3 px-6 rounded-xl hover:bg-slate-200 transition-colors duration-200 inline-flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>Contact Support</span>
            </a>
          </div>
        </div>
      </section>

      {/* Core Value Props */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Instant Automation',
                description: 'Our servers process SME and CG data allocations immediately. No manual delay, credited to lines in 30s.'
              },
              {
                icon: ShieldCheck,
                title: 'High-Uptime Failover',
                description: 'Connected directly to multiple telecoms portals (MTN, Airtel, Glo, 9mobile) to ensure fail-proof routing.'
              },
              {
                icon: Users,
                title: 'No Signups Required',
                description: 'We believe data should be frictionless. Pay directly per transaction. No passwords, wallets, or lock-ins.'
              }
            ].map((prop, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-xs space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <prop.icon className="w-6 h-6 shrink-0" />
                </div>
                <h3 className="text-lg font-bold text-slate-950">{prop.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Pricing Section */}
      <section id="price-list" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-md">
              Pricing Cards
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 tracking-tight">
              Cheap Nigeria Data Reselling Tariff
            </h2>
            <p className="text-slate-500 text-sm max-w-lg mx-auto">
              All 4 network price lists are displayed at a glance below. Click to purchase any data plan instantly.
            </p>
          </div>

          {/* Grid of 4 Network Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(['MTN', 'Airtel', 'Glo', '9mobile'] as const).map((net) => {
              const details = NETWORKS[net];
              const netPlans = plans.filter(p => p.network === net);
              return (
                <div 
                  key={net}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden relative group min-h-[500px]"
                >
                  {/* Brand Color Header Accents */}
                  <div className="h-2 w-full" style={{ backgroundColor: details.color }} />
                  
                  <div className="p-6 space-y-6">
                    {/* Carrier Info */}
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs text-white uppercase shadow-inner" style={{ backgroundColor: details.color }}>
                          {details.logo.substring(0, 2)}
                        </div>
                        <div>
                          <h4 className="text-base font-extrabold text-slate-900">{net}</h4>
                          <span className="text-[9px] text-slate-400 font-bold block uppercase">
                            Check: {details.ussdCheck.split(' or ')[0]}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price list */}
                    <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin">
                      {netPlans.map((plan) => (
                        <div 
                          key={plan.id}
                          className="p-3 bg-slate-50 hover:bg-emerald-50/20 border border-slate-150 rounded-2xl flex justify-between items-center transition-all duration-200"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1">
                              <span className="font-extrabold text-slate-950 text-sm">{plan.size}</span>
                              <span className="text-[8px] font-bold bg-white text-slate-400 px-1 border border-slate-200 rounded uppercase">
                                {plan.type === 'Corporate' ? 'CG' : plan.type}
                              </span>
                            </div>
                            <span className="text-[9px] text-slate-400 font-semibold block">{plan.validity}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <span className="text-emerald-600 font-black text-sm block">{formatNaira(plan.price)}</span>
                              <span className="text-[9px] text-slate-400 line-through block">{formatNaira(plan.originalPrice)}</span>
                            </div>
                            <button
                              id={`buy-plan-${plan.id}`}
                              onClick={() => onSelectPlan(plan)}
                              className="p-1.5 bg-slate-950 hover:bg-emerald-600 text-white hover:scale-105 rounded-xl transition-all"
                              title={`Buy ${plan.size}`}
                            >
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="px-6 pb-4 pt-2 border-t border-slate-50 text-center text-[10px] text-slate-400 font-bold">
                    🚀 Fully Automated VTU Delivery
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reseller Calculator & Profit Projection Section */}
      <section id="calculator" className="py-20 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4">
          <ProfitCalculator theme="fintech" />
        </div>
      </section>

      {/* Contact Support Section */}
      <section id="contact" className="py-20 bg-slate-100 border-t border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-4">
          <ContactSection theme="fintech" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-slate-950">Trusted by 10,000+ Nigerian Resellers</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">See how secondary school students, business owners, and software developers leverage our services.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col justify-between">
                <p className="text-slate-600 text-xs leading-relaxed italic">"{t.content}"</p>
                
                <div className="flex items-center gap-3 pt-6 border-t border-slate-100 mt-6">
                  <img src={t.avatarUrl} alt={t.name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover shrink-0 bg-slate-100" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900">{t.name}</h4>
                    <p className="text-[10px] text-slate-400 font-semibold">{t.role} • <span className="text-emerald-600">{t.location}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-slate-950">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm">Everything you need to know about starting your VTU reselling empire.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    id={`faq-btn-${faq.id}`}
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full py-4 px-5 bg-slate-50 hover:bg-slate-100/60 flex items-center justify-between text-left transition-colors"
                  >
                    <span className="font-bold text-slate-800 text-sm">{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="py-4 px-5 bg-white border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mini Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-6">
          <div className="flex justify-center items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-black text-white text-sm">ND</div>
            <span className="text-white font-extrabold tracking-tight">NaijaData Reseller</span>
          </div>
          <p className="text-xs max-w-md mx-auto">
            Authorized wholesale portal for SME & Corporate Gifting data in Nigeria. Powered by high-speed server gateways. All brand trademarks remain the intellectual property of MTN, Airtel, Glo, and 9mobile.
          </p>
          <div className="text-[10px] text-slate-600">
            © 2026 NaijaData Hub Ltd. All rights reserved. Registered under Nigerian Corporate Affairs Commission.
          </div>
        </div>
      </footer>

    </div>
  );
}
