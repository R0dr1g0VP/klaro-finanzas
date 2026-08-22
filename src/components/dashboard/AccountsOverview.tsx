'use client';

import React, { useState } from 'react';
import { useFinance } from '@/context/FinanceContext';
import { Account, AccountType, CurrencyCode } from '@/types/finance';
import { formatCurrency } from '@/lib/utils';
import {
  CreditCard,
  Plus,
  Building2,
  PiggyBank,
  Wallet,
  Globe,
  TrendingUp,
  X,
  Edit3,
  Trash2,
} from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

export const AccountsOverview: React.FC = () => {
  const { accounts, addAccount, editAccount, deleteAccount, exchangeRates, baseCurrency } = useFinance();
  
  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [type, setType] = useState<AccountType>('checking');
  const [balance, setBalance] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>('MXN');
  const [creditLimit, setCreditLimit] = useState('');
  const [institution, setInstitution] = useState('');

  const openAddModal = () => {
    setName('');
    setType('checking');
    setBalance('');
    setCurrency('MXN');
    setCreditLimit('');
    setInstitution('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (acc: Account) => {
    setEditingAccount(acc);
    setName(acc.name);
    setType(acc.type);
    setBalance(acc.balance.toString());
    setCurrency(acc.currency);
    setCreditLimit(acc.creditLimit ? acc.creditLimit.toString() : '');
    setInstitution(acc.institution || '');
  };

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addAccount({
      name: name.trim(),
      type,
      balance: parseFloat(balance) || 0,
      currency,
      creditLimit: type === 'credit' ? parseFloat(creditLimit) || 0 : undefined,
      color: type === 'credit' ? '#820ad1' : type === 'savings' ? '#059669' : type === 'cash' ? '#d97706' : '#004481',
      iconName: type === 'credit' ? 'CreditCard' : type === 'savings' ? 'PiggyBank' : type === 'cash' ? 'Wallet' : 'Building2',
      institution: institution.trim() || undefined,
    });

    setIsAddModalOpen(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAccount || !name.trim()) return;

    editAccount(editingAccount.id, {
      name: name.trim(),
      type,
      balance: parseFloat(balance) || 0,
      currency,
      creditLimit: type === 'credit' ? parseFloat(creditLimit) || 0 : undefined,
      institution: institution.trim() || undefined,
    });

    setEditingAccount(null);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-5">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Mis Cuentas & Tarjetas
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Visión unificada y edición de saldos en tiempo real.
            </p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Nueva Cuenta</span>
        </button>
      </div>

      {/* Grid de Cuentas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {accounts.map((acc) => {
          const isForeign = acc.currency !== baseCurrency;
          const balanceInBase = isForeign
            ? acc.balance * (exchangeRates[acc.currency] || 1)
            : acc.balance;

          const isCredit = acc.type === 'credit';
          const usedPct = isCredit && acc.creditLimit ? Math.min(100, Math.round((Math.abs(acc.balance) / acc.creditLimit) * 100)) : 0;

          return (
            <div
              key={acc.id}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-emerald-500/40 transition space-y-3 group relative"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className="p-2 rounded-xl text-white shadow-xs"
                    style={{ backgroundColor: acc.color }}
                  >
                    <DynamicIcon name={acc.iconName} className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                      {acc.name}
                    </h4>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {acc.institution || acc.type}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                    {acc.currency}
                  </span>
                  
                  {/* Botón Editar Cuenta */}
                  <button
                    onClick={() => openEditModal(acc)}
                    title="Editar cuenta / saldo"
                    className="p-1 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  >
                    <Edit3 className="w-3 h-3" />
                  </button>

                  {/* Botón Eliminar Cuenta */}
                  <button
                    onClick={() => {
                      if (confirm(`¿Eliminar la cuenta "${acc.name}"?`)) {
                        deleteAccount(acc.id);
                      }
                    }}
                    title="Eliminar cuenta"
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div>
                <div className={`text-lg font-black ${
                  isCredit ? 'text-purple-600 dark:text-purple-400' : 'text-slate-900 dark:text-white'
                }`}>
                  {formatCurrency(acc.balance, acc.currency)}
                </div>

                {isForeign && (
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                    ≈ {formatCurrency(balanceInBase, baseCurrency)}
                  </p>
                )}

                {isCredit && acc.creditLimit && (
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-semibold">
                      <span>Usado: {usedPct}%</span>
                      <span>Límite: {formatCurrency(acc.creditLimit, acc.currency, true)}</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          usedPct > 70 ? 'bg-rose-500' : usedPct > 40 ? 'bg-amber-500' : 'bg-purple-500'
                        }`}
                        style={{ width: `${usedPct}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Modal Crear / Editar Cuenta */}
      {(isAddModalOpen || !!editingAccount) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl w-full max-w-md space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {editingAccount ? `Editar "${editingAccount.name}"` : 'Agregar Nueva Cuenta o Tarjeta'}
              </h3>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingAccount(null);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={editingAccount ? handleSaveEdit : handleAddAccount} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Nombre de la Cuenta
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Santander Nómina, Tarjeta Nu, Efectivo..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Institución / Banco (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej. BBVA, Nu, Hey Banco, Mercado Pago..."
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Tipo
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as AccountType)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none"
                  >
                    <option value="checking">Débito / Nómina</option>
                    <option value="credit">Tarjeta de Crédito</option>
                    <option value="savings">Ahorro / Inversión</option>
                    <option value="cash">Efectivo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Moneda
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none"
                  >
                    <option value="MXN">MXN ($)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Saldo Actual
                </label>
                <input
                  type="number"
                  step="any"
                  required
                  placeholder="0.00"
                  value={balance}
                  onChange={(e) => setBalance(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {type === 'credit' && (
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Límite de Crédito
                  </label>
                  <input
                    type="number"
                    step="any"
                    placeholder="Ej. 30000"
                    value={creditLimit}
                    onChange={(e) => setCreditLimit(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition"
              >
                {editingAccount ? 'Guardar Cambios de Cuenta' : 'Crear Cuenta en Klaro'}
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
