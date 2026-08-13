import React from 'react';
import { useCart } from '../context/CartContext';

export default function ProgressStepper() {
  const { currentStep, setCurrentStep, totalItemCount } = useCart();

  const STEPS = [
    { id: 'menu', label: '1. Menu & Customize', icon: '🍔' },
    { id: 'cart', label: '2. Review Order', icon: '🛒', count: totalItemCount },
    { id: 'checkout', label: '3. Pickup Slot', icon: '🚗' },
    { id: 'success', label: '4. Order Ticket', icon: '✅' }
  ];

  const getStepIndex = (stepId) => {
    switch (stepId) {
      case 'menu': return 0;
      case 'cart': return 1;
      case 'checkout': return 2;
      case 'success': return 3;
      default: return 0;
    }
  };

  const currentIndex = getStepIndex(currentStep);

  return (
    <div className="w-full bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-3 px-4 shadow-sm sticky top-16 z-30">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
        {STEPS.map((step, idx) => {
          const isActive = idx === currentIndex;
          const isDone = idx < currentIndex;
          const isClickable = idx <= currentIndex || (idx === 1 && totalItemCount > 0);

          return (
            <React.Fragment key={step.id}>
              {/* Step Chip Button */}
              <button
                disabled={!isClickable || currentStep === 'success'}
                onClick={() => isClickable && setCurrentStep(step.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-xs transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-red-600 text-white font-bold shadow-lg shadow-red-600/30 ring-2 ring-red-500/50 scale-105'
                    : isDone
                    ? 'bg-amber-500/20 text-amber-400 font-semibold border border-amber-500/30 hover:bg-amber-500/30 cursor-pointer'
                    : 'bg-slate-800/60 text-slate-500 border border-slate-800 cursor-not-allowed'
                }`}
              >
                <span>{step.icon}</span>
                <span>{step.label}</span>
                {step.count !== undefined && step.count > 0 && (
                  <span className="ml-1 bg-amber-400 text-slate-950 text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                    {step.count}
                  </span>
                )}
              </button>

              {/* Connecting Line */}
              {idx < STEPS.length - 1 && (
                <div className={`h-0.5 w-6 sm:w-12 rounded transition-colors ${
                  idx < currentIndex ? 'bg-amber-500' : 'bg-slate-800'
                }`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
