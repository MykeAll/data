import React, { useState } from 'react';
import { ThemeType } from '../types';
import { NETWORKS, DATA_PLANS } from '../data';
import { TrendingUp, Award, Wallet } from 'lucide-react';

interface ProfitCalculatorProps {
  theme: ThemeType;
}

export default function ProfitCalculator({ theme }: ProfitCalculatorProps) {
  const [selectedNetwork, setSelectedNetwork] = useState<'MTN' | 'Airtel' | 'Glo' | '9mobile'>('MTN');
  const [gbsPerDay, setGbsPerDay] = useState<number>(20);
  const [sellingPrice, setSellingPrice] = useState<number>(350);

  // Find standard 1GB price
  const plan1GB = DATA_PLANS.find(p => p.network === selectedNetwork && p.size === '1.0GB') || 
                  DATA_PLANS.find(p => p.network === selectedNetwork);
  
  const purchasePrice = plan1GB ? plan1GB.price : 240;
  const profitPerGB = Math.max(0, sellingPrice - purchasePrice);
  const dailyProfit = profitPerGB * gbsPerDay;
  const weeklyProfit = dailyProfit * 7;
  const monthlyProfit = dailyProfit * 30;

  // Format currency
  const formatNaira = (value: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  if (theme === 'neobrutalist') {
    return (
      <div className="bg-yellow-100 border-4 border-black p-6 md:p-8 rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-2xl font-mono font-black text-black mb-2 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-black" />
          NAIJA RESELLER PROFIT CALCULATOR
        </h3>
        <p className="font-mono text-sm text-black/80 mb-6 border-b-2 border-black pb-4">
          See how much money you can cash out daily with our ridiculously low wholesale VTU rates!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <label className="block font-mono text-xs font-black text-black mb-2 uppercase">1. Select Network</label>
              <div className="grid grid-cols-4 gap-2">
                {(['MTN', 'Airtel', 'Glo', '9mobile'] as const).map(net => (
                  <button
                    key={net}
                    id={`calc-net-${net}`}
                    onClick={() => {
                      setSelectedNetwork(net);
                      // Update default selling price helper
                      const standardPrices = { MTN: 350, Airtel: 350, Glo: 320, '9mobile': 300 };
                      setSellingPrice(standardPrices[net]);
                    }}
                    className={`font-mono text-xs font-black py-2 px-1 border-2 border-black transition-all ${
                      selectedNetwork === net 
                        ? 'bg-black text-white translate-x-[2px] translate-y-[2px] shadow-none' 
                        : 'bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-50'
                    }`}
                  >
                    {net}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between font-mono text-xs font-black text-black uppercase">
                <span>2. Volume Sold per Day:</span>
                <span className="bg-white px-2 py-0.5 border-2 border-black">{gbsPerDay} GB</span>
              </div>
              <input
                id="calc-volume-slider"
                type="range"
                min="5"
                max="500"
                step="5"
                value={gbsPerDay}
                onChange={(e) => setGbsPerDay(Number(e.target.value))}
                className="w-full accent-black h-2 bg-white border-2 border-black rounded-none appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-xs font-black text-black uppercase">
                3. Your Resell Price per GB:
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 font-mono font-black text-black">₦</span>
                <input
                  id="calc-sell-price"
                  type="number"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Math.max(0, Number(e.target.value)))}
                  className="w-full pl-8 pr-4 py-2 bg-white font-mono font-bold text-black border-2 border-black rounded-none focus:outline-none"
                />
              </div>
              <p className="font-mono text-[11px] text-black/60">
                Our wholesale price for 1GB {selectedNetwork}: <span className="font-black underline">{formatNaira(purchasePrice)}</span>. 
                Your profit margin: <span className="font-black text-green-700">{formatNaira(profitPerGB)}/GB</span>.
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white border-4 border-black p-6 flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="space-y-4">
              <span className="inline-block font-mono text-[10px] font-black bg-emerald-300 text-black px-2 py-1 border-2 border-black uppercase tracking-wider">
                Reseller Cashflow projection
              </span>
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-xs text-black/60 uppercase">Daily Estimated Profit</p>
                  <p className="font-mono text-3xl font-black text-black">{formatNaira(dailyProfit)}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t-2 border-black/10 pt-4">
                  <div>
                    <p className="font-mono text-[11px] text-black/60 uppercase">Weekly</p>
                    <p className="font-mono text-lg font-black text-emerald-600">{formatNaira(weeklyProfit)}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-black/60 uppercase">Monthly (30 Days)</p>
                    <p className="font-mono text-xl font-black text-emerald-700">{formatNaira(monthlyProfit)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-yellow-50 border-2 border-black p-3 font-mono text-xs text-black/80 flex gap-2 items-center">
              <Award className="w-5 h-5 text-black shrink-0 animate-bounce" />
              <span>You buy at {formatNaira(purchasePrice)}/GB & bank {formatNaira(profitPerGB)} per transaction!</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'vibrant') {
    return (
      <div className="relative bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-amber-200 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-orange-100 rounded-full blur-3xl opacity-50 pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                <span className="p-2 bg-amber-400 rounded-xl text-black">
                  <TrendingUp className="w-5 h-5" />
                </span>
                Reseller Profit Calculator
              </h3>
              <p className="text-gray-500 text-sm mt-1">See how fast your wallet grows by reselling high-volume data!</p>
            </div>
            
            {/* Quick Network Selector */}
            <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-gray-200 self-start">
              {(['MTN', 'Airtel', 'Glo', '9mobile'] as const).map(net => (
                <button
                  key={net}
                  id={`calc-v-net-${net}`}
                  onClick={() => {
                    setSelectedNetwork(net);
                    const standardPrices = { MTN: 350, Airtel: 350, Glo: 320, '9mobile': 300 };
                    setSellingPrice(standardPrices[net]);
                  }}
                  className={`text-xs font-bold py-1.5 px-3.5 rounded-xl transition-all duration-300 ${
                    selectedNetwork === net 
                      ? 'bg-amber-400 text-black shadow-md' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {net}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Sliders & Inputs */}
            <div className="lg:col-span-7 space-y-6">
              {/* Daily Volume slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-700">Daily Sales Volume</span>
                  <span className="text-sm font-extrabold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
                    {gbsPerDay} GB / Day
                  </span>
                </div>
                <input
                  id="calc-v-volume"
                  type="range"
                  min="5"
                  max="500"
                  step="5"
                  value={gbsPerDay}
                  onChange={(e) => setGbsPerDay(Number(e.target.value))}
                  className="w-full accent-amber-500 h-2 bg-gray-200 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-400 font-medium">
                  <span>5 GB</span>
                  <span>100 GB</span>
                  <span>250 GB</span>
                  <span>500 GB</span>
                </div>
              </div>

              {/* Sell price input */}
              <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100/50 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-800">Your Resell Price per GB</label>
                  <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-md">
                    Wholesale cost: {formatNaira(purchasePrice)}
                  </span>
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-lg font-bold text-gray-500">₦</span>
                  <input
                    id="calc-v-sell-price"
                    type="number"
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(Math.max(0, Number(e.target.value)))}
                    className="w-full pl-9 pr-4 py-2.5 bg-white text-gray-900 font-bold border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div className="flex justify-between text-[11px] text-gray-500 font-medium">
                  <span>Gross Margin: <span className="font-bold text-green-600">{formatNaira(profitPerGB)}/GB</span></span>
                  <span>Suggested resale: ₦300 - ₦350</span>
                </div>
              </div>
            </div>

            {/* Calculations Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-3xl p-6 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="space-y-6 relative z-10">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full">
                    Naira Earnings Projection
                  </span>
                  <div className="mt-4">
                    <p className="text-white/80 text-xs font-semibold uppercase">Est. Monthly Profit</p>
                    <p className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1">{formatNaira(monthlyProfit)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-4">
                  <div>
                    <p className="text-white/75 text-[11px] uppercase font-bold">Daily</p>
                    <p className="text-lg font-bold">{formatNaira(dailyProfit)}</p>
                  </div>
                  <div>
                    <p className="text-white/75 text-[11px] uppercase font-bold">Weekly</p>
                    <p className="text-lg font-bold">{formatNaira(weeklyProfit)}</p>
                  </div>
                </div>

                <div className="bg-black/15 rounded-xl p-3 flex items-center gap-2.5">
                  <Wallet className="w-5 h-5 text-amber-200 shrink-0" />
                  <p className="text-xs text-white/90 leading-tight">
                    Start with as low as <span className="font-extrabold text-white">₦1,000</span> bankroll & scale up daily.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // default 'fintech'
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-extrabold tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md uppercase">
            ROI Estimator
          </span>
          <h3 className="text-2xl font-bold text-slate-950 tracking-tight mt-2">Reseller Calculator</h3>
          <p className="text-slate-500 text-sm mt-1">Estimate your revenue margins based on daily volume sales.</p>
        </div>

        {/* Network selector capsules */}
        <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200/60 self-start">
          {(['MTN', 'Airtel', 'Glo', '9mobile'] as const).map(net => (
            <button
              key={net}
              id={`calc-f-net-${net}`}
              onClick={() => {
                setSelectedNetwork(net);
                const standardPrices = { MTN: 350, Airtel: 350, Glo: 320, '9mobile': 300 };
                setSellingPrice(standardPrices[net]);
              }}
              className={`text-xs font-semibold py-1.5 px-3.5 rounded-lg transition-all ${
                selectedNetwork === net 
                  ? 'bg-white text-slate-950 shadow-sm font-bold' 
                  : 'text-slate-500 hover:text-slate-950'
              }`}
            >
              {net}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-700">SME Data Sold Per Day</span>
              <span className="font-bold text-slate-950">{gbsPerDay} GB</span>
            </div>
            <input
              id="calc-f-volume"
              type="range"
              min="5"
              max="500"
              step="5"
              value={gbsPerDay}
              onChange={(e) => setGbsPerDay(Number(e.target.value))}
              className="w-full accent-emerald-500 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>5 GB</span>
              <span>100 GB</span>
              <span>250 GB</span>
              <span>500 GB</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/50">
              <span className="text-xs font-semibold text-slate-500 block">Our Wholesale Cost</span>
              <span className="text-xl font-bold text-slate-950 mt-1 block">{formatNaira(purchasePrice)}<span className="text-xs text-slate-400 font-normal"> / GB</span></span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/50 space-y-1">
              <label className="text-xs font-semibold text-slate-500 block">Your Selling Price</label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-slate-500 text-sm font-bold">₦</span>
                <input
                  id="calc-f-sell-price"
                  type="number"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Math.max(0, Number(e.target.value)))}
                  className="w-full pl-7 pr-3 py-1 bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-950 font-bold"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Outputs */}
        <div className="lg:col-span-5 bg-slate-950 text-white rounded-2xl p-6 space-y-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">Potential Earnings</span>
            <div className="mt-4">
              <span className="text-slate-400 text-xs block">Estimated Monthly Net Profit</span>
              <span className="text-3xl font-bold tracking-tight text-white mt-1 block">{formatNaira(monthlyProfit)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4">
            <div>
              <span className="text-slate-400 text-[10px] block uppercase">Daily Profit</span>
              <span className="text-base font-bold text-slate-100">{formatNaira(dailyProfit)}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block uppercase">Weekly Profit</span>
              <span className="text-base font-bold text-slate-100">{formatNaira(weeklyProfit)}</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex gap-2.5 items-center">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <p className="text-[11px] text-slate-300">
              Profits calculated using the real platform API endpoint rates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
