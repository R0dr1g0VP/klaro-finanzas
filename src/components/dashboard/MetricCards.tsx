'use client';

import React from 'react';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency } from '@/lib/utils';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
} from 'lucide-react';

export const MetricCards: React.FC = () => {
  const { monthlyMetrics, baseCurrency } = useFinance();

  const isSavingsGood = monthlyMetrics.savingsPercent >= 20;
  const isUnplannedHigh = monthlyMetrics.unplannedPercent > 15;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      
      {/* 1. Balance Neto del Mes */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm relative overflow-hidden group hover:border-emerald-500/40 transition">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Flujo de Caja del Mes
          </span>
          <div className={`p-2 rounded-2xl ${
            monthlyMetrics.netBalance >= 0 
              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
              : 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
          }`}>
            {monthlyMetrics.netBalance >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
          </div>
        </div>

        <div className="mt-3">
          <div className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {formatCurrency(monthlyMetrics.netBalance, baseCurrency)}
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs font-medium text-slate-500">
            <span className="flex items-center text-emerald-600 dark:text-emerald-400 font-semibold">
              <ArrowUpRight className="w-3.5 h-3.5" /> +{formatCurrency(monthlyMetrics.totalIncome, baseCurrency, true)}
            </span>
            <span>•</span>
            <span className="flex items-center text-rose-500 font-semibold">
              <ArrowDownRight className="w-3.5 h-3.5" /> -{formatCurrency(monthlyMetrics.totalExpenses, baseCurrency, true)}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Tasa de Ahorro / Inversión */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm relative overflow-hidden group hover:border-emerald-500/40 transition">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Tasa de Ahorro (Meta 20%)
          </span>
          <div className={`p-2 rounded-2xl ${
            isSavingsGood 
              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
              : 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
          }`}>
            <PiggyBank className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {monthlyMetrics.savingsPercent}%
            </span>
            <span className="text-xs text-slate-500 font-bold">
              ({formatCurrency(monthlyMetrics.savingsSpent, baseCurrency)})
            </span>
          </div>

          {/* Barra de progreso */}
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isSavingsGood ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              style={{ width: `${Math.min(100, (monthlyMetrics.savingsPercent / 20) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. Auditor de Fugas (Gastos Imprevistos) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm relative overflow-hidden group hover:border-amber-500/40 transition">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Fugas / Imprevistos
          </span>
          <div className={`p-2 rounded-2xl ${
            isUnplannedHigh
              ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
          }`}>
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-baseline gap-2">
            <span className={`text-2xl sm:text-3xl font-black ${
              isUnplannedHigh ? 'text-amber-600 dark:text-amber-400' : 'text-slate-900 dark:text-white'
            }`}>
              {monthlyMetrics.unplannedPercent}%
            </span>
            <span className="text-xs text-slate-500 font-bold">
              del gasto total
            </span>
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-slate-500 font-medium">
            <span>Monto no planeado:</span>
            <span className="font-bold text-amber-600 dark:text-amber-400">
              {formatCurrency(monthlyMetrics.unplannedExpenses, baseCurrency)}
            </span>
          </div>
        </div>
      </div>

      {/* 4. Patrimonio Neto Consolidado */}
      <div className="bg-gradient-to-tr from-slate-900 via-slate-800 to-emerald-950 text-white p-5 rounded-3xl shadow-md border border-slate-800/80 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            Patrimonio Consolidado
          </span>
          <div className="p-2 rounded-2xl bg-white/10 text-emerald-400 backdrop-blur-xs">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-3">
          <div className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            {formatCurrency(monthlyMetrics.totalNetWorth, baseCurrency)}
          </div>
          <p className="text-[11px] text-slate-300 mt-2">
            Suma de todas tus cuentas (Bancos + Inversiones + Efectivo)
          </p>
        </div>
      </div>

    </div>
  );
};
