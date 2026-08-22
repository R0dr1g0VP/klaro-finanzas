'use client';

import React, { useState } from 'react';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency } from '@/lib/utils';
import { Layers, X, Sparkles, Check, Calculator } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BudgetModal: React.FC<BudgetModalProps> = ({ isOpen, onClose }) => {
  const { categories, updateCategoryBudget, monthlyMetrics, baseCurrency } = useFinance();
  const [targetIncome, setTargetIncome] = useState<string>(
    monthlyMetrics.totalIncome > 0 ? monthlyMetrics.totalIncome.toString() : '40000'
  );

  if (!isOpen) return null;

  const handleAutoDistribute503020 = () => {
    const income = parseFloat(targetIncome);
    if (isNaN(income) || income <= 0) {
      alert('Ingresa un ingreso mensual válido para proyectar');
      return;
    }

    const needsTotal = income * 0.5;
    const wantsTotal = income * 0.3;
    const savingsTotal = income * 0.2;

    const needsCats = categories.filter((c) => c.bucket === 'needs');
    const wantsCats = categories.filter((c) => c.bucket === 'wants');
    const savingsCats = categories.filter((c) => c.bucket === 'savings');

    // Distribuir equitativamente entre las categorías de cada cubeta
    if (needsCats.length > 0) {
      const perCat = Math.round(needsTotal / needsCats.length);
      needsCats.forEach((c) => updateCategoryBudget(c.id, perCat));
    }
    if (wantsCats.length > 0) {
      const perCat = Math.round(wantsTotal / wantsCats.length);
      wantsCats.forEach((c) => updateCategoryBudget(c.id, perCat));
    }
    if (savingsCats.length > 0) {
      const perCat = Math.round(savingsTotal / savingsCats.length);
      savingsCats.forEach((c) => updateCategoryBudget(c.id, perCat));
    }

    alert('¡Presupuesto 50/30/20 calculado y aplicado a tus categorías!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Planificador de Presupuesto Mensual
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ajusta tus límites por categoría y optimiza con la regla 50/30/20.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auto Calculador 50/30/20 */}
        <div className="p-5 bg-emerald-50/50 dark:bg-emerald-950/20 border-b border-emerald-100 dark:border-emerald-900/40 space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
            <Calculator className="w-4 h-4" />
            Generador Automático de Presupuesto 50/30/20
          </span>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-60">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input
                type="number"
                placeholder="Ingreso mensual estimado"
                value={targetIncome}
                onChange={(e) => setTargetIncome(e.target.value)}
                className="w-full pl-7 pr-3 py-2 text-sm font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="button"
              onClick={handleAutoDistribute503020}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Calcular y Repartir 50/30/20</span>
            </button>
          </div>
        </div>

        {/* Lista de Categorías */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {(['needs', 'wants', 'savings'] as const).map((bucket) => {
            const bucketName =
              bucket === 'needs'
                ? '1. Necesidades Básicas (50%)'
                : bucket === 'wants'
                ? '2. Deseos & Estilo de Vida (30%)'
                : '3. Ahorro & Inversión (20%)';

            const bucketCats = categories.filter((c) => c.bucket === bucket);
            const totalBucketBudget = bucketCats.reduce((acc, c) => acc + c.monthlyBudget, 0);

            return (
              <div key={bucket} className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {bucketName}
                  </h4>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Total: {formatCurrency(totalBucketBudget, baseCurrency)}
                  </span>
                </div>

                <div className="space-y-2">
                  {bucketCats.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className="p-2 rounded-xl text-white shadow-xs"
                          style={{ backgroundColor: cat.color }}
                        >
                          <DynamicIcon name={cat.icon} className="w-4 h-4" />
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {cat.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 font-bold">$</span>
                        <input
                          type="number"
                          value={cat.monthlyBudget}
                          onChange={(e) => updateCategoryBudget(cat.id, parseFloat(e.target.value) || 0)}
                          className="w-24 sm:w-28 px-2.5 py-1 text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 text-right"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-end bg-slate-50 dark:bg-slate-900/60">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs shadow-md transition"
          >
            Listo, Guardar
          </button>
        </div>

      </div>
    </div>
  );
};
