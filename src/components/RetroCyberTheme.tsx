import React, { useState } from 'react';
import { DataPlan, ThemeType } from '../types';
import { NETWORKS, TESTIMONIALS, FAQS } from '../data';
import ProfitCalculator from './ProfitCalculator';
import ContactSection from './ContactSection';
import { 
  Zap, Star, Smartphone, Terminal, HelpCircle, ArrowRight, CornerRightDown, Play 
} from 'lucide-react';

interface ThemeProps {
  plans: DataPlan[];
  onSelectPlan: (plan: DataPlan) => void;
}

export default function RetroCyberTheme({ plans, onSelectPlan }: ThemeProps) {
  const [selectedNetwork, setSelectedNetwork] = useState<'ALL' | 'MTN' | 'Airtel' | 'Glo' | '9mobile'>('ALL');
  const [selectedType, setSelectedType] = useState<'ALL' | 'SME' | 'Corporate' | 'Gifting'>('ALL');
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const filteredPlans = plans.filter(p => {
    const matchNet = selectedNetwork === 'ALL' || p.network === selectedNetwork;
    const matchType = selectedType === 'ALL' || p.type === selectedType;
    return matchNet && matchType;
  });

  const formatNaira = (value: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="bg-[#FFFDF3] min-h-screen text-black font-mono selection:bg-purple-300 selection:text-black">
      
      {/* Neo-brutalist alert banner */}
      <div className="bg-black text-white py-2 px-4 border-b-4 border-black font-bold text-center text-xs uppercase flex items-center justify-center gap-2">
        <span className="bg-yellow-400 text-black px-2 py-0.5 border-2 border-black font-black text-[10px] animate-pulse">LIVE</span>
        <span>VTU Automated SME Credit is fully functional. No registration or login required.</span>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24 border-b-4 border-black bg-purple-200 relative overflow-hidden">
        {/* Retro mesh lines pattern using CSS */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000c_1px,transparent_1px),linear-gradient(to_bottom,#0000000c_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Intro text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block bg-yellow-300 text-black font-black text-xs uppercase py-1 px-3 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                ★ NO REGISTRATION OR SIGNUPS NEEDED - BUY INSTANTLY
              </span>

              <h1 className="text-4xl md:text-7xl font-black tracking-tight text-black leading-none uppercase">
                NAIJA CHEAP <span className="bg-white px-2 border-4 border-black inline-block transform -rotate-2">DATA</span> VTU PORTAL
              </h1>

              <p className="text-base md:text-lg font-bold text-black/90 leading-relaxed max-w-xl">
                We distribute raw telecom bandwidth in bulk. MTN SME 1GB at ₦245. Buy SME & CG data packs instantly. Absolutely no registration, no login, and no passwords required. Just enter your phone number, pay, and get credited in seconds.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="#brutalist-cards" 
                  className="bg-black text-white hover:bg-yellow-300 hover:text-black font-black py-4 px-8 border-4 border-black text-sm tracking-wide uppercase transition-colors duration-150 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] inline-flex items-center gap-2"
                >
                  <span>GRID OF PRICE CARDS</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                
                <a 
                  href="#brutalist-contact" 
                  className="bg-white hover:bg-purple-100 text-black font-black py-4 px-6 border-4 border-black text-sm uppercase transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]"
                >
                  CONTACT SUPPORT
                </a>
              </div>
            </div>

            {/* Static Visual Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-yellow-100 border-4 border-black p-6 rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm space-y-4">
                <div className="flex items-center gap-2 border-b-4 border-black pb-3">
                  <Terminal className="w-5 h-5 text-black" />
                  <span className="font-black text-sm uppercase">WHOLESALE TARIFS</span>
                </div>
                <div className="space-y-2 text-xs font-bold text-black/80">
                  <p>✔ MTN SME 1GB: <span className="bg-emerald-300 px-1 border border-black">₦245</span> (Sells at ₦350)</p>
                  <p>✔ Airtel CG 1GB: <span className="bg-emerald-300 px-1 border border-black">₦255</span> (Sells at ₦350)</p>
                  <p>✔ Glo CG 1GB: <span className="bg-emerald-300 px-1 border border-black">₦230</span> (Sells at ₦300)</p>
                  <p>✔ 9mobile CG 1GB: <span className="bg-emerald-300 px-1 border border-black">₦180</span> (Sells at ₦250)</p>
                </div>
                <div className="bg-white p-3 border-2 border-black flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500 border border-black shrink-0 animate-ping" />
                  <span className="text-[10px] font-black uppercase">LOGIN-FREE DISPATCH: ACTIVE</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing lists organized by brutalist grid cards */}
      <section id="brutalist-cards" className="py-20 border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-4 space-y-12">
          
          {/* Header */}
          <div className="space-y-4 max-w-2xl">
            <div className="inline-block bg-emerald-300 text-black border-2 border-black font-black text-xs py-1 px-2 uppercase">
              WHOLESALE WHOOPING OFFERS
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-black">
              SELECT YOUR SUBSCRIBER TARIFF
            </h2>
            <div className="flex items-center gap-1 text-sm font-bold text-black/70">
              <CornerRightDown className="w-5 h-5" />
              <span>We don't hide pricing. Review raw rates and click buy.</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 items-start justify-between border-b-4 border-black pb-8">
            {/* Network button lists */}
            <div className="flex flex-wrap gap-2">
              {(['ALL', 'MTN', 'Airtel', 'Glo', '9mobile'] as const).map(net => (
                <button
                  key={net}
                  id={`retro-net-${net}`}
                  onClick={() => setSelectedNetwork(net)}
                  className={`font-black text-xs py-2.5 px-4 border-2 border-black transition-all ${
                    selectedNetwork === net 
                      ? 'bg-black text-white translate-x-[2px] translate-y-[2px] shadow-none' 
                      : 'bg-white text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-50'
                  }`}
                >
                  {net === 'ALL' ? 'ALL BRANDS' : net}
                </button>
              ))}
            </div>

            {/* Type selector */}
            <div className="flex flex-wrap gap-1 bg-white border-2 border-black p-1">
              {(['ALL', 'SME', 'Corporate', 'Gifting'] as const).map(t => (
                <button
                  key={t}
                  id={`retro-type-${t}`}
                  onClick={() => setSelectedType(t)}
                  className={`text-[10px] font-black py-1 px-3.5 transition-all uppercase ${
                    selectedType === t
                      ? 'bg-black text-white'
                      : 'text-black/60 hover:text-black hover:bg-yellow-50'
                  }`}
                >
                  {t === 'ALL' ? 'ALL TYPES' : t === 'Corporate' ? 'CORP GIFTING' : t}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlans.map((plan) => {
              const details = NETWORKS[plan.network];
              return (
                <div 
                  key={plan.id}
                  className="bg-white border-4 border-black p-6 rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  <div className="space-y-4">
                    {/* Network top label with flat color */}
                    <div className="flex justify-between items-center pb-3 border-b-2 border-black">
                      <span className="font-black text-xs uppercase bg-black text-white px-2 py-0.5">
                        {plan.network} • {plan.type}
                      </span>
                      {plan.isPopular && (
                        <span className="font-black text-[10px] bg-yellow-300 text-black border-2 border-black px-1.5 py-0.5">
                          BEST DEAL
                        </span>
                      )}
                    </div>

                    {/* Bandwidth gig size */}
                    <div className="space-y-1">
                      <span className="text-4xl font-black tracking-tight uppercase block">{plan.size}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-extrabold text-black bg-yellow-100 border border-black px-1.5">{formatNaira(plan.price)}</span>
                        <span className="text-xs text-black/50 line-through">{formatNaira(plan.originalPrice)}</span>
                      </div>
                    </div>

                    {/* Brutalist specs */}
                    <div className="bg-yellow-50 border-2 border-black p-3 space-y-1 text-xs">
                      <p>● VALIDITY: <span className="font-black">{plan.validity}</span></p>
                      <p>● USSD CHECK: <span className="font-black text-[10px] underline">{plan.ussdCode}</span></p>
                      <p>● DISPENSARY: <span className="font-black text-emerald-700 uppercase">100% AUTOMATED</span></p>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      id={`retro-buy-${plan.id}`}
                      onClick={() => onSelectPlan(plan)}
                      className="w-full bg-black hover:bg-yellow-300 hover:text-black text-white font-black py-3 border-2 border-black text-xs uppercase tracking-wider transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                    >
                      Discharge {plan.size} Bundle
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredPlans.length === 0 && (
              <div className="col-span-full py-16 bg-yellow-50 border-4 border-dashed border-black text-center space-y-3">
                <HelpCircle className="w-12 h-12 text-black mx-auto" />
                <h4 className="font-black text-black uppercase">Tariffs Empty</h4>
                <p className="text-black/60 text-xs font-medium">Try toggling other carrier buttons above.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="brutalist-calc" className="py-20 border-b-4 border-black bg-lime-100">
        <div className="max-w-4xl mx-auto px-4">
          <ProfitCalculator theme="neobrutalist" />
        </div>
      </section>

      {/* Contact Support Section */}
      <section id="brutalist-contact" className="py-20 border-b-4 border-black bg-[#FFFDF3]">
        <div className="max-w-6xl mx-auto px-4">
          <ContactSection theme="neobrutalist" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 border-b-4 border-black bg-purple-100">
        <div className="max-w-6xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black uppercase">TRUSTED RESELLER REVIEWS</h2>
            <p className="text-black/70 text-xs font-bold uppercase">Real testimonies from actual bulk buyers inside Nigeria.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-6 border-4 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
                <p className="text-black/80 text-xs font-bold leading-relaxed italic">"{t.content}"</p>
                
                <div className="flex items-center gap-3 pt-4 border-t-2 border-black mt-6">
                  <img src={t.avatarUrl} alt={t.name} referrerPolicy="no-referrer" className="w-10 h-10 rounded-none border-2 border-black object-cover bg-slate-100" />
                  <div>
                    <h4 className="text-xs font-black text-black uppercase">{t.name}</h4>
                    <p className="text-[10px] text-black/60 font-black">{t.role} • <span className="bg-yellow-300 text-black px-1 border border-black">{t.location}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black uppercase">FAQ REPOSITORIES</h2>
            <p className="text-slate-600 text-xs font-bold uppercase">Answers to typical structural VTU queries.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className="border-4 border-black rounded-none overflow-hidden shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  <button
                    id={`retro-faq-btn-${faq.id}`}
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full py-4 px-5 bg-yellow-100 hover:bg-yellow-200 flex items-center justify-between text-left font-black text-xs uppercase"
                  >
                    <span>{faq.question}</span>
                    <span className="font-black text-sm">{isOpen ? '▼' : '▲'}</span>
                  </button>
                  {isOpen && (
                    <div className="py-4 px-5 bg-white border-t-2 border-black text-xs text-black/80 leading-relaxed font-bold">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brutalist Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-6">
          <span className="inline-block bg-yellow-300 text-black font-black text-sm px-4 py-2 border-2 border-black transform rotate-1">
            NAIJA CHEAP DATA RESELLER
          </span>
          <p className="text-xs text-white/70 max-w-md mx-auto leading-normal font-bold">
            Automated bandwidth pipelines for MTN SME, Airtel Corporate Gifting, Glo heavy bundles, and 9mobile corporate data. Trademarks remain registered property of the carrier conglomerates.
          </p>
          <div className="text-[10px] text-white/50 font-bold">
            © 2026 NAIJADATA. BLACK BOX TECH. REG: RC-1849204. ALL RIGHTS DISCHARGED.
          </div>
        </div>
      </footer>

    </div>
  );
}
