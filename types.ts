export enum TimerMode {
  FOCUS = 'focus',
  SHORT_BREAK = 'short',
  LONG_BREAK = 'long',
}

export interface TimerConfig {
  mode: TimerMode;
  duration: number; // in seconds
  label: string;
  colorClass: string;
}

export const MODES: Record<TimerMode, TimerConfig> = {
  [TimerMode.FOCUS]: {
    mode: TimerMode.FOCUS,
    duration: 25 * 60,
    label: 'Focus',
    colorClass: 'text-slate-800',
  },
  [TimerMode.SHORT_BREAK]: {
    mode: TimerMode.SHORT_BREAK,
    duration: 5 * 60,
    label: 'Short Break',
    colorClass: 'text-teal-600',
  },
  [TimerMode.LONG_BREAK]: {
    mode: TimerMode.LONG_BREAK,
    duration: 15 * 60,
    label: 'Long Break',
    colorClass: 'text-indigo-600',
  },
};
