import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface ControlsProps {
  isActive: boolean;
  onToggle: () => void;
  onReset: () => void;
  colorClass: string;
}

export const Controls: React.FC<ControlsProps> = ({ isActive, onToggle, onReset, colorClass }) => {
  return (
    <div className="flex items-center gap-6 mt-8">
      <button
        onClick={onReset}
        className="p-4 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-200"
        aria-label="Reset Timer"
      >
        <RotateCcw size={24} />
      </button>

      <button
        onClick={onToggle}
        className={`p-6 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-opacity-20 ${isActive ? 'bg-slate-100 text-slate-800' : 'bg-slate-900 text-white'}`}
        aria-label={isActive ? 'Pause Timer' : 'Start Timer'}
      >
        {isActive ? (
          <Pause size={32} className={colorClass} fill="currentColor" fillOpacity={0.2} />
        ) : (
          <Play size={32} className="ml-1" fill="currentColor" />
        )}
      </button>
    </div>
  );
};
