'use client';

import React, { useState } from 'react';
import { useFinance } from '@/context/FinanceContext';
import { Category, RuleBucket } from '@/types/finance';
import { formatCurrency } from '@/lib/utils';
import {
  Layers,
  X,
  Plus,
  Trash2,
  Sparkles,
  Info,
  ShieldCheck,
  AlertCircle,
  Heart,
  TrendingUp,
} from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BudgetModal: React.FC<BudgetModalProps> = ({ isOpen, onClose }) => {
  const {
    categories,
    updateCategoryBudget,
    addCategory,
    deleteCategory,
    monthlyMetrics,
    baseCurrency,
  } = useFinance();

  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatBucket, setNewCatBucket] = useState<RuleBucket>('wants');
  const [newCatBudget, setNewCatBudget] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('Tag');
  const [newCatColor, setNewCatColor] = useState('#6366f1');

  if (!isOpen) return null;

  // Sumas de presupuestos asignados por el usuario
  const needsBudgetTotal = categories
    .filter((c) => c.bucket === 'needs')
    .reduce((acc, c) => acc + c.monthlyBudget, 0);

  const wantsBudgetTotal = categories
    .filter((c) => c.bucket === 'wants')
    .reduce((acc, c) => acc + c.monthlyBudget, 0);

  const savingsBudgetTotal = categories
    .filter((c) => c.bucket === 'savings')
    .reduce((acc, c) => acc + c.monthlyBudget, 0);

  const totalAssignedBudget = needsBudgetTotal + wantsBudgetTotal + savingsBudgetTotal;

  const needsPct = totalAssignedBudget > 0 ? Math.round((needsBudgetTotal / totalAssignedBudget) * 100) : 0;
  const wantsPct = totalAssignedBudget > 0 ? Math.round((wantsBudgetTotal / totalAssignedBudget) * 100) : 0;
  const savingsPct = totalAssignedBudget > 0 ? Math.round((savingsBudgetTotal / totalAssignedBudget) * 100) : 0;

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    addCategory({
      name: newCatName.trim(),
      bucket: newCatBucket,
      monthlyBudget: parseFloat(newCatBudget) || 0,
      icon: newCatIcon,
      color: newCatColor,
    });

    setNewCatName('');
    setNewCatBudget('');
    setIsAddingCategory(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Personalizar Presupuesto & Categorías
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Define libremente tus límites por categoría. La regla 50/30/20 actúa como tu semáforo guía.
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

        {/* Semáforo Informativo 50/30/20 de tu Presupuesto Total */}
        <div className="p-5 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-emerald-500" />
              Semáforo de tu Presupuesto Total: {formatCurrency(totalAssignedBudget, baseCurrency)}
            </span>

            <button
              type="button"
              onClick={() => setIsAddingCategory(!isAddingCategory)}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAddingCategory ? 'Cancelar' : '+ Nueva Categoría'}</span>
            </button>
          </div>

          {/* Barra Visual del Semáforo */}
          <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
            <div
              style={{ width: `${needsPct}%` }}
              className="bg-blue-500 transition-all duration-300"
              title={`Necesidades: ${needsPct}%`}
            />
            <div
              style={{ width: `${wantsPct}%` }}
              className="bg-amber-500 transition-all duration-300"
              title={`Deseos: ${wantsPct}%`}
            />
            <div
              style={{ width: `${savingsPct}%` }}
              className="bg-emerald-500 transition-all duration-300"
              title={`Ahorro: ${savingsPct}%`}
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900">
              <span className="text-blue-700 dark:text-blue-300 font-bold block">1. Necesidades ({needsPct}%)</span>
              <span className="font-black text-slate-800 dark:text-slate-200">{formatCurrency(needsBudgetTotal, baseCurrency)}</span>
              <span className="text-[10px] text-slate-500 block">Sugerido: ~50%</span>
            </div>

            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900">
              <span className="text-amber-700 dark:text-amber-300 font-bold block">2. Deseos ({wantsPct}%)</span>
              <span className="font-black text-slate-800 dark:text-slate-200">{formatCurrency(wantsBudgetTotal, baseCurrency)}</span>
              <span className="text-[10px] text-slate-500 block">Sugerido: ~30%</span>
            </div>

            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
              <span className="text-emerald-700 dark:text-emerald-300 font-bold block">3. Ahorro ({savingsPct}%)</span>
              <span className="font-black text-slate-800 dark:text-slate-200">{formatCurrency(savingsBudgetTotal, baseCurrency)}</span>
              <span className="text-[10px] text-slate-500 block">Sugerido: ~20%</span>
            </div>
          </div>
        </div>

        {/* Formulario para Crear Categoría Nueva */}
        {isAddingCategory && (
          <form onSubmit={handleCreateCategory} className="p-4 bg-emerald-50/50 dark:bg-emerald-950/30 border-b border-emerald-200 dark:border-emerald-900/40 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Crear Categoría Personalizada
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Nombre (ej. Mascotas, Gym, Cursos...)"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none"
              />
              <select
                value={newCatBucket}
                onChange={(e) => setNewCatBucket(e.target.value as RuleBucket)}
                className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none"
              >
                <option value="needs">Necesidad Básica (50%)</option>
                <option value="wants">Deseo / Estilo de Vida (30%)</option>
                <option value="savings">Ahorro / Inversión (20%)</option>
                <option value="none">Ingreso</option>
              </select>
              <input
                type="number"
                placeholder="Presupuesto mensual ($)"
                value={newCatBudget}
                onChange={(e) => setNewCatBudget(e.target.value)}
                className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
              >
                Guardar Categoría
              </button>
            </div>
          </form>
        )}

        {/* Lista de Categorías con Inputs Libres */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {(['needs', 'wants', 'savings'] as const).map((bucket) => {
            const bucketName =
              bucket === 'needs'
                ? '1. Necesidades Básicas (Regla 50%)'
                : bucket === 'wants'
                ? '2. Deseos & Estilo de Vida (Regla 30%)'
                : '3. Ahorro & Inversión (Regla 20%)';

            const bucketCats = categories.filter((c) => c.bucket === bucket);

            return (
              <div key={bucket} className="space-y-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {bucketName}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {bucketCats.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className="p-2 rounded-xl text-white shadow-xs shrink-0"
                          style={{ backgroundColor: cat.color }}
                        >
                          <DynamicIcon name={cat.icon} className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {cat.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-xs text-slate-400 font-bold">$</span>
                        <input
                          type="number"
                          value={cat.monthlyBudget === 0 ? '' : cat.monthlyBudget}
                          placeholder="0"
                          onChange={(e) =>
                            updateCategoryBudget(cat.id, parseFloat(e.target.value) || 0)
                          }
                          className="w-20 px-2 py-1 text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 text-right"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`¿Eliminar la categoría "${cat.name}"?`)) {
                              deleteCategory(cat.id);
                            }
                          }}
                          title="Eliminar categoría"
                          className="p-1 text-slate-300 hover:text-rose-500 rounded transition"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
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
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition"
          >
            Listo, Guardar Presupuesto
          </button>
        </div>

      </div>
    </div>
  );
};
