import { Account, Category, ExchangeRates, Transaction } from '@/types/finance';

export const DEFAULT_EXCHANGE_RATES: ExchangeRates = {
  MXN: 1.0,
  USD: 19.85, // 1 USD = 19.85 MXN
  EUR: 21.60, // 1 EUR = 21.60 MXN
  CAD: 14.50, // 1 CAD = 14.50 MXN
  GBP: 25.20, // 1 GBP = 25.20 MXN
  lastUpdated: new Date().toISOString(),
};

export const INITIAL_CATEGORIES: Category[] = [
  // Necesidades (50%)
  { id: 'cat-rent', name: 'Vivienda y Renta', icon: 'Home', color: '#3b82f6', bucket: 'needs', monthlyBudget: 12000 },
  { id: 'cat-groceries', name: 'Supermercado y Despensa', icon: 'ShoppingCart', color: '#06b6d4', bucket: 'needs', monthlyBudget: 6000 },
  { id: 'cat-utilities', name: 'Servicios (Luz, Agua, Internet)', icon: 'Zap', color: '#0284c7', bucket: 'needs', monthlyBudget: 2200 },
  { id: 'cat-health', name: 'Salud y Farmacia', icon: 'HeartPulse', color: '#10b981', bucket: 'needs', monthlyBudget: 1500 },
  { id: 'cat-transport', name: 'Transporte y Gasolina', icon: 'Car', color: '#64748b', bucket: 'needs', monthlyBudget: 2800 },
  { id: 'cat-education', name: 'Educación y Cursos', icon: 'GraduationCap', color: '#6366f1', bucket: 'needs', monthlyBudget: 1800 },

  // Deseos / Estilo de Vida (30%)
  { id: 'cat-dining', name: 'Restaurantes y Salidas', icon: 'Utensils', color: '#f59e0b', bucket: 'wants', monthlyBudget: 3500 },
  { id: 'cat-entertainment', name: 'Entretenimiento y Cine', icon: 'Film', color: '#ec4899', bucket: 'wants', monthlyBudget: 1500 },
  { id: 'cat-subscriptions', name: 'Suscripciones (Netflix, Spotify)', icon: 'Tv', color: '#8b5cf6', bucket: 'wants', monthlyBudget: 800 },
  { id: 'cat-shopping', name: 'Ropa y Compras Personales', icon: 'ShoppingBag', color: '#f43f5e', bucket: 'wants', monthlyBudget: 2500 },
  { id: 'cat-trips', name: 'Viajes y Escapadas', icon: 'Plane', color: '#14b8a6', bucket: 'wants', monthlyBudget: 3000 },
  { id: 'cat-hobbies', name: 'Hobbies y Deportes', icon: 'Dumbbell', color: '#eab308', bucket: 'wants', monthlyBudget: 1200 },

  // Ahorro & Inversión (20%)
  { id: 'cat-emergency', name: 'Fondo de Emergencia', icon: 'ShieldCheck', color: '#059669', bucket: 'savings', monthlyBudget: 4000 },
  { id: 'cat-investments', name: 'Inversiones (Cetes, Acciones)', icon: 'TrendingUp', color: '#10b981', bucket: 'savings', monthlyBudget: 5000 },
  { id: 'cat-goals', name: 'Metas (Auto, Casa)', icon: 'Target', color: '#22c55e', bucket: 'savings', monthlyBudget: 3000 },

  // Ingresos
  { id: 'cat-salary', name: 'Sueldo / Nómina', icon: 'Briefcase', color: '#10b981', bucket: 'none', monthlyBudget: 0 },
  { id: 'cat-freelance', name: 'Freelance y Proyectos', icon: 'Laptop', color: '#3b82f6', bucket: 'none', monthlyBudget: 0 },
  { id: 'cat-dividends', name: 'Rendimientos e Inversiones', icon: 'Coins', color: '#8b5cf6', bucket: 'none', monthlyBudget: 0 },
  { id: 'cat-other-income', name: 'Otros Ingresos', icon: 'PlusCircle', color: '#14b8a6', bucket: 'none', monthlyBudget: 0 },
];

