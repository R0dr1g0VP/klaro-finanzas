export type TransactionType = 'income' | 'expense' | 'transfer';

export type RuleBucket = 'needs' | 'wants' | 'savings' | 'none';

export type CurrencyCode = 'MXN' | 'USD' | 'EUR' | 'CAD' | 'GBP';

export type AccountType = 'cash' | 'checking' | 'credit' | 'savings' | 'investment';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: CurrencyCode;
  color: string;
  iconName: string;
  creditLimit?: number; // Para tarjetas de crédito
  institution?: string; // BBVA, Santander, Nu, Hey Banco, Mercado Pago, etc.
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  bucket: RuleBucket;
  monthlyBudget: number;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  originalCurrency: CurrencyCode;
  exchangeRate: number; // Tasa respecto a MXN (Base)
  amountInBase: number; // Monto convertido a MXN
  date: string; // YYYY-MM-DD
  type: TransactionType;
  categoryId: string;
  accountId: string;
  toAccountId?: string; // Para transferencias entre cuentas
  isPlanned: boolean; // TRUE: Planificado / Presupuestado, FALSE: Imprevisto / Fuga
  bucket: RuleBucket;
  notes?: string;
  tags?: string[];
  createdAt: string;
}

export interface MonthlyBudget {
  month: string; // YYYY-MM
  targetIncome: number;
  customRule?: {
    needsPercent: number;
    wantsPercent: number;
    savingsPercent: number;
  };
}

export interface AIAnalysisReport {
  id: string;
  date: string;
  month: string;
  healthScore: number; // 0 - 100
  executiveSummary: string;
  needsSpent: number;
  needsPercent: number;
  wantsSpent: number;
  wantsPercent: number;
  savingsSaved: number;
  savingsPercent: number;
  totalIncome: number;
  totalExpenses: number;
  unplannedTotal: number;
  unplannedPercent: number;
  topUnplannedCategories: { name: string; amount: number }[];
  recommendations: string[];
  strengths: string[];
  areasOfImprovement: string[];
  suggestedActionPlan: string[];
}

export interface ExchangeRates {
  MXN: number;
  USD: number;
  EUR: number;
  CAD: number;
  GBP: number;
  lastUpdated: string;
}
