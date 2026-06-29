import React, { useState } from 'react';
import { ThemeType, DataPlan } from './types';
import { DATA_PLANS } from './data';
import FintechTheme from './components/FintechTheme';
import NaijaEnergyTheme from './components/NaijaEnergyTheme';
import RetroCyberTheme from './components/RetroCyberTheme';
import BentoTheme from './components/BentoTheme';
import PurchaseModal from './components/PurchaseModal';
import { Layers, Sparkles, Wand2, Smartphone, LayoutGrid } from 'lucide-react';

export default function App() {
  const [activeTheme, setActiveTheme] = useState<ThemeType>('bento');
  const [selectedPlan, setSelectedPlan] = useState<DataPlan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectPlan = (plan: DataPlan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  // Helper for rendering active theme
  const renderTheme = () => {
    switch (activeTheme) {
      case 'vibrant':
        return <NaijaEnergyTheme plans={DATA_PLANS} onSelectPlan={handleSelectPlan} />;
      case 'neobrutalist':
        return <RetroCyberTheme plans={DATA_PLANS} onSelectPlan={handleSelectPlan} />;
      case 'bento':
        return <BentoTheme plans={DATA_PLANS} onSelectPlan={handleSelectPlan} />;
      default:
        return <FintechTheme plans={DATA_PLANS} onSelectPlan={handleSelectPlan} />;
    }
  };

  return (
    <div className="relative min-h-screen">
      
      {/* Visual Floating Theme Controller - Beautiful design switcher */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-900/90 backdrop-blur-md text-white p-2 rounded-2xl shadow-2xl border border-slate-700/50 flex items-center gap-2 max-w-[95vw] overflow-x-auto scrollbar-none">
        
        <div className="flex items-center gap-1 px-3 py-1.5 border-r border-slate-700 shrink-0">
          <Wand2 className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
          <span className="text-[10px] font-black tracking-widest uppercase text-slate-300">
            Design Switcher:
          </span>
        </div>

        <div className="flex gap-1 shrink-0">
          {[
            { id: 'bento', label: 'Bento Grid', desc: 'Modern Dashboard' },
            { id: 'fintech', label: 'Fintech (Sleek)', desc: 'Clean Minimalist' },
            { id: 'vibrant', label: 'Vibrant (Naija)', desc: 'Telecom Celebratory' },
            { id: 'neobrutalist', label: 'Brutalist (Neo)', desc: 'Hacker/Monospace' }
          ].map((themeOpt) => {
            const isActive = activeTheme === themeOpt.id;
            return (
              <button
                key={themeOpt.id}
                id={`theme-btn-${themeOpt.id}`}
                onClick={() => setActiveTheme(themeOpt.id as ThemeType)}
                className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex flex-col items-center shrink-0 ${
                  isActive 
                    ? 'bg-amber-400 text-slate-950 scale-105 shadow-md font-extrabold' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{themeOpt.label}</span>
                <span className="text-[8px] font-medium opacity-80 mt-0.5">{themeOpt.desc}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Primary theme view */}
      {renderTheme()}

      {/* Shared Interactive Purchase Modal */}
      <PurchaseModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPlan={selectedPlan}
        theme={activeTheme}
      />

    </div>
  );
}