export const INITIAL_ACCOUNTS: Account[] = [
  {
    id: 'acc-bbva',
    name: 'Nómina BBVA',
    type: 'checking',
    balance: 28450,
    currency: 'MXN',
    color: '#004481',
    iconName: 'Building2',
    institution: 'BBVA México',
  },
  {
    id: 'acc-nu',
    name: 'Tarjeta Nu (Crédito)',
    type: 'credit',
    balance: -4320,
    creditLimit: 35000,
    currency: 'MXN',
    color: '#820ad1',
    iconName: 'CreditCard',
    institution: 'Nu México',
  },
  {
    id: 'acc-hey',
    name: 'Ahorro / Inversión Hey',
    type: 'savings',
    balance: 62800,
    currency: 'MXN',
    color: '#1e293b',
    iconName: 'PiggyBank',
    institution: 'Hey Banco',
  },
  {
    id: 'acc-cash',
    name: 'Efectivo en Billetera',
    type: 'cash',
    balance: 1850,
    currency: 'MXN',
    color: '#059669',
    iconName: 'Wallet',
    institution: 'Billetera',
  },
  {
    id: 'acc-usd',
    name: 'Cuenta Dólares (Wise)',
    type: 'checking',
    balance: 450, // 450 USD (~ $8,932 MXN)
    currency: 'USD',
    color: '#2563eb',
    iconName: 'Globe',
    institution: 'Wise / USD',
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    description: 'Nómina Quincenal',
    amount: 25000,
    originalCurrency: 'MXN',
    exchangeRate: 1,
    amountInBase: 25000,
    date: '2026-08-15',
    type: 'income',
    categoryId: 'cat-salary',
    accountId: 'acc-bbva',
    isPlanned: true,
    bucket: 'none',
    notes: 'Primer pago quincenal de agosto',
    createdAt: new Date('2026-08-15T09:00:00Z').toISOString(),
  },
  {
    id: 'tx-2',
    description: 'Pago Renta Departamento',
    amount: 11500,
    originalCurrency: 'MXN',
    exchangeRate: 1,
    amountInBase: 11500,
    date: '2026-08-16',
    type: 'expense',
    categoryId: 'cat-rent',
    accountId: 'acc-bbva',
    isPlanned: true,
    bucket: 'needs',
    notes: 'Transferencia directa al arrendador',
    createdAt: new Date('2026-08-16T10:30:00Z').toISOString(),
  },
  {
    id: 'tx-3',
    description: 'Supermercado Costco y Despensa',
    amount: 3420,
    originalCurrency: 'MXN',
    exchangeRate: 1,
    amountInBase: 3420,
    date: '2026-08-17',
    type: 'expense',
    categoryId: 'cat-groceries',
    accountId: 'acc-nu',
    isPlanned: true,
    bucket: 'needs',
    notes: 'Compra de despensa mensual',
    createdAt: new Date('2026-08-17T17:45:00Z').toISOString(),
  },
  {
    id: 'tx-4',
    description: 'Cena con amigos en Terraza Roma',
    amount: 1450,
    originalCurrency: 'MXN',
    exchangeRate: 1,
    amountInBase: 1450,
    date: '2026-08-18',
    type: 'expense',
    categoryId: 'cat-dining',
    accountId: 'acc-nu',
    isPlanned: false, // ¡IMPREVISTO / ANTOJO!
    bucket: 'wants',
    notes: 'Salida no planeada del fin de semana',
    createdAt: new Date('2026-08-18T22:15:00Z').toISOString(),
  },
  {
    id: 'tx-5',
    description: 'Aportación a Fondo de Inversión',
    amount: 5000,
    originalCurrency: 'MXN',
    exchangeRate: 1,
    amountInBase: 5000,
    date: '2026-08-16',
    type: 'expense',
    categoryId: 'cat-investments',
    accountId: 'acc-bbva',
    isPlanned: true,
    bucket: 'savings',
    notes: 'Ahorro programado del 20%',
    createdAt: new Date('2026-08-16T11:00:00Z').toISOString(),
  },
  {
    id: 'tx-6',
    description: 'Reparación ponchadura de llanta',
    amount: 680,
    originalCurrency: 'MXN',
    exchangeRate: 1,
    amountInBase: 680,
    date: '2026-08-19',
    type: 'expense',
    categoryId: 'cat-transport',
    accountId: 'acc-cash',
    isPlanned: false, // ¡IMPREVISTO!
    bucket: 'needs',
    notes: 'Vulcanizadora urgente en periférico',
    createdAt: new Date('2026-08-19T14:20:00Z').toISOString(),
  },
  {
    id: 'tx-7',
    description: 'Suscripción Software Pro',
    amount: 25, // 25 USD
    originalCurrency: 'USD',
    exchangeRate: 19.85,
    amountInBase: 496.25,
    date: '2026-08-20',
    type: 'expense',
    categoryId: 'cat-subscriptions',
    accountId: 'acc-nu',
    isPlanned: true,
    bucket: 'wants',
    notes: 'Cobro en dólares en tarjeta Nu',
    createdAt: new Date('2026-08-20T08:00:00Z').toISOString(),
  }
];
