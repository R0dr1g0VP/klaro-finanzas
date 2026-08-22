'use client';

import React, { useState } from 'react';
import { useFinance } from '@/context/FinanceContext';
import { CurrencyCode, RuleBucket, TransactionType } from '@/types/finance';
import {
  X,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  ArrowRightLeft,
  Calendar,
  Wallet,
  Tag,
  DollarSign,
} from 'lucide-react';
import { parseNaturalLanguageInput } from '@/lib/nlpParser';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickAddModal: React.FC<QuickAddModalProps> = ({ isOpen, onClose }) => {
  const { categories, accounts, addTransaction, baseCurrency, exchangeRates } = useFinance();

  const [mode, setMode] = useState<'nlp' | 'manual'>('manual');
  const [nlpText, setNlpText] = useState('');

  // Form State
  const [type, setType] = useState<TransactionType>('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>('MXN');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'cat-dining');
  const [accountId, setAccountId] = useState(accounts[0]?.id || 'acc-bbva');
  const [toAccountId, setToAccountId] = useState(accounts[1]?.id || 'acc-hey');
  const [isPlanned, setIsPlanned] = useState<boolean>(true);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const currentCategory = categories.find((c) => c.id === categoryId);
  const bucket = currentCategory ? currentCategory.bucket : 'needs';

  const handleApplyNLP = () => {
    if (!nlpText.trim()) return;
    const parsed = parseNaturalLanguageInput(nlpText, categories);
    setDescription(parsed.description);
    setAmount(parsed.amount > 0 ? parsed.amount.toString() : '');
    setType(parsed.type);
    if (parsed.categoryId) setCategoryId(parsed.categoryId);
    setIsPlanned(parsed.isPlanned);
    setCurrency(parsed.currency);
    setMode('manual');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    if (!description.trim()) {
      alert('Por favor ingresa una descripción');
      return;
    }

    const rate = currency === 'MXN' ? 1 : exchangeRates[currency] || 1;

    addTransaction({
      description: description.trim(),
      amount: numAmount,
      originalCurrency: currency,
      exchangeRate: rate,
      date,
      type,
      categoryId,
      accountId,
      toAccountId: type === 'transfer' ? toAccountId : undefined,
      isPlanned: type === 'income' ? true : isPlanned,
      bucket: type === 'income' ? 'none' : bucket,
      notes: notes.trim() || undefined,
    });

    // Resetear formulario
    setDescription('');
    setAmount('');
    setNlpText('');
    setIsPlanned(true);
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden transition-all max-h-[92vh] flex flex-col">
        
        {/* Header con tabs */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('manual')}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                mode === 'manual'
                  ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
              }`}
            >
              ⚡ Registro Rápido
            </button>
            <button
              type="button"
              onClick={() => setMode('nlp')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                mode === 'nlp'
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Por Voz / Texto IA</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido del Modal */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          
          {/* Pestaña NLP */}
          {mode === 'nlp' && (
            <div className="space-y-4 bg-violet-50/50 dark:bg-violet-950/20 p-4 rounded-2xl border border-violet-200/60 dark:border-violet-900/40">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-violet-600 text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Registro con Lenguaje Natural
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Escribe tal como lo pensarías y Klaro detectará monto, categoría e imprevistos automáticamente.
                  </p>
                </div>
              </div>

              <textarea
                value={nlpText}
                onChange={(e) => setNlpText(e.target.value)}
                placeholder="Ejemplo: 'Cena con tacos 350 imprevisto' o 'Uber al aeropuerto 450 en dólares' o 'Nómina 25000'"
                className="w-full h-24 p-3 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-violet-500 outline-none resize-none"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={handleApplyNLP}
                  className="w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-violet-600/30 transition"
                >
                  <Zap className="w-4 h-4" />
                  <span>Interpretar y Autocompletar</span>
                </button>
              </div>
            </div>
          )}

          {/* Formulario Principal */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Selector de Tipo (Gasto, Ingreso, Transferencia) */}
            <div className="grid grid-cols-3 gap-2 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl">
              <button
                type="button"
                onClick={() => setType('expense')}
                className={`py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
                  type === 'expense'
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-700/50'
                }`}
              >
                <ArrowDownRight className="w-3.5 h-3.5" />
                <span>Gasto</span>
              </button>
              <button
                type="button"
                onClick={() => setType('income')}
                className={`py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
                  type === 'income'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-700/50'
                }`}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>Ingreso</span>
              </button>
              <button
                type="button"
                onClick={() => setType('transfer')}
                className={`py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
                  type === 'transfer'
                    ? 'bg-indigo-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-700/50'
                }`}
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>Transferir</span>
              </button>
            </div>

            {/* Input de Monto & Moneda */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Monto
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400 font-bold text-xl">
                  $
                </div>
                <input
                  type="number"
                  step="any"
                  autoFocus
                  required
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-8 pr-24 py-3 text-2xl font-black rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none transition"
                />
                <div className="absolute right-2 flex items-center bg-slate-200 dark:bg-slate-700 rounded-xl p-0.5">
                  {(['MXN', 'USD', 'EUR'] as CurrencyCode[]).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={`px-2 py-1 text-xs font-bold rounded-lg transition ${
                        currency === cur
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-emerald-400 shadow-xs'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>
              {currency !== 'MXN' && (
                <p className="text-[11px] text-slate-500 mt-1">
                  ≈ ${(parseFloat(amount || '0') * (exchangeRates[currency] || 1)).toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN (Tasa: 1 {currency} = ${exchangeRates[currency]} MXN)
                </p>
              )}
            </div>

            {/* SWITCH DIFERENCIADOR: ¿PLANIFICADO O IMPREVISTO? (Solo para gastos) */}
            {type === 'expense' && (
              <div className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Naturaleza del Gasto:
                  </span>
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                    isPlanned 
                      ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border border-emerald-300'
                      : 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 border border-amber-300'
                  }`}>
                    {isPlanned ? '🎯 Presupuestado' : '⚡ Fuga / Imprevisto'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlanned(true)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                      isPlanned
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Planificado</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlanned(false)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                      !isPlanned
                        ? 'bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Imprevisto / Antojo</span>
                  </button>
                </div>
              </div>
            )}

            {/* Concepto / Descripción */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Concepto / Descripción
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Supermercado, Renta, Cena con amigos, Uber..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            {/* Selector de Categoría (si no es transferencia) */}
            {type !== 'transfer' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Categoría
                  </label>
                  {currentCategory && type === 'expense' && (
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      Regla 50/30/20: <strong className="text-slate-700 dark:text-slate-200 uppercase">
                        {currentCategory.bucket === 'needs' ? 'Necesidad (50%)' : currentCategory.bucket === 'wants' ? 'Deseo (30%)' : 'Ahorro (20%)'}
                      </strong>
                    </span>
                  )}
                </div>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <optgroup label="Necesidades Básicas (50%)">
                    {categories.filter(c => c.bucket === 'needs').map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Deseos & Estilo de Vida (30%)">
                    {categories.filter(c => c.bucket === 'wants').map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Ahorro & Inversiones (20%)">
                    {categories.filter(c => c.bucket === 'savings').map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Ingresos">
                    {categories.filter(c => c.bucket === 'none').map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </optgroup>
                </select>
              </div>
            )}

            {/* Cuenta de Origen & Destino */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {type === 'transfer' ? 'Cuenta de Origen' : 'Cuenta / Método'}
                </label>
                <select
                  value={accountId}
                  onChange={(e) => setAccountId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  {accounts.map(acc => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name} ({acc.currency})
                    </option>
                  ))}
                </select>
              </div>

              {type === 'transfer' ? (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Cuenta de Destino
                  </label>
                  <select
                    value={toAccountId}
                    onChange={(e) => setToAccountId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    {accounts.filter(a => a.id !== accountId).map(acc => (
                      <option key={acc.id} value={acc.id}>
                        {acc.name} ({acc.currency})
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Fecha
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              )}
            </div>

            {/* Botón Guardar */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-600/30 transition-all transform active:scale-98"
              >
                Guardar Transacción en Klaro
              </button>
            </div>

          </form>

        </div>

      </div>
    </div>
  );
};
