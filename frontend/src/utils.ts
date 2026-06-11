export function formatNumber(n: number, digits = 2): string {
  if (n === null || n === undefined || isNaN(n)) return '--';
  return n.toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function formatAmount(n: number): string {
  if (n >= 1e8) return (n / 1e8).toFixed(2) + '亿';
  if (n >= 1e4) return (n / 1e4).toFixed(2) + '万';
  return String(n);
}

export function formatVolume(n: number): string {
  if (n >= 1e8) return (n / 1e8).toFixed(2) + '亿股';
  if (n >= 1e4) return (n / 1e4).toFixed(0) + '万手';
  return n + '股';
}

export function changeClass(pct: number): string {
  if (pct > 0) return 'text-up';
  if (pct < 0) return 'text-down';
  return 'text-flat';
}

export function changeBg(pct: number): string {
  if (pct > 0) return 'bg-red-50 text-up border-red-200';
  if (pct < 0) return 'bg-green-50 text-down border-green-200';
  return 'bg-gray-50 text-flat border-gray-200';
}

export function changeSign(pct: number): string {
  return pct > 0 ? '+' : '';
}
