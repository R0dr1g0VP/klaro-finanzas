import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CurrencyCode } from '@/types/finance';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  MXN: '$',
  USD: 'US$',
  EUR: '€',
  CAD: 'CA$',
  GBP: '£',
};

export function formatCurrency(
  amount: number,
  currency: CurrencyCode = 'MXN',
  compact = false
): string {
  const isNegative = amount < 0;
  const absAmount = Math.abs(amount);
  const symbol = CURRENCY_SYMBOLS[currency] ?? '$';

  let formatted: string;

  if (compact && absAmount >= 1_000_000) {
    // Millones consistentes en servidor y cliente
    formatted = `${symbol}${(absAmount / 1_000_000).toFixed(1)} M`;
  } else if (compact && absAmount >= 10_000) {
    // Miles consistentes en servidor y cliente
    formatted = `${symbol}${(absAmount / 1_000).toFixed(0)} k`;
  } else {
    // Formato estándar
    const num = new Intl.NumberFormat('es-MX', {
      minimumFractionDigits: compact ? 0 : 2,
      maximumFractionDigits: compact ? 0 : 2,
    }).format(absAmount);
    formatted = `${symbol}${num}`;
  }

  return isNegative ? `-${formatted}` : formatted;
}

export function formatRelativeDate(dateStr: string): string {
  try {
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    const today = new Date();
    
    // Si es hoy
    if (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    ) {
      return 'Hoy';
    }

    return date.toLocaleDateString('es-MX', {
      day: 'numeric',
      month: 'short',
    });
  } catch {
    return dateStr;
  }
}
