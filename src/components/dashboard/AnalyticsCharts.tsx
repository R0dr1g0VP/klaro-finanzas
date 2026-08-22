'use client';

import React, { useState } from 'react';
import { useFinance } from '@/context/FinanceContext';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import { formatCurrency } from '@/lib/utils';
import { PieChart as PieIcon, BarChart3 } from 'lucide-react';

export const AnalyticsCharts: React.FC = () => {
  const { transactions, categories, selectedMonth, baseCurrency, monthlyMetrics } = useFinance();
  const [chartType, setChartType] = useState<'categories' | 'flow'>('categories');

  const currentExpenses = transactions.filter(
    (t) => t.date.startsWith(selectedMonth) && t.type === 'expense'
  );

  // Agrupar por categoría
  const categoryTotals: Record<string, number> = {};
  currentExpenses.forEach((t) => {
    categoryTotals[t.categoryId] = (categoryTotals[t.categoryId] || 0) + t.amountInBase;
  });

  const pieData = Object.entries(categoryTotals)
    .map(([catId, value]) => {
      const cat = categories.find((c) => c.id === catId);
      return {
        name: cat ? cat.name : 'Varios',
        value,
        color: cat ? cat.color : '#64748b',
      };
    })
    .sort((a, b) => b.value - a.value);

  // Datos para gráfico de barras 50/30/20
  const barData = [
    {
      name: 'Necesidades (50%)',
      Gastado: monthlyMetrics.needsSpent,
      Presupuesto: monthlyMetrics.needsBudget,
    },
    {
      name: 'Deseos (30%)',
      Gastado: monthlyMetrics.wantsSpent,
      Presupuesto: monthlyMetrics.wantsBudget,
    },
    {
      name: 'Ahorro (20%)',
      Gastado: monthlyMetrics.savingsSpent,
      Presupuesto: monthlyMetrics.savingsBudget,
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-5">
      
      {/* Header & Selector */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-black text-slate-900 dark:text-white">
            Distribución Visual del Gasto
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Análisis gráfico del mes de {selectedMonth}
          </p>
        </div>

        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setChartType('categories')}
            className={`p-1.5 rounded-lg text-xs font-bold transition ${
              chartType === 'categories'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500'
            }`}
            title="Ver por Categorías"
          >
            <PieIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => setChartType('flow')}
            className={`p-1.5 rounded-lg text-xs font-bold transition ${
              chartType === 'flow'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500'
            }`}
            title="Ver Comparativa Presupuesto"
          >
            <BarChart3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Gráfico */}
      <div className="h-64 w-full">
        {chartType === 'categories' ? (
          pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: number) => [formatCurrency(val, baseCurrency), 'Gasto']}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-xs text-slate-400">
              No hay gastos en este mes.
            </div>
          )
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip
                formatter={(val: number) => [formatCurrency(val, baseCurrency)]}
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="Gastado" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Presupuesto" fill="#64748b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

    </div>
  );
};
