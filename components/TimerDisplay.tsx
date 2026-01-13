import React from 'react';
import { formatTime } from '../utils/time';

interface TimerDisplayProps {
  secondsLeft: number;
  totalDuration: number;
  isActive: boolean;
  colorClass: string;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ 
  secondsLeft, 
  totalDuration, 
  isActive,
  colorClass
}) => {
  // Calculate stroke dashoffset for the SVG circle
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const progress = ((totalDuration - secondsLeft) / totalDuration);
  const strokeDashoffset = circumference * progress;

  return (
    <div className="relative flex items-center justify-center w-80 h-80 sm:w-96 sm:h-96">
      {/* Background Circle */}
      <svg className="absolute w-full h-full transform -rotate-90 pointer-events-none">
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          className="stroke-slate-200 fill-none"
          strokeWidth="4"
        />
        {/* Progress Circle */}
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          className={`fill-none transition-all duration-1000 ease-linear ${colorClass}`}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ opacity: isActive ? 1 : 0.5 }}
        />
      </svg>
      
      <div className="text-center z-10 flex flex-col items-center gap-2">
        <div 
          className={`text-7xl sm:text-8xl font-mono font-bold tracking-tighter transition-colors duration-500 ${colorClass}`}
        >
          {formatTime(secondsLeft)}
        </div>
        <div className={`text-sm uppercase tracking-widest font-medium text-slate-400 transition-opacity duration-300 ${isActive ? 'opacity-80' : 'opacity-0'}`}>
           {isActive ? 'Running' : 'Paused'}
        </div>
      </div>
    </div>
  );
};
