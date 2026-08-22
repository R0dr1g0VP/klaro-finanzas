'use client';

import React, { useState } from 'react';
import { useFinance } from '@/context/FinanceContext';
import { CurrencyCode } from '@/types/finance';
import {
  Sparkles,
  Plus,
  Moon,
  Sun,
  Wallet,
  Calendar,
  Layers,
  ChevronDown,
  TrendingUp,
  Download,
  Upload,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface NavbarProps {
  onOpenQuickAdd: () => void;
  onOpenAIAdvisor: () => void;
  onOpenBudgetModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenQuickAdd,
  onOpenAIAdvisor,
  onOpenBudgetModal,
}) => {
  const {
    selectedMonth,
    setSelectedMonth,
    baseCurrency,
    setBaseCurrency,
    monthlyMetrics,
    exportDataJSON,
    importDataJSON,
  } = useFinance();

  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(exportDataJSON());
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `klaro-respaldo-${selectedMonth}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (content) {
          const success = importDataJSON(content);
          if (success) {
            alert('¡Datos restaurados con éxito en Klaro!');
          } else {
            alert('El archivo no tiene el formato correcto.');
          }
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  // Opciones de meses recientes
  const monthOptions = [
    { value: '2026-08', label: 'Agosto 2026' },
    { value: '2026-07', label: 'Julio 2026' },
    { value: '2026-06', label: 'Junio 2026' },
    { value: '2026-05', label: 'Mayo 2026' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          
          {/* Logo y Marca */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-2xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white font-bold text-xl tracking-tight">
              K
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 dark:text-white">
                  Klaro
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                  AI PRO
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                Finanzas Inteligentes • Regla 50/30/20
              </p>
            </div>
          </div>

          {/* Selector de Mes & Presupuesto */}
          <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-slate-800/70 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60">
            <Calendar className="w-4 h-4 ml-2 text-slate-500 dark:text-slate-400" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              aria-label="Seleccionar mes"
              className="bg-transparent text-sm font-semibold text-slate-800 dark:text-slate-200 outline-none cursor-pointer pr-2 py-1"
            >
              {monthOptions.map((opt) => (
                <option key={opt.value} value={opt.value} className="dark:bg-slate-900">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Acciones principales & Botones */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Selector de Moneda */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800/70 rounded-xl p-1 border border-slate-200 dark:border-slate-700/60">
              {(['MXN', 'USD', 'EUR'] as CurrencyCode[]).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setBaseCurrency(curr)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                    baseCurrency === curr
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-emerald-400 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            {/* Asesor IA Botón */}
            <button
              onClick={onOpenAIAdvisor}
              className="group relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-purple-500/25 transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span className="hidden sm:inline">Auditoría IA</span>
              <span className="sm:hidden">IA</span>
            </button>

            {/* Presupuesto */}
            <button
              onClick={onOpenBudgetModal}
              title="Ajustar Presupuesto y Regla 50/30/20"
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition"
            >
              <Layers className="w-4 h-4 text-emerald-500" />
              <span>Presupuesto</span>
            </button>

            {/* Registro Rápido */}
            <button
              onClick={onOpenQuickAdd}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/30 transition-all transform active:scale-95"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span className="hidden sm:inline">+ Registrar</span>
              <span className="sm:hidden">Gasto</span>
            </button>

            {/* Backup / Export Menu */}
            <button
              onClick={handleExport}
              title="Descargar Respaldo JSON"
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Modo Oscuro */}
            <button
              onClick={toggleTheme}
              title="Cambiar Tema Claro / Oscuro"
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
