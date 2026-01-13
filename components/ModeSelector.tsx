import React from 'react';
import { TimerMode, MODES } from '../types';

interface ModeSelectorProps {
  currentMode: TimerMode;
  onModeChange: (mode: TimerMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeChange }) => {
  return (
    <div className="flex p-1 bg-slate-200/50 rounded-full mb-8">
      {Object.values(MODES).map((modeConfig) => {
        const isSelected = currentMode === modeConfig.mode;
        return (
          <button
            key={modeConfig.mode}
            onClick={() => onModeChange(modeConfig.mode)}
            className={`
              relative px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${isSelected ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}
            `}
          >
            {modeConfig.label}
          </button>
        );
      })}
    </div>
  );
};
