import React from 'react';

interface ManualNavigationProps {
  onNavigate: (amount: number) => void;
}

const steps = [100000, 10000, 1000, 100, 10, 1];

const ManualNavigation: React.FC<ManualNavigationProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm border-2 border-sky-200 p-4 rounded-3xl shadow-xl flex flex-col gap-3">
      <div className="text-xs text-sky-400 font-extrabold text-center uppercase tracking-wider">
        Steuerung
      </div>
      {steps.map((step) => (
        <div key={step} className="flex items-center justify-between gap-4">
           {/* Minus Button */}
           <button 
             onClick={() => onNavigate(-step)}
             className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-100 border-2 border-red-200 text-red-500 hover:bg-red-200 hover:border-red-300 transition-all active:scale-90 shadow-[0_2px_0_rgb(254,202,202)] active:shadow-none"
             title={`-${step.toLocaleString('de-DE')}`}
           >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
               <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
             </svg>
           </button>
           
           <span className="text-sm font-mono text-sky-600 w-20 text-center font-bold">
             {step.toLocaleString('de-DE')}
           </span>
           
           {/* Plus Button */}
           <button 
             onClick={() => onNavigate(step)}
             className="w-10 h-10 flex items-center justify-center rounded-xl bg-green-100 border-2 border-green-200 text-green-600 hover:bg-green-200 hover:border-green-300 transition-all active:scale-90 shadow-[0_2px_0_rgb(187,247,208)] active:shadow-none"
             title={`+${step.toLocaleString('de-DE')}`}
           >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
               <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
             </svg>
           </button>
        </div>
      ))}
    </div>
  );
};

export default ManualNavigation;