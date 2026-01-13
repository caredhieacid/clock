/**
 * Formats seconds into MM:SS string
 */
export const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

/**
 * Calculates the percentage of time elapsed for progress bars
 */
export const calculateProgress = (current: number, total: number): number => {
  if (total === 0) return 0;
  return ((total - current) / total) * 100;
};
