import { Category, RuleBucket, TransactionType } from '@/types/finance';

export interface ParsedNLPTransaction {
  description: string;
  amount: number;
  type: TransactionType;
  categoryId?: string;
  bucket: RuleBucket;
  isPlanned: boolean;
  currency: 'MXN' | 'USD' | 'EUR';
}

export function parseNaturalLanguageInput(
  input: string,
  categories: Category[]
): ParsedNLPTransaction {
  const text = input.trim();
  const lower = text.toLowerCase();

  // 1. Detectar divisa
  let currency: 'MXN' | 'USD' | 'EUR' = 'MXN';
  if (lower.includes('usd') || lower.includes('dolar') || lower.includes('dólar') || lower.includes('$usd')) {
    currency = 'USD';
  } else if (lower.includes('eur') || lower.includes('euro')) {
    currency = 'EUR';
  }

  // 2. Extraer monto numérico
  const amountMatch = text.match(/(?:[$€]?\s*)(\d+(?:[.,]\d+)?)/);
  const amount = amountMatch ? parseFloat(amountMatch[1].replace(',', '.')) : 0;

  // 3. Detectar si es ingreso o gasto
  const isIncomeKeywords = ['sueldo', 'nómina', 'nomina', 'deposito', 'depósito', 'pago recibido', 'ingreso', 'freelance', 'venta', 'rendimiento'];
  const isIncome = isIncomeKeywords.some(k => lower.includes(k));
  const type: TransactionType = isIncome ? 'income' : 'expense';

  // 4. Detectar si es imprevisto o planificado
  const isUnplannedKeywords = ['imprevisto', 'emergencia', 'antojo', 'no planeado', 'accidente', 'urgente', 'sorpresa', 'fuga'];
  const isPlanned = !isUnplannedKeywords.some(k => lower.includes(k));

  // 5. Detectar categoría
  let matchedCategory: Category | undefined;

  const keywordMap: Record<string, string[]> = {
    'cat-rent': ['renta', 'departamento', 'casa', 'arriendo'],
    'cat-groceries': ['super', 'súper', 'despensa', 'costco', 'walmart', 'soriana', 'mandado', 'mercado', 'comida'],
    'cat-utilities': ['luz', 'cfe', 'agua', 'internet', 'gas', 'telmex', 'totalplay'],
    'cat-health': ['doctor', 'medicina', 'farmacia', 'consulta', 'dentista', 'hospital'],
    'cat-transport': ['gasolina', 'uber', 'didi', 'taxi', 'metro', 'estacionamiento', 'llanta', 'caseta', 'auto'],
    'cat-education': ['curso', 'escuela', 'libro', 'colegiatura', 'universidad', 'udemy'],
    'cat-dining': ['restaurante', 'cena', 'comida fuera', 'tacos', 'starbucks', 'cafe', 'café', 'bar', 'chelas', 'cerveza', 'alitas'],
    'cat-entertainment': ['cine', 'fiesta', 'concierto', 'antro', 'videojuego', 'steam'],
    'cat-subscriptions': ['netflix', 'spotify', 'prime', 'disney', 'youtube', 'apple', 'icloud', 'hbo', 'chatgpt'],
    'cat-shopping': ['ropa', 'zapatos', 'amazon', 'mercado libre', 'shein', 'zara', 'compra'],
    'cat-trips': ['viaje', 'hotel', 'vuelo', 'airbnb', 'playa', 'vacaciones'],
    'cat-hobbies': ['gym', 'gimnasio', 'deporte', 'crossfit', 'pádel', 'padel'],
    'cat-emergency': ['fondo de emergencia', 'reserva'],
    'cat-investments': ['cetes', 'acciones', 'inversion', 'inversión', 'gbm', 'nu cajita', 'rendimientos'],
    'cat-salary': ['sueldo', 'nomina', 'nómina', 'quincena'],
    'cat-freelance': ['proyecto', 'cliente', 'honorarios', 'freelance'],
  };

  for (const [catId, keywords] of Object.entries(keywordMap)) {
    if (keywords.some(k => lower.includes(k))) {
      matchedCategory = categories.find(c => c.id === catId);
      break;
    }
  }

  // Fallback si no encuentra categoría específica
  if (!matchedCategory) {
    if (isIncome) {
      matchedCategory = categories.find(c => c.id === 'cat-other-income') || categories[0];
    } else {
      matchedCategory = categories.find(c => c.id === 'cat-dining') || categories[0];
    }
  }

  // Limpiar descripción
  let description = text
    .replace(/(?:[$€]?\s*)(\d+(?:[.,]\d+)?)/, '')
    .replace(/imprevisto|emergencia|antojo|no planeado|planeado|planificado/gi, '')
    .replace(/usd|dolares|dólares|eur|euros|mxn|pesos/gi, '')
    .trim();

  if (!description) {
    description = matchedCategory?.name || 'Gasto registrado';
  }

  return {
    description: description.charAt(0).toUpperCase() + description.slice(1),
    amount: Math.abs(amount),
    type,
    categoryId: matchedCategory?.id,
    bucket: matchedCategory?.bucket || 'needs',
    isPlanned,
    currency,
  };
}
