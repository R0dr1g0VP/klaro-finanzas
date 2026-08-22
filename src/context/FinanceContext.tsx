'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Account,
  Category,
  CurrencyCode,
  ExchangeRates,
  MonthlyBudget,
  RuleBucket,
  Transaction,
  TransactionType,
} from '@/types/finance';
import {
  DEFAULT_EXCHANGE_RATES,
  INITIAL_ACCOUNTS,
  INITIAL_CATEGORIES,
  INITIAL_TRANSACTIONS,
} from '@/lib/constants';

interface FinanceContextType {
  transactions: Transaction[];
  accounts: Account[];
  categories: Category[];
  exchangeRates: ExchangeRates;
  selectedMonth: string; // YYYY-MM
  setSelectedMonth: (month: string) => void;
  baseCurrency: CurrencyCode;
  setBaseCurrency: (currency: CurrencyCode) => void;
  
  // Acciones de Transacciones
  addTransaction: (tx: Omit<Transaction, 'id' | 'createdAt' | 'amountInBase'>) => void;
  editTransaction: (id: string, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;

  // Acciones de Cuentas (CRUD Completo)
  addAccount: (account: Omit<Account, 'id'>) => void;
  editAccount: (id: string, account: Partial<Account>) => void;
  deleteAccount: (id: string) => void;
  updateAccountBalance: (id: string, newBalance: number) => void;

  // Acciones de Categorías (CRUD Completo)
  addCategory: (category: Omit<Category, 'id'>) => void;
  editCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  updateCategoryBudget: (categoryId: string, newBudget: number) => void;

  // Tasas de cambio
  updateExchangeRate: (currency: CurrencyCode, rate: number) => void;
  convertCurrency: (amount: number, from: CurrencyCode, to: CurrencyCode) => number;

  // Reseteo y Datos de Muestra
  resetToSampleData: () => void;
  exportDataJSON: () => string;
  importDataJSON: (jsonStr: string) => boolean;

  // Métricas calculadas para el mes seleccionado
  monthlyMetrics: {
    totalIncome: number;
    totalExpenses: number;
    netBalance: number;
    needsSpent: number;
    wantsSpent: number;
    savingsSpent: number;
    needsBudget: number;
    wantsBudget: number;
    savingsBudget: number;
    needsPercent: number;
    wantsPercent: number;
    savingsPercent: number;
    plannedExpenses: number;
    unplannedExpenses: number;
    unplannedPercent: number;
    totalNetWorth: number;
  };
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const STORAGE_KEYS = {
  TRANSACTIONS: 'klaro_transactions_v2',
  ACCOUNTS: 'klaro_accounts_v2',
  CATEGORIES: 'klaro_categories_v2',
  RATES: 'klaro_rates_v2',
  BASE_CURRENCY: 'klaro_base_currency_v2',
};

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>(DEFAULT_EXCHANGE_RATES);
  const [baseCurrency, setBaseCurrency] = useState<CurrencyCode>('MXN');
  const [selectedMonth, setSelectedMonth] = useState<string>('2026-08');

  // Cargar de LocalStorage
  useEffect(() => {
    try {
      const savedTx = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      const savedAcc = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
      const savedCat = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      const savedRates = localStorage.getItem(STORAGE_KEYS.RATES);
      const savedCur = localStorage.getItem(STORAGE_KEYS.BASE_CURRENCY);

      if (savedTx) setTransactions(JSON.parse(savedTx));
      if (savedAcc) setAccounts(JSON.parse(savedAcc));
      if (savedCat) setCategories(JSON.parse(savedCat));
      if (savedRates) setExchangeRates(JSON.parse(savedRates));
      if (savedCur) setBaseCurrency(savedCur as CurrencyCode);
    } catch (e) {
      console.error('Error cargando datos locales', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Guardar en LocalStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
      localStorage.setItem(STORAGE_KEYS.RATES, JSON.stringify(exchangeRates));
      localStorage.setItem(STORAGE_KEYS.BASE_CURRENCY, baseCurrency);
    } catch (e) {
      console.error('Error guardando datos', e);
    }
  }, [transactions, accounts, categories, exchangeRates, baseCurrency, isLoaded]);

  const convertCurrency = (amount: number, from: CurrencyCode, to: CurrencyCode): number => {
    if (from === to) return amount;
    const rateFrom = exchangeRates[from] || 1;
    const amountInMXN = amount * rateFrom;
    const rateTo = exchangeRates[to] || 1;
    return amountInMXN / rateTo;
  };

  const addTransaction = (txData: Omit<Transaction, 'id' | 'createdAt' | 'amountInBase'>) => {
    const rate = txData.exchangeRate || exchangeRates[txData.originalCurrency] || 1;
    const amountInBase = txData.amount * rate;

    const newTx: Transaction = {
      ...txData,
      id: `tx-${Date.now()}`,
      exchangeRate: rate,
      amountInBase,
      createdAt: new Date().toISOString(),
    };

    setTransactions(prev => [newTx, ...prev]);

    setAccounts(prevAccounts =>
      prevAccounts.map(acc => {
        if (acc.id === txData.accountId) {
          const diff = txData.originalCurrency === acc.currency
            ? txData.amount
            : convertCurrency(txData.amount, txData.originalCurrency, acc.currency);

          if (txData.type === 'income') {
            return { ...acc, balance: acc.balance + diff };
          } else if (txData.type === 'expense') {
            return { ...acc, balance: acc.balance - diff };
          }
        }
        if (txData.type === 'transfer' && txData.toAccountId && acc.id === txData.toAccountId) {
          const diff = txData.originalCurrency === acc.currency
            ? txData.amount
            : convertCurrency(txData.amount, txData.originalCurrency, acc.currency);
          return { ...acc, balance: acc.balance + diff };
        }
        return acc;
      })
    );
  };

  const editTransaction = (id: string, updatedFields: Partial<Transaction>) => {
    setTransactions(prev =>
      prev.map(t => {
        if (t.id === id) {
          const updated = { ...t, ...updatedFields };
          if (updatedFields.amount || updatedFields.originalCurrency || updatedFields.exchangeRate) {
            const rate = updated.exchangeRate || exchangeRates[updated.originalCurrency] || 1;
            updated.amountInBase = updated.amount * rate;
          }
          return updated;
        }
        return t;
      })
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // Cuentas CRUD
  const addAccount = (accountData: Omit<Account, 'id'>) => {
    const newAcc: Account = {
      ...accountData,
      id: `acc-${Date.now()}`,
    };
    setAccounts(prev => [...prev, newAcc]);
  };

  const editAccount = (id: string, updated: Partial<Account>) => {
    setAccounts(prev => prev.map(a => (a.id === id ? { ...a, ...updated } : a)));
  };

  const deleteAccount = (id: string) => {
    setAccounts(prev => prev.filter(a => a.id !== id));
  };

  const updateAccountBalance = (id: string, newBalance: number) => {
    setAccounts(prev => prev.map(a => (a.id === id ? { ...a, balance: newBalance } : a)));
  };

  // Categorías CRUD
  const addCategory = (categoryData: Omit<Category, 'id'>) => {
    const newCat: Category = {
      ...categoryData,
      id: `cat-${Date.now()}`,
    };
    setCategories(prev => [...prev, newCat]);
  };

  const editCategory = (id: string, updated: Partial<Category>) => {
    setCategories(prev => prev.map(c => (c.id === id ? { ...c, ...updated } : c)));
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const updateCategoryBudget = (categoryId: string, newBudget: number) => {
    setCategories(prev =>
      prev.map(c => (c.id === categoryId ? { ...c, monthlyBudget: newBudget } : c))
    );
  };

  const updateExchangeRate = (currency: CurrencyCode, rate: number) => {
    setExchangeRates(prev => ({
      ...prev,
      [currency]: rate,
      lastUpdated: new Date().toISOString(),
    }));
  };

  const resetToSampleData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setAccounts(INITIAL_ACCOUNTS);
    setCategories(INITIAL_CATEGORIES);
    setExchangeRates(DEFAULT_EXCHANGE_RATES);
  };

  const exportDataJSON = () => {
    return JSON.stringify(
      {
        transactions,
        accounts,
        categories,
        exchangeRates,
        exportedAt: new Date().toISOString(),
      },
      null,
      2
    );
  };

  const importDataJSON = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.transactions && parsed.accounts && parsed.categories) {
        setTransactions(parsed.transactions);
        setAccounts(parsed.accounts);
        setCategories(parsed.categories);
        if (parsed.exchangeRates) setExchangeRates(parsed.exchangeRates);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  // Métricas mensuales
  const monthlyMetrics = useMemo(() => {
    const currentMonthTxs = transactions.filter(t => t.date.startsWith(selectedMonth));

    let totalIncome = 0;
    let totalExpenses = 0;
    let needsSpent = 0;
    let wantsSpent = 0;
    let savingsSpent = 0;
    let plannedExpenses = 0;
    let unplannedExpenses = 0;

    currentMonthTxs.forEach(tx => {
      if (tx.type === 'income') {
        totalIncome += tx.amountInBase;
      } else if (tx.type === 'expense') {
        totalExpenses += tx.amountInBase;
        if (tx.isPlanned) {
          plannedExpenses += tx.amountInBase;
        } else {
          unplannedExpenses += tx.amountInBase;
        }

        if (tx.bucket === 'needs') needsSpent += tx.amountInBase;
        else if (tx.bucket === 'wants') wantsSpent += tx.amountInBase;
        else if (tx.bucket === 'savings') savingsSpent += tx.amountInBase;
      }
    });

    let needsBudget = 0;
    let wantsBudget = 0;
    let savingsBudget = 0;

    categories.forEach(cat => {
      if (cat.bucket === 'needs') needsBudget += cat.monthlyBudget;
      else if (cat.bucket === 'wants') wantsBudget += cat.monthlyBudget;
      else if (cat.bucket === 'savings') savingsBudget += cat.monthlyBudget;
    });

    const effectiveBase = totalIncome > 0 ? totalIncome : totalExpenses;
    const needsPercent = effectiveBase > 0 ? Math.round((needsSpent / effectiveBase) * 100) : 0;
    const wantsPercent = effectiveBase > 0 ? Math.round((wantsSpent / effectiveBase) * 100) : 0;
    const savingsPercent = effectiveBase > 0 ? Math.round((savingsSpent / effectiveBase) * 100) : 0;
    const unplannedPercent = totalExpenses > 0 ? Math.round((unplannedExpenses / totalExpenses) * 100) : 0;

    const totalNetWorth = accounts.reduce((acc, account) => {
      const balanceInMXN = account.currency === 'MXN'
        ? account.balance
        : account.balance * (exchangeRates[account.currency] || 1);
      return acc + balanceInMXN;
    }, 0);

    return {
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
      needsSpent,
      wantsSpent,
      savingsSpent,
      needsBudget: needsBudget || totalIncome * 0.5,
      wantsBudget: wantsBudget || totalIncome * 0.3,
      savingsBudget: savingsBudget || totalIncome * 0.2,
      needsPercent,
      wantsPercent,
      savingsPercent,
      plannedExpenses,
      unplannedExpenses,
      unplannedPercent,
      totalNetWorth,
    };
  }, [transactions, accounts, categories, selectedMonth, exchangeRates]);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        accounts,
        categories,
        exchangeRates,
        selectedMonth,
        setSelectedMonth,
        baseCurrency,
        setBaseCurrency,
        addTransaction,
        editTransaction,
        deleteTransaction,
        addAccount,
        editAccount,
        deleteAccount,
        updateAccountBalance,
        addCategory,
        editCategory,
        deleteCategory,
        updateCategoryBudget,
        updateExchangeRate,
        convertCurrency,
        resetToSampleData,
        exportDataJSON,
        importDataJSON,
        monthlyMetrics,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance debe ser utilizado dentro de un FinanceProvider');
  }
  return context;
};
