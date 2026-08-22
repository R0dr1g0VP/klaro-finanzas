'use client';

import React, { useState, useEffect } from 'react';
import { useFinance } from '@/context/FinanceContext';
import { analyzeFinancesWithAI } from '@/lib/aiAdvisor';
import { AIAnalysisReport } from '@/types/finance';
import { formatCurrency } from '@/lib/utils';
import {
  Sparkles,
  X,
  TrendingUp,
  ShieldAlert,
  CheckCircle,
  Copy,
  Check,
  RefreshCw,
  Lightbulb,
  Award,
  Zap,
} from 'lucide-react';

interface AIAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIAdvisorModal: React.FC<AIAdvisorModalProps> = ({ isOpen, onClose }) => {
  const { transactions, categories, selectedMonth, baseCurrency } = useFinance();
  const [report, setReport] = useState<AIAnalysisReport | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const result = analyzeFinancesWithAI(transactions, categories, selectedMonth);
      setReport(result);
      setIsGenerating(false);
    }, 600);
  };

  useEffect(() => {
    if (isOpen) {
      generateReport();
    }
  }, [isOpen, selectedMonth]);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (!report) return;
    const text = `📊 INFORME FINANCIERO KLARO (${report.month})\nScore de Salud: ${report.healthScore}/100\n\n${report.executiveSummary}\n\nRECOMENDACIONES:\n${report.recommendations.map(r => `• ${r}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-500 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
    if (score >= 60) return 'text-amber-500 border-amber-500 bg-amber-50 dark:bg-amber-950/40';
    return 'text-rose-500 border-rose-500 bg-rose-50 dark:bg-rose-950/40';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-violet-600/10 via-purple-600/10 to-indigo-600/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/25">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                Asesor & Auditor Financiero IA
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Diagnóstico inteligente del mes de {selectedMonth}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={generateReport}
              disabled={isGenerating}
              title="Regenerar análisis"
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {isGenerating ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="relative">
                <div className="w-14 h-14 rounded-full border-4 border-violet-200 dark:border-violet-900 border-t-violet-600 animate-spin" />
                <Sparkles className="w-6 h-6 text-amber-400 absolute inset-0 m-auto animate-bounce" />
              </div>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Analizando patrones de gasto, 50/30/20 y fugas imprevistas...
              </p>
            </div>
          ) : report ? (
            <>
              {/* Score Card & Resumen */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Score Circular */}
                <div className={`p-4 rounded-2xl border flex flex-col items-center justify-center text-center ${getScoreColor(report.healthScore)}`}>
                  <Award className="w-6 h-6 mb-1" />
                  <span className="text-[11px] font-extrabold uppercase tracking-wider">
                    Score Klaro
                  </span>
                  <div className="text-3xl sm:text-4xl font-black mt-1">
                    {report.healthScore}<span className="text-sm font-normal">/100</span>
                  </div>
                  <span className="text-[10px] font-bold mt-1">
                    {report.healthScore >= 80 ? 'Salud Financiera Óptima' : report.healthScore >= 60 ? 'Salud Estable con Ajustes' : 'Requiere Atención Urgente'}
                  </span>
                </div>

                {/* Resumen Ejecutivo */}
                <div className="sm:col-span-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-violet-400 mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Diagnóstico General</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {report.executiveSummary}
                  </p>
                </div>

              </div>

              {/* Fugas de Dinero Detectadas */}
              {report.unplannedTotal > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/60 space-y-2">
                  <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 text-xs font-bold">
                    <ShieldAlert className="w-4 h-4 text-amber-600" />
                    <span>Alerta de Fugas e Imprevistos ({report.unplannedPercent}% del gasto)</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Se registraron <strong>{formatCurrency(report.unplannedTotal, baseCurrency)}</strong> en gastos no planificados. Las principales fugas se concentraron en:{' '}
                    <strong>{report.topUnplannedCategories.map(c => `${c.name} (${formatCurrency(c.amount, baseCurrency)})`).join(', ')}</strong>.
                  </p>
                </div>
              )}

              {/* Recomendaciones Accionables */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>Recomendaciones Personalizadas</span>
                </div>
                <div className="space-y-2">
                  {report.recommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Plan de Acción Sugerido */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span>Plan de Acción para el Próximo Mes</span>
                </div>
                <div className="space-y-2">
                  {report.suggestedActionPlan.map((action, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0">
                        {idx + 1}
                      </span>
                      <span>{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>

        {/* Footer con Copiar */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '¡Copiado al portapapeles!' : 'Copiar Informe'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs shadow-md transition"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
