import React, { useState } from 'react';
import { StepSize } from '../types';
import { findNumberFromContext } from '../services/geminiService';

interface ControlPanelProps {
  currentStep: StepSize;
  onStepChange: (step: StepSize) => void;
  onJumpTo: (val: number) => void;
  currentValue: number;
  showCenterValue: boolean;
  onToggleCenterValue: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ 
  currentStep, 
  onStepChange, 
  onJumpTo, 
  currentValue,
  showCenterValue,
  onToggleCenterValue
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const steps = [
    StepSize.One, 
    StepSize.Ten, 
    StepSize.Hundred, 
    StepSize.Thousand, 
    StepSize.TenThousand, 
    StepSize.HundredThousand
  ];

  // Helper to get button color based on index
  const getStepButtonColor = (step: StepSize, isActive: boolean) => {
    if (isActive) return 'bg-sky-500 text-white shadow-[0_4px_0_rgb(14,165,233)] translate-y-1';
    
    switch(step) {
        case StepSize.One: return 'bg-pink-300 hover:bg-pink-400 text-pink-900 shadow-[0_4px_0_rgb(236,72,153)]';
        case StepSize.Ten: return 'bg-purple-300 hover:bg-purple-400 text-purple-900 shadow-[0_4px_0_rgb(168,85,247)]';
        case StepSize.Hundred: return 'bg-indigo-300 hover:bg-indigo-400 text-indigo-900 shadow-[0_4px_0_rgb(99,102,241)]';
        case StepSize.Thousand: return 'bg-blue-300 hover:bg-blue-400 text-blue-900 shadow-[0_4px_0_rgb(59,130,246)]';
        case StepSize.TenThousand: return 'bg-teal-300 hover:bg-teal-400 text-teal-900 shadow-[0_4px_0_rgb(20,184,166)]';
        case StepSize.HundredThousand: return 'bg-emerald-300 hover:bg-emerald-400 text-emerald-900 shadow-[0_4px_0_rgb(16,185,129)]';
        default: return 'bg-slate-300';
    }
  };

  const handleSmartSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    const result = await findNumberFromContext(searchQuery);
    setIsSearching(false);

    if (result !== null) {
      onJumpTo(result);
    } else {
        const parsed = parseInt(searchQuery.replace(/[^0-9]/g, ''));
        if(!isNaN(parsed)) onJumpTo(parsed);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t-4 border-sky-200 rounded-t-3xl p-6 z-20 shadow-2xl">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 items-center justify-between">
        
        <div className="flex flex-col items-center md:items-start space-y-2 max-w-full">
          <span className="text-xs text-sky-500 uppercase tracking-wider font-bold">Ansicht & Schritte</span>
          <div className="flex gap-3 max-w-full items-end pb-2">
            
            {/* Toggle Eye Button */}
            <button
                onClick={onToggleCenterValue}
                title={showCenterValue ? "Zahl verstecken" : "Zahl zeigen"}
                className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-2xl border-2 transition-all active:translate-y-1 active:shadow-none ${
                    showCenterValue 
                    ? 'bg-orange-100 border-orange-300 text-orange-500 shadow-[0_4px_0_rgb(253,186,116)]' 
                    : 'bg-slate-100 border-slate-200 text-slate-400 hover:bg-slate-200 shadow-[0_4px_0_rgb(203,213,225)]'
                }`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            </button>

            {/* Reset to 0 Button */}
            <button
                onClick={() => onJumpTo(0)}
                title="Zurück auf 0"
                className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-2xl border-2 bg-red-100 border-red-200 text-red-500 hover:bg-red-200 transition-all shadow-[0_4px_0_rgb(252,165,165)] active:translate-y-1 active:shadow-none"
            >
                <span className="font-extrabold font-mono text-xl">0</span>
            </button>

            <div className="w-1 h-10 bg-sky-100 rounded-full mx-1 flex-shrink-0"></div>

            <div className="flex overflow-x-auto pb-4 pt-1 px-1 -mx-1 gap-2 scrollbar-hide">
                {steps.map((step) => (
                <button
                    key={step}
                    onClick={() => onStepChange(step)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all active:shadow-none whitespace-nowrap ${getStepButtonColor(step, currentStep === step)}`}
                >
                    {step === 1 ? '1er' : step.toLocaleString('de-DE')}
                </button>
                ))}
            </div>
          </div>
        </div>

        {!showCenterValue && (
            <div className="md:hidden text-3xl font-mono font-bold text-orange-500 drop-shadow-sm">
                {currentValue.toLocaleString('de-DE')}
            </div>
        )}

        <div className="flex flex-col items-center md:items-end space-y-2 w-full md:w-auto">
             <span className="text-xs text-sky-500 uppercase tracking-wider font-bold">Suche / Zahl eingeben</span>
             <form onSubmit={handleSmartSearch} className="flex w-full md:w-60 relative group">
                <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Zahl"
                    className="w-full bg-sky-50 border-2 border-sky-200 text-sky-900 font-medium rounded-2xl pl-5 pr-20 py-3 focus:outline-none focus:border-sky-400 transition-colors placeholder-sky-300"
                />
                <button 
                    type="submit"
                    disabled={isSearching}
                    className="absolute right-2 top-2 bottom-2 bg-sky-400 hover:bg-sky-500 text-white px-4 rounded-xl font-bold transition-all shadow-sm active:scale-95 flex items-center"
                >
                    {isSearching ? (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : (
                        <span>Los!</span>
                    )}
                </button>
             </form>
        </div>

      </div>
    </div>
  );
};

export default ControlPanel;