import React, { useState, useEffect } from 'react';
import { DataPlan, ThemeType } from '../types';
import { NETWORKS } from '../data';
import { X, CheckCircle2, Loader2, Sparkles, AlertCircle, Copy, Check, Smartphone } from 'lucide-react';

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: DataPlan | null;
  theme: ThemeType;
}

export default function PurchaseModal({ isOpen, onClose, selectedPlan, theme }: PurchaseModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [status, setStatus] = useState<'idle' | 'validating' | 'routing' | 'success'>('idle');
  const [copied, setCopied] = useState(false);
  const [receiptId, setReceiptId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPhoneNumber('');
      setPhoneError('');
      setStatus('idle');
      setCopied(false);
      setReceiptId('TX-' + Math.floor(Math.random() * 900000 + 100000));
    }
  }, [isOpen]);

  if (!isOpen || !selectedPlan) return null;

  const networkDetails = NETWORKS[selectedPlan.network];

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, ''); // Digits only
    if (val.length <= 11) {
      setPhoneNumber(val);
      if (val.length === 11) {
        // Simple validation for typical Nigerian mobile prefixes
        const isValidPrefix = /^(070|080|090|081|091|071)/.test(val);
        if (!isValidPrefix) {
          setPhoneError('Please enter a valid Nigerian mobile number (e.g. 0803...)');
        } else {
          setPhoneError('');
        }
      } else {
        setPhoneError('');
      }
    }
  };

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length !== 11) {
      setPhoneError('Phone number must be exactly 11 digits');
      return;
    }
    const isValidPrefix = /^(070|080|090|081|091|071)/.test(phoneNumber);
    if (!isValidPrefix) {
      setPhoneError('Please enter a valid Nigerian mobile number');
      return;
    }

    setPhoneError('');
    // Step 1: Validating
    setStatus('validating');

    setTimeout(() => {
      // Step 2: Routing
      setStatus('routing');
      
      setTimeout(() => {
        // Step 3: Success
        setStatus('success');
      }, 1500);
    }, 1500);
  };

  const handleCopyReceipt = () => {
    const text = `NaijaData Receipt\nPlan: ${selectedPlan.network} ${selectedPlan.size} (${selectedPlan.type})\nPhone: ${phoneNumber}\nAmount: ₦${selectedPlan.price}\nTx ID: ${receiptId}\nStatus: DELIVERED\nDial ${networkDetails.ussdCheck} to check balance!`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getThemeButtonClass = () => {
    switch (theme) {
      case 'neobrutalist':
        return 'w-full bg-yellow-300 text-black font-mono font-black py-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all duration-150 uppercase';
      case 'vibrant':
        return 'w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200';
      case 'bento':
        return 'w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-indigo-500/20';
      default: // fintech
        return 'w-full bg-emerald-600 text-white font-semibold py-3 px-4 rounded-xl hover:bg-emerald-700 active:bg-emerald-800 transition-colors duration-200 shadow-sm';
    }
  };

  const getThemeModalContainerClass = () => {
    switch (theme) {
      case 'neobrutalist':
        return 'bg-white border-4 border-black p-6 md:p-8 rounded-none w-full max-w-md relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]';
      case 'vibrant':
        return 'bg-white rounded-3xl p-6 md:p-8 w-full max-w-md relative shadow-2xl border border-orange-100';
      case 'bento':
        return 'bg-white rounded-[2rem] p-6 md:p-8 w-full max-w-md relative shadow-2xl border border-slate-150';
      default: // fintech
        return 'bg-white rounded-2xl p-6 md:p-8 w-full max-w-md relative shadow-xl border border-slate-100';
    }
  };

  const formatNaira = (value: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className={getThemeModalContainerClass()}>
        {/* Close button */}
        <button
          id="close-modal-btn"
          onClick={onClose}
          className={`absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 transition-colors ${
            theme === 'neobrutalist' ? 'border-2 border-black text-black font-black hover:bg-yellow-100' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {status === 'idle' && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className={`w-5 h-5 ${theme === 'neobrutalist' ? 'text-black' : theme === 'vibrant' ? 'text-amber-500' : 'text-emerald-600'}`} />
              <h3 className={`text-xl font-bold tracking-tight ${theme === 'neobrutalist' ? 'font-mono uppercase font-black' : ''}`}>
                Instant Top-Up Order
              </h3>
            </div>

            {/* Selected Plan Details Banner */}
            <div className={`p-4 rounded-xl mb-6 flex items-center justify-between border ${
              theme === 'neobrutalist' ? 'bg-yellow-50 border-black border-2' : 'bg-slate-50 border-slate-100'
            }`}>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full`} style={{ backgroundColor: networkDetails.color }} />
                  <span className={`font-bold ${theme === 'neobrutalist' ? 'font-mono' : 'text-slate-800'}`}>
                    {selectedPlan.network} {selectedPlan.size}
                  </span>
                  <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${
                    theme === 'neobrutalist' ? 'bg-black text-white border border-black' : 'bg-slate-200/60 text-slate-700'
                  }`}>
                    {selectedPlan.type}
                  </span>
                </div>
                <p className={`text-xs text-slate-500 mt-1 ${theme === 'neobrutalist' ? 'font-mono' : ''}`}>
                  Validity: {selectedPlan.validity}
                </p>
              </div>
              <div className="text-right">
                <p className={`text-lg font-extrabold ${theme === 'neobrutalist' ? 'font-mono text-black' : 'text-slate-900'}`}>
                  {formatNaira(selectedPlan.price)}
                </p>
                <p className="text-[10px] text-slate-400 line-through">
                  {formatNaira(selectedPlan.originalPrice)}
                </p>
              </div>
            </div>

            <form onSubmit={handlePurchase} className="space-y-5">
              <div className="space-y-2">
                <label className={`block text-xs font-bold text-slate-700 ${theme === 'neobrutalist' ? 'font-mono uppercase' : ''}`}>
                  Recipient Mobile Number
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-sm text-slate-400 font-semibold">+234</span>
                  <input
                    id="purchase-phone-input"
                    type="tel"
                    required
                    placeholder="0803 123 4567"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    className={`w-full pl-14 pr-4 py-2.5 bg-white border text-slate-900 font-bold focus:outline-none focus:ring-2 ${
                      theme === 'neobrutalist' 
                        ? 'border-black border-2 focus:ring-yellow-300' 
                        : theme === 'vibrant'
                        ? 'border-gray-200 rounded-xl focus:ring-amber-400 focus:border-amber-400'
                        : 'border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500'
                    }`}
                  />
                </div>
                {phoneError ? (
                  <p className="text-xs text-red-600 flex items-center gap-1 mt-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {phoneError}
                  </p>
                ) : (
                  <p className={`text-[10px] text-slate-400 ${theme === 'neobrutalist' ? 'font-mono' : ''}`}>
                    Enter 11-digit active Nigerian line. Deliveries are real-time.
                  </p>
                )}
              </div>

              {/* simulated payment choices alert */}
              <div className={`p-3 rounded-xl flex gap-3 border ${
                theme === 'neobrutalist' ? 'bg-white border-2 border-dashed border-black' : 'bg-amber-50/50 border-amber-100'
              }`}>
                <div className="p-1.5 bg-white rounded-lg border border-amber-200 shrink-0 self-start">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                </div>
                <p className="text-xs text-slate-600 leading-normal">
                  <span className="font-bold text-slate-800">Sandbox Mode:</span> This simulates automatic wallet funding & fast API routing. Click pay below to initiate delivery sequence.
                </p>
              </div>

              <button
                id="submit-vtu-purchase"
                type="submit"
                className={getThemeButtonClass()}
              >
                Pay & Top-Up Now
              </button>
            </form>
          </div>
        )}

        {/* Processing Steps */}
        {(status === 'validating' || status === 'routing') && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
            <div className="relative">
              <Loader2 className={`w-14 h-14 animate-spin ${
                theme === 'neobrutalist' ? 'text-black' : theme === 'vibrant' ? 'text-amber-500' : 'text-emerald-600'
              }`} />
              <Smartphone className="w-6 h-6 absolute top-4 left-4 text-slate-400" />
            </div>

            <div className="space-y-2">
              <h4 className={`text-lg font-extrabold text-slate-900 ${theme === 'neobrutalist' ? 'font-mono uppercase' : ''}`}>
                {status === 'validating' ? 'Verifying Subscriber' : 'Routing API Payload'}
              </h4>
              <p className={`text-sm text-slate-500 max-w-xs mx-auto ${theme === 'neobrutalist' ? 'font-mono' : ''}`}>
                {status === 'validating' 
                  ? `Checking availability for ${phoneNumber} on ${selectedPlan.network} SME gateways...`
                  : `Initiating high-speed automated credit via ${selectedPlan.type} servers...`}
              </p>
            </div>

            {/* Stepper bar */}
            <div className="w-48 bg-slate-100 h-1 rounded-full overflow-hidden">
              <div className={`h-full transition-all duration-1000 ${
                theme === 'neobrutalist' ? 'bg-black' : theme === 'vibrant' ? 'bg-amber-500' : 'bg-emerald-600'
              } ${status === 'validating' ? 'w-1/2' : 'w-11/12'}`} />
            </div>
          </div>
        )}

        {/* Success / Invoice Receipt */}
        {status === 'success' && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center p-3 bg-green-50 rounded-full border border-green-200">
                <CheckCircle2 className="w-10 h-10 text-green-600 animate-scale-in" />
              </div>
              <h4 className={`text-xl font-bold text-slate-950 ${theme === 'neobrutalist' ? 'font-mono uppercase font-black' : ''}`}>
                Top-Up Completed!
              </h4>
              <p className={`text-sm text-slate-500 ${theme === 'neobrutalist' ? 'font-mono' : ''}`}>
                Your data is now credited on {phoneNumber}.
              </p>
            </div>

            {/* The Receipt Slip */}
            <div className={`border p-5 rounded-xl space-y-4 relative overflow-hidden ${
              theme === 'neobrutalist' ? 'bg-yellow-50 border-2 border-black font-mono' : 'bg-slate-50 border-slate-200/60'
            }`}>
              {/* Receipt teeth decorative cutout */}
              <div className="absolute top-0 inset-x-0 flex justify-between px-1 -mt-1 opacity-20">
                {Array.from({ length: 15 }).map((_, i) => (
                  <span key={i} className="w-2 h-2 bg-slate-900 rounded-full shrink-0" />
                ))}
              </div>

              <div className="flex justify-between items-center text-xs pb-3 border-b border-slate-200/80 mt-1">
                <span className="text-slate-400 uppercase tracking-wider font-semibold">Receipt</span>
                <span className="font-mono font-bold text-slate-700">{receiptId}</span>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Carrier Network</span>
                  <span className="font-bold text-slate-800">{selectedPlan.network}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Data Bundle</span>
                  <span className="font-bold text-slate-800">{selectedPlan.size} ({selectedPlan.type})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Beneficiary Line</span>
                  <span className="font-mono font-bold text-slate-800">{phoneNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Amount Charged</span>
                  <span className="font-extrabold text-slate-950">{formatNaira(selectedPlan.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Validity</span>
                  <span className="font-semibold text-slate-700">{selectedPlan.validity}</span>
                </div>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-3.5 space-y-1.5 text-center">
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">How to check balance</p>
                <div className={`py-1.5 px-3 rounded-lg font-mono text-xs inline-block border ${
                  theme === 'neobrutalist' ? 'bg-white border-black font-black text-black' : 'bg-white border-slate-100 text-slate-800 font-bold'
                }`}>
                  Dial {networkDetails.ussdCheck}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              <button
                id="copy-receipt-btn"
                onClick={handleCopyReceipt}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 font-bold text-xs border rounded-xl transition-all ${
                  theme === 'neobrutalist' 
                    ? 'border-4 border-black bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-none' 
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {copied ? <Check className="w-4 h-4 text-green-600 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
                {copied ? 'Copied Receipt' : 'Copy Invoice'}
              </button>
              
              <button
                id="finish-order-btn"
                onClick={onClose}
                className={`py-2.5 px-6 font-bold text-xs text-white rounded-xl transition-all ${
                  theme === 'neobrutalist'
                    ? 'border-4 border-black bg-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-none'
                    : theme === 'vibrant'
                    ? 'bg-amber-500 hover:bg-amber-600'
                    : 'bg-slate-950 hover:bg-slate-900'
                }`}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
