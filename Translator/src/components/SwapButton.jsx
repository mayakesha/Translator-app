import React from 'react';
import { ArrowLeftRight } from 'lucide-react';

export default function SwapButton({ onSwap, disabled }) {
  return (
    <div className="flex items-center justify-center">
      <button
        onClick={onSwap}
        disabled={disabled}
        // Tailwind Classes Explained:
        // group: allows us to animate the icon when the button is hovered
        // hover:rotate-180: spins the button
        // disabled:opacity-20: fades the button when inactive
        className="group relative p-3 rounded-full bg-white border border-slate-200 shadow-sm 
                   hover:shadow-md hover:border-blue-300 transition-all duration-300
                   disabled:opacity-20 disabled:cursor-not-allowed active:scale-90"
      >
        <ArrowLeftRight 
          size={20} 
          className="text-slate-500 group-hover:text-blue-600 transition-transform duration-500 group-hover:rotate-180" 
        />
      </button>
    </div>
  );
}
