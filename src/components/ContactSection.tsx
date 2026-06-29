import React, { useState } from 'react';
import { ThemeType } from '../types';
import { Mail, Phone, Clock, MessageSquare, CheckCircle, Send, MapPin } from 'lucide-react';

interface ContactSectionProps {
  theme: ThemeType;
}

export default function ContactSection({ theme }: ContactSectionProps) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  // Base configurations based on theme
  const getThemeStyles = () => {
    switch (theme) {
      case 'bento':
        return {
          container: 'bg-white rounded-[2rem] p-8 border border-slate-150 shadow-sm',
          heading: 'text-2xl font-black text-slate-900',
          accentText: 'text-indigo-600',
          input: 'w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm transition-all',
          btn: 'w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100',
          card: 'bg-slate-50 rounded-2xl p-4 border border-slate-100'
        };
      case 'neobrutalist':
        return {
          container: 'bg-[#FFFDF3] border-4 border-black p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]',
          heading: 'text-3xl font-black text-black uppercase',
          accentText: 'bg-yellow-300 px-2 py-0.5 border border-black inline-block',
          input: 'w-full px-4 py-3 bg-white border-2 border-black rounded-none focus:outline-none font-bold text-sm',
          btn: 'w-full bg-black text-white hover:bg-yellow-300 hover:text-black font-black py-3.5 border-2 border-black uppercase transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-center gap-2',
          card: 'bg-yellow-50 border-2 border-black p-4'
        };
      case 'vibrant':
        return {
          container: 'bg-white rounded-3xl p-8 border border-orange-100 shadow-xl',
          heading: 'text-2xl font-black text-gray-900',
          accentText: 'text-orange-600',
          input: 'w-full px-4 py-3 bg-orange-50/20 border border-orange-100 rounded-2xl focus:ring-2 focus:ring-orange-400 focus:outline-none text-sm transition-all',
          btn: 'w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-95 text-white font-bold py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/10',
          card: 'bg-orange-50/30 rounded-2xl p-4 border border-orange-100/40'
        };
      default: // fintech
        return {
          container: 'bg-white rounded-2xl p-8 border border-slate-100 shadow-md',
          heading: 'text-2xl font-bold text-slate-950 tracking-tight',
          accentText: 'text-emerald-600',
          input: 'w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-1 focus:ring-emerald-500 focus:outline-none text-sm transition-all',
          btn: 'w-full bg-slate-950 hover:bg-slate-900 text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2',
          card: 'bg-slate-50 rounded-xl p-4 border border-slate-100'
        };
    }
  };

  const s = getThemeStyles();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Support Details (Spans 5 cols) */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <span className={`text-[10px] font-black uppercase tracking-widest block mb-2 ${s.accentText}`}>
            CUSTOMER SUPPORT
          </span>
          <h3 className={s.heading}>
            Got Questions or Network Issues? <span className={s.accentText}>Contact Us!</span>
          </h3>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed">
            Since there is no registration required, your transaction state is mapped directly to your phone number. Our support team is online 24/7 to resolve failed routes, refund transactions, or answer queries.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="space-y-4">
          <div className={`flex items-start gap-4 ${s.card}`}>
            <Phone className={`w-5 h-5 mt-1 shrink-0 ${s.accentText}`} />
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase">Phone & WhatsApp Hotline</h4>
              <p className="text-sm font-extrabold text-slate-800 mt-1">0812-444-5555</p>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Dial directly or send us a WhatsApp message</p>
            </div>
          </div>

          <div className={`flex items-start gap-4 ${s.card}`}>
            <Mail className={`w-5 h-5 mt-1 shrink-0 ${s.accentText}`} />
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase">Support Email</h4>
              <p className="text-sm font-extrabold text-slate-800 mt-1">support@naijadatahub.com</p>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Average email reply speed is under 20 minutes</p>
            </div>
          </div>

          <div className={`flex items-start gap-4 ${s.card}`}>
            <MapPin className={`w-5 h-5 mt-1 shrink-0 ${s.accentText}`} />
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase">Main Office</h4>
              <p className="text-sm font-extrabold text-slate-800 mt-1">24 Herbert Macaulay Way, Yaba, Lagos</p>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Nigeria CAC Corporate Registered Company</p>
            </div>
          </div>

          <div className={`flex items-start gap-4 ${s.card}`}>
            <Clock className={`w-5 h-5 mt-1 shrink-0 ${s.accentText}`} />
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase">Support Availability</h4>
              <p className="text-sm font-extrabold text-slate-800 mt-1">Monday - Sunday (24 Hours Live)</p>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Our automated servers and support team never sleep!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Container (Spans 7 cols) */}
      <div className="lg:col-span-7">
        <div className={s.container}>
          <div className="mb-6">
            <h4 className="text-lg font-bold text-slate-900">Direct Inquiry Form</h4>
            <p className="text-slate-400 text-xs mt-1">Fill out the fields below and our system agent will route your request directly.</p>
          </div>

          {submitted ? (
            <div className="py-12 px-6 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-900">Inquiry Received Successfully!</h4>
                <p className="text-slate-400 text-xs">Thank you for contacting NaijaData. A support agent will text or call you shortly.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={s.input}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 08031234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={s.input}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="e.g. johndoe@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={s.input}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Your Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us what you need help with (e.g. failed transaction refund request, bulk buying queries, etc.)"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={s.input}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={s.btn}
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
}
