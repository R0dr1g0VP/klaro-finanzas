import { AIAnalysisReport, Category, Transaction } from '@/types/finance';

export function analyzeFinancesWithAI(
  transactions: Transaction[],
  categories: Category[],
  monthStr: string // e.g. "2026-08"
): AIAnalysisReport {
  const currentMonthTx = transactions.filter(t => t.date.startsWith(monthStr));

  let totalIncome = 0;
  let totalExpenses = 0;
  let needsSpent = 0;
  let wantsSpent = 0;
  let savingsSaved = 0;
  let unplannedTotal = 0;

  const unplannedByCat: Record<string, number> = {};

  currentMonthTx.forEach(tx => {
    if (tx.type === 'income') {
      totalIncome += tx.amountInBase;
    } else if (tx.type === 'expense') {
      totalExpenses += tx.amountInBase;

      if (!tx.isPlanned) {
        unplannedTotal += tx.amountInBase;
        unplannedByCat[tx.categoryId] = (unplannedByCat[tx.categoryId] || 0) + tx.amountInBase;
      }

      if (tx.bucket === 'needs') needsSpent += tx.amountInBase;
      else if (tx.bucket === 'wants') wantsSpent += tx.amountInBase;
      else if (tx.bucket === 'savings') savingsSaved += tx.amountInBase;
    }
  });

  const effectiveTotal = totalExpenses || 1;
  const needsPercent = Math.round((needsSpent / (totalIncome || effectiveTotal)) * 100);
  const wantsPercent = Math.round((wantsSpent / (totalIncome || effectiveTotal)) * 100);
  const savingsPercent = Math.round((savingsSaved / (totalIncome || effectiveTotal)) * 100);
  const unplannedPercent = Math.round((unplannedTotal / effectiveTotal) * 100);

  // Calcular Score Financiero Klaro (0 a 100)
  let healthScore = 75;

  // Penalización o bono por regla 50/30/20
  if (needsPercent <= 50) healthScore += 10;
  else healthScore -= (needsPercent - 50);

  if (wantsPercent <= 30) healthScore += 10;
  else healthScore -= (wantsPercent - 30) * 1.5;

  if (savingsPercent >= 20) healthScore += 15;
  else if (savingsPercent > 0) healthScore += (savingsPercent / 20) * 10;
  else healthScore -= 10;

  // Penalización por gastos imprevistos excesivos
  if (unplannedPercent > 20) healthScore -= (unplannedPercent - 20);
  else if (unplannedPercent <= 10) healthScore += 5;

  // Ajuste entre 10 y 99
  healthScore = Math.max(15, Math.min(98, Math.round(healthScore)));

  // Top categorías imprevistas
  const topUnplannedCategories = Object.entries(unplannedByCat)
    .map(([catId, amount]) => {
      const cat = categories.find(c => c.id === catId);
      return { name: cat ? cat.name : 'Varios', amount };
    })
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3);

  // Fortalezas
  const strengths: string[] = [];
  if (savingsPercent >= 15) strengths.push(`Excelente tasa de ahorro e inversión del ${savingsPercent}% este mes.`);
  if (needsPercent <= 50) strengths.push(`Control óptimo en necesidades básicas (${needsPercent}% de tus ingresos).`);
  if (unplannedPercent < 15) strengths.push(`Alta disciplina presupuestal: solo el ${unplannedPercent}% de tus gastos fueron imprevistos.`);
  if (strengths.length === 0) strengths.push('Registro constante y visibilidad total de tus finanzas en Klaro.');

  // Áreas de mejora
  const areasOfImprovement: string[] = [];
  if (unplannedTotal > 0) {
    const topCat = topUnplannedCategories[0]?.name || 'gastos generales';
    areasOfImprovement.push(`Fugas de dinero detectadas: $${unplannedTotal.toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} MXN en imprevistos (principalmente en "${topCat}").`);
  }
  if (wantsPercent > 30) {
    areasOfImprovement.push(`El rubro de deseos y estilo de vida está en ${wantsPercent}% (ideal máximo: 30%).`);
  }
  if (savingsPercent < 20) {
    areasOfImprovement.push(`Estás a $${Math.max(0, ((totalIncome * 0.20) - savingsSaved)).toLocaleString('es-MX', { maximumFractionDigits: 0 })} MXN de alcanzar la meta de ahorro del 20%.`);
  }

  // Recomendaciones accionables
  const recommendations: string[] = [];
  if (unplannedTotal > 0) {
    recommendations.push(`Crea un "Colchón para Imprevistos/Antojos" de $${Math.round(unplannedTotal * 0.7).toLocaleString('es-MX')} MXN dentro de tu presupuesto mensual para no desbalancear tu nómina.`);
  }
  recommendations.push('Aplica la regla de esperar 48 horas antes de realizar cualquier compra de deseo superior a $500 MXN.');
  if (wantsPercent > 30) {
    recommendations.push(`Reduce un 15% en salidas a restaurantes este mes para canalizar $${Math.round(wantsSpent * 0.15).toLocaleString('es-MX')} MXN directamente a tu fondo de emergencia.`);
  }

  const suggestedActionPlan: string[] = [
    'Automatiza una transferencia de ahorro el mismo día que recibes tu nómina.',
    'Revisa tus suscripciones activas y cancela las que no hayas utilizado en los últimos 30 días.',
    'Al registrar un gasto fuera de presupuesto, usa el botón "Imprevisto" para que Klaro siga auditando tus fugas.'
  ];

  const executiveSummary = `Durante este mes registraste un ingreso de $${totalIncome.toLocaleString('es-MX')} MXN y gastos totales de $${totalExpenses.toLocaleString('es-MX')} MXN. Tu distribución actual es ${needsPercent}% Necesidades, ${wantsPercent}% Deseos y ${savingsPercent}% Ahorro. Identificamos un ${unplannedPercent}% en gastos no presupuestados ($${unplannedTotal.toLocaleString('es-MX')} MXN), otorgándote un Score de Salud Financiera de ${healthScore}/100.`;

  return {
    id: `rep-${Date.now()}`,
    date: new Date().toISOString(),
    month: monthStr,
    healthScore,
    executiveSummary,
    needsSpent,
    needsPercent,
    wantsSpent,
    wantsPercent,
    savingsSaved,
    savingsPercent,
    totalIncome,
    totalExpenses,
    unplannedTotal,
    unplannedPercent,
    topUnplannedCategories,
    recommendations,
    strengths,
    areasOfImprovement,
    suggestedActionPlan
  };
}
