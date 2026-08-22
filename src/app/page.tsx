'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MetricCards } from '@/components/dashboard/MetricCards';
import { Rule503020Card } from '@/components/dashboard/Rule503020Card';
import { PlannedVsUnplannedCard } from '@/components/dashboard/PlannedVsUnplannedCard';
import { AccountsOverview } from '@/components/dashboard/AccountsOverview';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { AnalyticsCharts } from '@/components/dashboard/AnalyticsCharts';
import { QuickAddModal } from '@/components/dashboard/QuickAddModal';
import { AIAdvisorModal } from '@/components/ai/AIAdvisorModal';
import { BudgetModal } from '@/components/budget/BudgetModal';
import { Plus, Sparkles, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isAIAdvisorOpen, setIsAIAdvisorOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 transition-colors pb-24">
      {/* Navbar Superior */}
      <Navbar
        onOpenQuickAdd={() => setIsQuickAddOpen(true)}
        onOpenAIAdvisor={() => setIsAIAdvisorOpen(true)}
        onOpenBudgetModal={() => setIsBudgetModalOpen(true)}
      />

      {/* Contenedor Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6 sm:space-y-8">
        
        {/* Banner de Bienvenida y Atajo IA */}
        <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-emerald-500/20">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Control Total de Finanzas & Fugas</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Tus finanzas personales, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Klaras y bajo control</span>.
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">
                Aplica la regla 50/30/20, audita gastos imprevistos y obtén diagnósticos ejecutivos con IA en tiempo real.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIsAIAdvisorOpen(true)}
                className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs sm:text-sm font-bold border border-white/20 flex items-center gap-2 transition"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Auditoría IA</span>
              </button>

              <button
                onClick={() => setIsQuickAddOpen(true)}
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black shadow-lg shadow-emerald-500/30 flex items-center gap-2 transition transform active:scale-95"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>+ Nuevo Movimiento</span>
              </button>
            </div>
          </div>
        </div>

        {/* 1. Tarjetas de Métricas Principales */}
        <MetricCards />

        {/* 2. Regla 50/30/20 & Auditor de Fugas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Rule503020Card />
          <PlannedVsUnplannedCard />
        </div>

        {/* 3. Gráficos Visuales & Cuentas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <AnalyticsCharts />
          </div>
          <div className="lg:col-span-2">
            <AccountsOverview />
          </div>
        </div>

        {/* 4. Historial Completo de Transacciones */}
        <RecentTransactions />

      </main>

      {/* Botón Flotante Rápido en Móviles */}
      <button
        onClick={() => setIsQuickAddOpen(true)}
        title="Registrar Gasto Rápido"
        className="fixed bottom-6 right-6 z-40 sm:hidden p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-2xl shadow-emerald-500/50 flex items-center justify-center transform active:scale-90 transition"
      >
        <Plus className="w-6 h-6 stroke-[3]" />
      </button>

      {/* Modales */}
      <QuickAddModal isOpen={isQuickAddOpen} onClose={() => setIsQuickAddOpen(false)} />
      <AIAdvisorModal isOpen={isAIAdvisorOpen} onClose={() => setIsAIAdvisorOpen(false)} />
      <BudgetModal isOpen={isBudgetModalOpen} onClose={() => setIsBudgetModalOpen(false)} />
    </div>
  );
}
