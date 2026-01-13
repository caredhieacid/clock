import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { ModeSelector } from './components/ModeSelector';
import { TimerMode, MODES } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<TimerMode>(TimerMode.FOCUS);
  const [timeLeft, setTimeLeft] = useState(MODES[TimerMode.FOCUS].duration);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Sound effect ref
  const audioContextRef = useRef<AudioContext | null>(null);

  const currentConfig = MODES[mode];

  // Initialize AudioContext on user interaction
  const initAudio = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  const playCompleteSound = () => {
    if (!audioContextRef.current) return;
    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.5);
  };

  const triggerCelebration = useCallback(() => {
    playCompleteSound();
    
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: mode === TimerMode.FOCUS ? ['#ef4444', '#f87171'] : ['#14b8a6', '#2dd4bf']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: mode === TimerMode.FOCUS ? ['#ef4444', '#f87171'] : ['#14b8a6', '#2dd4bf']
      });
    }, 250);
  }, [mode]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsActive(false);
            triggerCelebration();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft, triggerCelebration]);

  // Update document title
  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.title = `${timeString} - ${currentConfig.label}`;
  }, [timeLeft, currentConfig.label]);

  const handleModeChange = (newMode: TimerMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(MODES[newMode].duration);
  };

  const toggleTimer = () => {
    initAudio();
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(currentConfig.duration);
  };

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center p-4 transition-colors duration-700 ${isActive ? 'bg-white' : 'bg-slate-50'}`}>
      
      <main className="flex flex-col items-center max-w-md w-full">
        <div className="mb-12 text-center space-y-2">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">ZenPomodoro</h1>
          <p className="text-slate-400 text-sm">Stay focused, flow freely.</p>
        </div>

        <ModeSelector 
          currentMode={mode} 
          onModeChange={handleModeChange} 
        />

        <div className="relative my-8">
           <TimerDisplay 
            secondsLeft={timeLeft} 
            totalDuration={currentConfig.duration}
            isActive={isActive}
            colorClass={currentConfig.colorClass}
          />
        </div>

        <Controls 
          isActive={isActive} 
          onToggle={toggleTimer} 
          onReset={resetTimer}
          colorClass={currentConfig.colorClass}
        />
      </main>

      <footer className="fixed bottom-6 text-slate-300 text-xs">
        <p>Simple • Elegant • Effective</p>
      </footer>
    </div>
  );
};

export default App;
