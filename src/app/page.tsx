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
import {
  Plus,
  Sparkles,
  ShieldCheck,
  LayoutDashboard,
  Receipt,
  Layers,
  CreditCard,
} from 'lucide-react';

export default function HomePage() {
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isAIAdvisorOpen, setIsAIAdvisorOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState<'dashboard' | 'transactions' | 'accounts' | 'budget'>('dashboard');

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 transition-colors pb-28 sm:pb-20">
      {/* Navbar Superior */}
      <Navbar
        onOpenQuickAdd={() => setIsQuickAddOpen(true)}
        onOpenAIAdvisor={() => setIsAIAdvisorOpen(true)}
        onOpenBudgetModal={() => setIsBudgetModalOpen(true)}
      />

      {/* Contenedor Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 space-y-6">
        
        {/* Banner Informativo y Resumen */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-3xl p-5 sm:p-7 text-white relative overflow-hidden shadow-lg border border-slate-800">
          <div className="absolute -right-8 -bottom-8 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Klaro Control Financiero</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Tus finanzas, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">claras y en equilibrio</span>.
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">
                Lleva el control de gastos imprevistos, presupuesta con la regla 50/30/20 y recibe diagnósticos ejecutivos con IA.
              </p>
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

      {/* Barra de Navegación Inferior para Móviles (iOS / Android Feel) */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-around">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-emerald-500"
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-bold">Inicio</span>
        </button>

        <button
          onClick={() => setIsBudgetModalOpen(true)}
          className="flex flex-col items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-emerald-500"
        >
          <Layers className="w-5 h-5" />
          <span className="text-[10px] font-bold">Presupuesto</span>
        </button>

        {/* Botón Central Flotante */}
        <button
          onClick={() => setIsQuickAddOpen(true)}
          className="p-3 rounded-full bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/40 -mt-5 transform active:scale-95 transition"
        >
          <Plus className="w-6 h-6 stroke-[3]" />
        </button>

        <button
          onClick={() => setIsAIAdvisorOpen(true)}
          className="flex flex-col items-center gap-1 text-purple-600 dark:text-purple-400"
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px] font-bold">Auditoría IA</span>
        </button>
      </nav>

      {/* Modales */}
      <QuickAddModal isOpen={isQuickAddOpen} onClose={() => setIsQuickAddOpen(false)} />
      <AIAdvisorModal isOpen={isAIAdvisorOpen} onClose={() => setIsAIAdvisorOpen(false)} />
      <BudgetModal isOpen={isBudgetModalOpen} onClose={() => setIsBudgetModalOpen(false)} />
    </div>
  );
}
