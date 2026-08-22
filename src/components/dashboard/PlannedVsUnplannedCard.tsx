'use client';

import React from 'react';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency } from '@/lib/utils';
import { ShieldAlert, CheckCircle2, AlertOctagon, ArrowRight } from 'lucide-react';

export const PlannedVsUnplannedCard: React.FC = () => {
  const { monthlyMetrics, transactions, categories, selectedMonth, baseCurrency } = useFinance();

  const currentMonthTx = transactions.filter(t => t.date.startsWith(selectedMonth) && t.type === 'expense');
  const unplannedTxs = currentMonthTx.filter(t => !t.isPlanned);

  // Agrupar imprevistos por categoría
  const leaksByCategory: Record<string, number> = {};
  unplannedTxs.forEach(t => {
    leaksByCategory[t.categoryId] = (leaksByCategory[t.categoryId] || 0) + t.amountInBase;
  });

  const sortedLeaks = Object.entries(leaksByCategory)
    .map(([catId, amount]) => {
      const cat = categories.find(c => c.id === catId);
      return { name: cat ? cat.name : 'Varios', amount };
    })
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3);

  const plannedPercent = 100 - monthlyMetrics.unplannedPercent;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-5">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Auditor de Fugas e Imprevistos
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Control entre lo que presupuestaste y los antojos o emergencias.
            </p>
          </div>
        </div>

        <span className={`text-xs font-extrabold px-3 py-1 rounded-full border ${
          monthlyMetrics.unplannedPercent <= 15
            ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border-emerald-300'
            : 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 border-amber-300'
        }`}>
          {monthlyMetrics.unplannedPercent <= 15 ? 'Bajo Control' : 'Fugas Elevadas'}
        </span>
      </div>

      {/* Barras de Comparación */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Planificado */}
        <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Gastos Planificados
            </span>
            <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
              {plannedPercent}%
            </span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">
            {formatCurrency(monthlyMetrics.plannedExpenses, baseCurrency)}
          </div>
          <div className="w-full bg-emerald-200/60 dark:bg-emerald-900/40 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${plannedPercent}%` }}
            />
          </div>
        </div>

        {/* Imprevistos / Fugas */}
        <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4 text-amber-600" />
              Fugas / Imprevistos
            </span>
            <span className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
              {monthlyMetrics.unplannedPercent}%
            </span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">
            {formatCurrency(monthlyMetrics.unplannedExpenses, baseCurrency)}
          </div>
          <div className="w-full bg-amber-200/60 dark:bg-amber-900/40 h-2 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${monthlyMetrics.unplannedPercent}%` }}
            />
          </div>
        </div>

      </div>

      {/* Top Categorías de Imprevistos */}
      {sortedLeaks.length > 0 ? (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Principales categorías con fugas de dinero no planeadas:
          </span>
          <div className="flex flex-wrap gap-2">
            {sortedLeaks.map((leak, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-200 font-medium"
              >
                <span>{leak.name}:</span>
                <strong className="text-amber-600 dark:text-amber-400">
                  {formatCurrency(leak.amount, baseCurrency)}
                </strong>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
          🎉 ¡Excelente! No tienes gastos imprevistos registrados este mes.
        </p>
      )}

    </div>
  );
};
