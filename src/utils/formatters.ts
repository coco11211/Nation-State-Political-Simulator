export const formatCurrency = (value: number, currency: string = 'USD'): string => {
  if (Math.abs(value) >= 1e12) {
    return `${currency} ${(value / 1e12).toFixed(2)}T`;
  }
  if (Math.abs(value) >= 1e9) {
    return `${currency} ${(value / 1e9).toFixed(2)}B`;
  }
  if (Math.abs(value) >= 1e6) {
    return `${currency} ${(value / 1e6).toFixed(2)}M`;
  }
  if (Math.abs(value) >= 1e3) {
    return `${currency} ${(value / 1e3).toFixed(2)}K`;
  }
  return `${currency} ${value.toFixed(2)}`;
};

export const formatNumber = (value: number): string => {
  if (Math.abs(value) >= 1e9) {
    return `${(value / 1e9).toFixed(2)}B`;
  }
  if (Math.abs(value) >= 1e6) {
    return `${(value / 1e6).toFixed(2)}M`;
  }
  if (Math.abs(value) >= 1e3) {
    return `${(value / 1e3).toFixed(2)}K`;
  }
  return value.toFixed(0);
};

export const formatPercent = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

export const getStatusColor = (value: number, inverted: boolean = false): string => {
  if (inverted) {
    if (value < 30) return 'text-green-400';
    if (value < 60) return 'text-yellow-400';
    return 'text-red-400';
  }

  if (value < 30) return 'text-red-400';
  if (value < 60) return 'text-yellow-400';
  return 'text-green-400';
};

export const getIdeologyColor = (ideology: string): string => {
  const colors: Record<string, string> = {
    'far-left': '#dc2626',
    'left': '#ef4444',
    'center-left': '#f87171',
    'center': '#a3a3a3',
    'center-right': '#60a5fa',
    'right': '#3b82f6',
    'far-right': '#1e3a8a',
  };
  return colors[ideology] || '#a3a3a3';
};
