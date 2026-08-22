'use client';

import React, { useState } from 'react';
import { useFinance } from '@/context/FinanceContext';
import { Transaction } from '@/types/finance';
import { formatCurrency, formatRelativeDate } from '@/lib/utils';
import {
  Search,
  Trash2,
  Edit3,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { EditTransactionModal } from '@/components/dashboard/EditTransactionModal';

export const RecentTransactions: React.FC = () => {
  const { transactions, categories, accounts, deleteTransaction, baseCurrency } = useFinance();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'planned' | 'unplanned' | 'income' | 'expense'>('all');
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.notes && tx.notes.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;

    if (filterType === 'planned') return tx.type === 'expense' && tx.isPlanned;
    if (filterType === 'unplanned') return tx.type === 'expense' && !tx.isPlanned;
    if (filterType === 'income') return tx.type === 'income';
    if (filterType === 'expense') return tx.type === 'expense';

    return true;
  });

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-5">
      
      {/* Header & Filtros */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-black text-slate-900 dark:text-white">
            Historial de Movimientos
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {filteredTransactions.length} transacciones registradas • Haz clic para editar
          </p>
        </div>

        {/* Barra de Búsqueda */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por concepto, nota..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Tabs de Filtro Rápido */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        {[
          { key: 'all', label: 'Todos' },
          { key: 'planned', label: '🎯 Planificados' },
          { key: 'unplanned', label: '⚡ Imprevistos / Fugas' },
          { key: 'income', label: '↑ Ingresos' },
          { key: 'expense', label: '↓ Gastos' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilterType(tab.key as any)}
            className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition ${
              filterType === tab.key
                ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Lista de Transacciones */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
        {filteredTransactions.length === 0 ? (
          <div className="py-12 text-center text-slate-500 space-y-2">
            <Layers className="w-8 h-8 mx-auto opacity-30" />
            <p className="text-sm font-medium">No se encontraron movimientos con estos filtros.</p>
          </div>
        ) : (
          filteredTransactions.map((tx) => {
            const category = categories.find((c) => c.id === tx.categoryId);
            const account = accounts.find((a) => a.id === tx.accountId);
            const isIncome = tx.type === 'income';
            const isExpense = tx.type === 'expense';
            const isForeign = tx.originalCurrency !== baseCurrency;

            return (
              <div
                key={tx.id}
                className="py-3.5 flex items-center justify-between gap-3 group hover:bg-slate-50/90 dark:hover:bg-slate-800/40 px-2 rounded-2xl transition cursor-pointer"
                onClick={() => setEditingTx(tx)}
              >
                {/* Lado Izquierdo: Icono + Detalles */}
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="p-2.5 rounded-2xl text-white shadow-xs shrink-0"
                    style={{ backgroundColor: category ? category.color : '#64748b' }}
                  >
                    <DynamicIcon name={category?.icon || 'CircleDollarSign'} className="w-4 h-4" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                        {tx.description}
                      </span>
                      
                      {/* Badge Planificado vs Imprevisto */}
                      {isExpense && (
                        <span
                          className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full border ${
                            tx.isPlanned
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                              : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                          }`}
                        >
                          {tx.isPlanned ? 'Planificado' : 'Imprevisto'}
                        </span>
                      )}

                      {/* Badge de la Regla 50/30/20 */}
                      {isExpense && tx.bucket !== 'none' && (
                        <span className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 uppercase">
                          • {tx.bucket === 'needs' ? '50% Nec' : tx.bucket === 'wants' ? '30% Des' : '20% Ahorro'}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                      <span>{formatRelativeDate(tx.date)}</span>
                      <span>•</span>
                      <span>{account?.name || 'Cuenta'}</span>
                      {tx.notes && (
                        <>
                          <span>•</span>
                          <span className="italic truncate max-w-[140px] sm:max-w-xs">{tx.notes}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Lado Derecho: Monto + Botones de Acción */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <div className="text-right" onClick={() => setEditingTx(tx)}>
                    <div
                      className={`text-sm sm:text-base font-black ${
                        isIncome
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {isIncome ? '+' : '-'}
                      {formatCurrency(tx.amountInBase, baseCurrency)}
                    </div>

                    {isForeign && (
                      <div className="text-[10px] text-slate-500 font-semibold">
                        ({formatCurrency(tx.amount, tx.originalCurrency)})
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setEditingTx(tx)}
                    title="Editar movimiento"
                    className="p-1.5 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      if (confirm(`¿Eliminar "${tx.description}"?`)) {
                        deleteTransaction(tx.id);
                      }
                    }}
                    title="Eliminar movimiento"
                    className="p-1.5 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* Modal para Editar Transacción */}
      <EditTransactionModal
        isOpen={!!editingTx}
        transaction={editingTx}
        onClose={() => setEditingTx(null)}
      />

    </div>
  );
};
