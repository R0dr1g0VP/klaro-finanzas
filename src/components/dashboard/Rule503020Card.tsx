'use client';

import React from 'react';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency } from '@/lib/utils';
import { Layers, ShieldCheck, Heart, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';

export const Rule503020Card: React.FC = () => {
  const { monthlyMetrics, baseCurrency } = useFinance();

  const totalBase = monthlyMetrics.totalIncome || monthlyMetrics.totalExpenses || 1;

  // Calculos de porcentajes reales
  const needsPct = monthlyMetrics.needsPercent;
  const wantsPct = monthlyMetrics.wantsPercent;
  const savingsPct = monthlyMetrics.savingsPercent;

  // Estados visuales
  const getStatusBadge = (type: 'needs' | 'wants' | 'savings') => {
    if (type === 'needs') {
      if (needsPct <= 50) return { label: 'Excelente (≤50%)', color: 'text-emerald-700 bg-emerald-100 dark:bg-emerald-950/80 dark:text-emerald-400 border-emerald-300' };
      if (needsPct <= 60) return { label: 'Aceptable (51-60%)', color: 'text-amber-700 bg-amber-100 dark:bg-amber-950/80 dark:text-amber-400 border-amber-300' };
      return { label: 'Alto (>60%)', color: 'text-rose-700 bg-rose-100 dark:bg-rose-950/80 dark:text-rose-400 border-rose-300' };
    }
    if (type === 'wants') {
      if (wantsPct <= 30) return { label: 'En Rango (≤30%)', color: 'text-emerald-700 bg-emerald-100 dark:bg-emerald-950/80 dark:text-emerald-400 border-emerald-300' };
      if (wantsPct <= 40) return { label: 'Alerta (31-40%)', color: 'text-amber-700 bg-amber-100 dark:bg-amber-950/80 dark:text-amber-400 border-amber-300' };
      return { label: 'Excedido (>40%)', color: 'text-rose-700 bg-rose-100 dark:bg-rose-950/80 dark:text-rose-400 border-rose-300' };
    }
    if (type === 'savings') {
      if (savingsPct >= 20) return { label: 'Meta Cumplida (≥20%)', color: 'text-emerald-700 bg-emerald-100 dark:bg-emerald-950/80 dark:text-emerald-400 border-emerald-300' };
      if (savingsPct >= 10) return { label: 'En Camino (10-19%)', color: 'text-amber-700 bg-amber-100 dark:bg-amber-950/80 dark:text-amber-400 border-amber-300' };
      return { label: 'Bajo (<10%)', color: 'text-rose-700 bg-rose-100 dark:bg-rose-950/80 dark:text-rose-400 border-rose-300' };
    }
    return { label: '', color: '' };
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              Salud Financiera (Regla 50 / 30 / 20)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Distribución inteligente de tus ingresos para estabilidad y crecimiento.
            </p>
          </div>
        </div>

        {/* Barra combinada compacta */}
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
          <span className="inline-block w-3 h-3 rounded-full bg-blue-500" /> 50%
          <span className="inline-block w-3 h-3 rounded-full bg-amber-500 ml-2" /> 30%
          <span className="inline-block w-3 h-3 rounded-full bg-emerald-500 ml-2" /> 20%
        </div>
      </div>

      {/* Barra de progreso trifásica */}
      <div className="space-y-2">
        <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
          <div
            style={{ width: `${Math.min(100, needsPct)}%` }}
            className="bg-blue-500 transition-all duration-700 relative group"
            title={`Necesidades: ${needsPct}%`}
          />
          <div
            style={{ width: `${Math.min(100, wantsPct)}%` }}
            className="bg-amber-500 transition-all duration-700 relative group"
            title={`Deseos: ${wantsPct}%`}
          />
          <div
            style={{ width: `${Math.min(100, savingsPct)}%` }}
            className="bg-emerald-500 transition-all duration-700 relative group"
            title={`Ahorro: ${savingsPct}%`}
          />
        </div>
      </div>

      {/* 3 Columnas de Desglose */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* 1. Necesidades (50%) */}
        <div className="p-4 rounded-2xl border border-blue-100 dark:border-blue-950/60 bg-blue-50/40 dark:bg-blue-950/20 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-800 dark:text-blue-300">
              1. Necesidades (50%)
            </span>
            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getStatusBadge('needs').color}`}>
              {getStatusBadge('needs').label}
            </span>
          </div>

          <div>
            <div className="text-xl font-black text-slate-900 dark:text-white">
              {formatCurrency(monthlyMetrics.needsSpent, baseCurrency)}
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 mt-1 font-medium">
              <span>Actual: <strong>{needsPct}%</strong></span>
              <span>Meta: <strong>50%</strong></span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-snug">
            Vivienda, despensa básica, luz, agua, transporte y salud indispensable.
          </p>
        </div>

        {/* 2. Deseos (30%) */}
        <div className="p-4 rounded-2xl border border-amber-100 dark:border-amber-950/60 bg-amber-50/40 dark:bg-amber-950/20 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              2. Deseos (30%)
            </span>
            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getStatusBadge('wants').color}`}>
              {getStatusBadge('wants').label}
            </span>
          </div>

          <div>
            <div className="text-xl font-black text-slate-900 dark:text-white">
              {formatCurrency(monthlyMetrics.wantsSpent, baseCurrency)}
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 mt-1 font-medium">
              <span>Actual: <strong>{wantsPct}%</strong></span>
              <span>Meta: <strong>30%</strong></span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-snug">
            Salidas a restaurantes, compras personales, viajes, suscripciones y entretenimiento.
          </p>
        </div>

        {/* 3. Ahorro e Inversión (20%) */}
        <div className="p-4 rounded-2xl border border-emerald-100 dark:border-emerald-950/60 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              3. Ahorro & Inversión (20%)
            </span>
            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${getStatusBadge('savings').color}`}>
              {getStatusBadge('savings').label}
            </span>
          </div>

          <div>
            <div className="text-xl font-black text-slate-900 dark:text-white">
              {formatCurrency(monthlyMetrics.savingsSpent, baseCurrency)}
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 mt-1 font-medium">
              <span>Actual: <strong>{savingsPct}%</strong></span>
              <span>Meta: <strong>20%</strong></span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-snug">
            Fondo de emergencia, aportaciones a Cetes/Bolsa y metas a largo plazo.
          </p>
        </div>

      </div>

    </div>
  );
};
