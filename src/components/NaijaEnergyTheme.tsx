import React, { useState } from 'react';
import { DataPlan, ThemeType } from '../types';
import { NETWORKS, TESTIMONIALS, FAQS } from '../data';
import ProfitCalculator from './ProfitCalculator';
import ContactSection from './ContactSection';
import { 
  Zap, Star, Shield, Smartphone, Heart, ChevronRight, HelpCircle, 
  MessageSquare, Layers, Download, Check, RefreshCw 
} from 'lucide-react';

interface ThemeProps {
  plans: DataPlan[];
  onSelectPlan: (plan: DataPlan) => void;
}

export default function NaijaEnergyTheme({ plans, onSelectPlan }: ThemeProps) {
  // Brand Focus mode: dynamically sets the overall page vibe to the active carrier!
  const [carrierFocus, setCarrierFocus] = useState<'MTN' | 'Airtel' | 'Glo' | '9mobile'>('MTN');
  const [selectedType, setSelectedType] = useState<'ALL' | 'SME' | 'Corporate' | 'Gifting'>('ALL');
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const focusDetails = NETWORKS[carrierFocus];

  // Filter plans based on carrier focus OR general selection
  const filteredPlans = plans.filter(p => {
    const matchCarrier = p.network === carrierFocus;
    const matchType = selectedType === 'ALL' || p.type === selectedType;
    return matchCarrier && matchType;
  });

  const formatNaira = (value: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(value);
  };

  // Helper styles based on carrier focus
  const getHeroThemeStyles = () => {
    switch (carrierFocus) {
      case 'MTN':
        return {
          bannerBg: 'bg-amber-400 text-slate-950',
          pillBg: 'bg-slate-950 text-amber-400',
          btnPrimary: 'bg-slate-950 hover:bg-slate-900 text-amber-400 shadow-xl shadow-amber-400/20',
          glowColor: 'bg-amber-400/20',
          badgeText: 'text-amber-500 bg-amber-50'
        };
      case 'Airtel':
        return {
          bannerBg: 'bg-red-600 text-white',
          pillBg: 'bg-white text-red-600',
          btnPrimary: 'bg-slate-950 hover:bg-slate-900 text-white shadow-xl shadow-red-500/20',
          glowColor: 'bg-red-500/20',
          badgeText: 'text-red-500 bg-red-50'
        };
      case 'Glo':
        return {
          bannerBg: 'bg-emerald-500 text-white',
          pillBg: 'bg-slate-950 text-emerald-400',
          btnPrimary: 'bg-slate-950 hover:bg-slate-900 text-emerald-400 shadow-xl shadow-emerald-500/20',
          glowColor: 'bg-emerald-500/20',
          badgeText: 'text-emerald-500 bg-emerald-50'
        };
      case '9mobile':
        return {
          bannerBg: 'bg-emerald-950 text-white',
          pillBg: 'bg-emerald-400 text-emerald-950',
          btnPrimary: 'bg-emerald-400 hover:bg-emerald-300 text-emerald-950 shadow-xl shadow-emerald-950/20',
          glowColor: 'bg-emerald-900/20',
          badgeText: 'text-emerald-900 bg-emerald-50'
        };
    }
  };

  const themeStyles = getHeroThemeStyles();

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 transition-colors duration-500">
      
      {/* Floating Carrier Switcher bar at the top */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-orange-100 py-3.5 px-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-ping shrink-0" />
            <span className="text-xs font-black tracking-tight text-slate-900 uppercase">
              Brand Switcher: Tap network to change UI theme!
            </span>
          </div>

          {/* Quick theme toggles */}
          <div className="flex gap-2">
            {(['MTN', 'Airtel', 'Glo', '9mobile'] as const).map((net) => {
              const details = NETWORKS[net];
              const isActive = carrierFocus === net;
              return (
                <button
                  key={net}
                  id={`focus-${net}`}
                  onClick={() => setCarrierFocus(net)}
                  className={`flex items-center gap-1 text-xs font-black px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
                    isActive 
                      ? 'shadow-md scale-105' 
                      : 'bg-white border-slate-200 text-slate-500 opacity-60 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: isActive ? details.color : '',
                    borderColor: isActive ? details.color : '',
                    color: isActive ? (net === 'MTN' ? '#000' : '#fff') : ''
                  }}
                >
                  <span className="w-2 h-2 rounded-full bg-white/40 shrink-0" />
                  {net}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Glow vector shapes */}
        <div className={`absolute top-1/4 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-colors duration-500 -z-10 ${themeStyles.glowColor}`} />
        <div className={`absolute bottom-1/4 left-0 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-colors duration-500 -z-10 ${themeStyles.glowColor}`} />

        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Dynamic Intro Banner */}
            <div className="lg:col-span-7 space-y-6">
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full border transition-colors duration-500 ${themeStyles.pillBg}`}>
                <Zap className="w-3.5 h-3.5" />
                <span>NO LOGIN OR REGISTRATION REQUIRED!</span>
              </span>

              <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.08]">
                Get the cheapest <span className="underline decoration-wavy decoration-orange-400">{carrierFocus}</span> data packages instantly!
              </h1>
              
              <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-xl">
                We buy in extreme bulk directly from <span className="font-bold text-slate-950">{carrierFocus}</span> server portals and split the discounts back to you. Buy SME & CG data packs instantly with absolutely no registration, no login, and no passwords.
              </p>

              {/* Bullet features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-slate-700">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-black">✓</span>
                  <span>Credit deliveries in &lt; 15 seconds</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-black">✓</span>
                  <span>No registration or signups needed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-black">✓</span>
                  <span>Direct checkout per transaction</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-black">✓</span>
                  <span>24/7 Automated dispatch lines</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="#vibrant-cards" 
                  className={`font-black py-3.5 px-7 rounded-2xl text-sm tracking-tight transition-all duration-300 ${themeStyles.btnPrimary}`}
                >
                  Shop {carrierFocus} Pricing
                </a>
                <a href="#vibrant-contact" className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold py-3.5 px-6 rounded-2xl text-sm flex items-center gap-1.5 shadow-xs">
                  Contact Support
                </a>
              </div>
            </div>

            {/* Visual Phone Preview of active carrier */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px]">
                {/* Floating graphic */}
                <div className={`absolute -top-6 -right-6 p-4 rounded-3xl text-slate-950 font-black text-center shadow-lg transform rotate-6 animate-pulse transition-colors duration-500 ${themeStyles.bannerBg}`}>
                  <span className="text-xs uppercase tracking-wider block">Wholesale rate</span>
                  <span className="text-2xl font-black block">From ₦180/GB</span>
                </div>

                {/* Simulated Smartphone container */}
                <div className="bg-slate-900 rounded-[40px] p-4.5 shadow-2xl border-4 border-slate-800">
                  <div className="bg-white rounded-[32px] overflow-hidden">
                    {/* Phone Screen header */}
                    <div className="p-4 flex items-center justify-between text-white transition-colors duration-500" style={{ backgroundColor: focusDetails.color }}>
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center font-black text-xs">
                          {carrierFocus.substring(0, 2)}
                        </span>
                        <div>
                          <span className="text-xs font-black block text-slate-950">{carrierFocus} Channel</span>
                          <span className="text-[9px] block text-slate-950/70 font-semibold">Uptime: 99.9%</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold bg-slate-950 text-white px-2 py-0.5 rounded-md">AUTO</span>
                    </div>

                    {/* Quick Mock Dashboard content */}
                    <div className="p-4 space-y-3.5">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Your Available Credit Balance</span>
                        <span className="text-xl font-black text-slate-900 block">₦48,250.00</span>
                      </div>

                      <div className="border border-dashed border-slate-200 rounded-xl p-3 bg-slate-50 space-y-2">
                        <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold">
                          <span>RECENT TRANSACTIONS</span>
                          <span className="text-green-600">ACTIVE</span>
                        </div>
                        <div className="space-y-1.5 text-xs">
                          <div className="flex justify-between font-medium">
                            <span className="text-slate-600">0803***9429</span>
                            <span className="text-slate-900 font-bold">+1.0GB SME</span>
                          </div>
                          <div className="flex justify-between font-medium">
                            <span className="text-slate-600">0815***1102</span>
                            <span className="text-slate-900 font-bold">+5.0GB SME</span>
                          </div>
                        </div>
                      </div>

                      {/* Mock credit action */}
                      <button className="w-full py-2 bg-slate-950 text-white font-bold rounded-xl text-xs hover:opacity-90">
                        Quick Fund Wallet
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing lists organized by tabs */}
      <section id="vibrant-cards" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 space-y-12">
          
          <div className="text-center space-y-2">
            <span className={`inline-block text-[10px] font-bold tracking-widest uppercase text-orange-600 bg-orange-50 px-3.5 py-1 rounded-full border border-orange-100`}>
              TARIFF CARDS
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Active {carrierFocus} Wholesale Plans
            </h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Our automated {carrierFocus} server routes SME and Corporate data pools instantly. Click on any card below to credit a subscriber.
            </p>
          </div>

          {/* Plan Type Selector Capsules */}
          <div className="flex justify-center border-b border-slate-100 pb-6">
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/50">
              {(['ALL', 'SME', 'Corporate', 'Gifting'] as const).map(t => (
                <button
                  key={t}
                  id={`vibrant-pills-${t}`}
                  onClick={() => setSelectedType(t)}
                  className={`text-xs font-bold py-1.5 px-4 rounded-lg transition-all ${
                    selectedType === t
                      ? 'bg-white text-slate-950 shadow-sm font-extrabold'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  {t === 'ALL' ? 'All Plans' : t === 'Corporate' ? 'Corporate' : t}
                </button>
              ))}
            </div>
          </div>

          {/* Price Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlans.map((plan) => (
              <div 
                key={plan.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden relative flex flex-col justify-between"
              >
                {/* Visual badge highlight */}
                <div className="h-2 w-full" style={{ backgroundColor: focusDetails.color }} />

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-orange-600 bg-orange-50 border border-orange-100 px-2.5 py-0.5 rounded-full uppercase">
                      {plan.type} DATA
                    </span>
                    {plan.isPopular && (
                      <span className="text-[10px] font-extrabold bg-amber-400 text-black px-2 py-0.5 rounded-md tracking-wider">
                        POPULAR
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">{plan.size}</h3>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xl font-black text-slate-950">{formatNaira(plan.price)}</span>
                      <span className="text-xs text-slate-400 line-through">{formatNaira(plan.originalPrice)}</span>
                      <span className="text-[10px] text-green-600 font-bold bg-green-50 px-1.5 py-0.5 rounded-md">
                        Save {Math.round(((plan.originalPrice - plan.price) / plan.originalPrice) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Features metadata list */}
                  <div className="border-t border-slate-100 pt-4 space-y-2 text-xs font-semibold text-slate-600">
                    <div className="flex justify-between items-center">
                      <span>Validity Term</span>
                      <span className="text-slate-900 font-bold bg-slate-50 px-2 py-0.5 rounded-md">{plan.validity}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Balance Check USSD</span>
                      <span className="text-slate-400 font-mono text-[10px] bg-slate-100 px-1.5 py-0.5 rounded-md">{plan.ussdCode}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Gateway Router</span>
                      <span className="text-emerald-600 flex items-center gap-0.5 text-[10px]">
                        <Zap className="w-3.5 h-3.5" /> High Speed
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    id={`buy-vibrant-plan-${plan.id}`}
                    onClick={() => onSelectPlan(plan)}
                    className="w-full py-3 text-xs font-bold text-slate-950 rounded-2xl text-center shadow-xs border border-slate-200 hover:border-transparent transition-all duration-200"
                    style={{
                      backgroundColor: focusDetails.color,
                    }}
                  >
                    Send {plan.size} {carrierFocus} Bundle
                  </button>
                </div>
              </div>
            ))}

            {filteredPlans.length === 0 && (
              <div className="col-span-full py-16 text-center space-y-3 bg-slate-50 rounded-3xl border border-orange-100">
                <HelpCircle className="w-10 h-10 text-orange-200 mx-auto" />
                <h4 className="text-slate-800 font-bold">No active tariff cards found</h4>
                <p className="text-slate-400 text-xs">Try selecting a different category filter above.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Embedded Profit Calculator */}
      <section id="vibrant-calc" className="py-20 bg-orange-50/50 border-y border-orange-100/50">
        <div className="max-w-4xl mx-auto px-4">
          <ProfitCalculator theme="vibrant" />
        </div>
      </section>

      {/* Contact Support Section */}
      <section id="vibrant-contact" className="py-20 bg-orange-50/20 border-t border-b border-orange-100/40">
        <div className="max-w-6xl mx-auto px-4">
          <ContactSection theme="vibrant" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900">What Nigerian Resellers are Saying</h2>
            <p className="text-slate-500 text-sm">Join thousands of students and telecom agents fueling their monthly hustle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col justify-between hover:scale-[1.01] transition-all duration-200">
                <p className="text-slate-600 text-xs leading-relaxed italic">"{t.content}"</p>
                
                <div className="flex items-center gap-3 pt-6 border-t border-slate-200/50 mt-6">
                  <img src={t.avatarUrl} alt={t.name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover bg-slate-100" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900">{t.name}</h4>
                    <p className="text-[10px] text-slate-400 font-semibold">{t.role} • <span className="text-amber-600 font-bold">{t.location}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 bg-slate-50 border-t border-orange-100/30">
        <div className="max-w-3xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900">Have Questions? We got answers.</h2>
            <p className="text-slate-500 text-sm">Review typical inquiries from data resellers starting out.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                  <button
                    id={`vibrant-faq-btn-${faq.id}`}
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full py-4.5 px-6 flex items-center justify-between text-left transition-colors"
                  >
                    <span className="font-extrabold text-slate-800 text-sm">{faq.question}</span>
                    <span className="text-orange-500 text-lg font-black">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="py-4 px-6 bg-orange-50/20 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-8">
          <div className="flex justify-center items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center font-black text-slate-950 text-base">N</div>
            <span className="text-white font-black tracking-tight text-lg">NaijaData Energy Hub</span>
          </div>
          
          <p className="text-xs max-w-xl mx-auto leading-relaxed">
            NaijaData is an independent VTU distribution gateway and has no direct affiliation with the corporate entities of MTN Nigeria, Airtel Networks, Globacom Ltd, or EMTS Ltd (9mobile). All network logos are copyrighted assets of their respective networks.
          </p>

          <div className="text-[11px] text-slate-600 font-medium">
            © 2026 NaijaData Ltd. Registered in Nigeria RC-1849204. Crafted for premium digital distribution.
          </div>
        </div>
      </footer>

    </div>
  );
}
