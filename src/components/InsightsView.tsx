import React, { useState } from 'react';
import { Supplement, CycleInfo, InteractionReport } from '../types';

interface InsightsViewProps {
  supplements: Supplement[];
  cycleInfo: CycleInfo;
}

export const InsightsView: React.FC<InsightsViewProps> = ({
  supplements,
  cycleInfo,
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<InteractionReport | null>(null);

  const handleRunAiAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/gemini/check-interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          supplements: supplements.map((s) => ({
            name: s.name,
            ingredients: s.ingredients.map((i) => `${i.name} ${i.amount}${i.unit}`),
          })),
          cyclePhase: cycleInfo.phase,
          symptoms: ['Mild cramps', 'Sensitive mood'],
        }),
      });

      const result = await response.json();
      if (result.success && result.report) {
        setReport(result.report);
      }
    } catch (err) {
      console.error('Error running AI stack analysis:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="pt-20 pb-28 px-4 md:px-8 max-w-4xl mx-auto space-y-6">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-['DM_Sans'] font-bold text-[#2e1a28]">
          AI Stack & Cycle Insights 💗
        </h1>
        <p className="text-xs md:text-sm text-[#604868]">
          Powered by Gemini AI. Cross-analyze your supplements for overlap and cycle
          alignment.
        </p>
      </div>

      {/* AI Analysis Trigger Banner */}
      <div className="bg-gradient-to-r from-[#ffd6ee] via-[#f8eef8] to-[#eedcff] rounded-3xl p-6 shadow-[0_4px_20px_rgba(224,64,160,0.15)] border border-[#f0a0cc]/40 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#e040a0] text-white flex items-center justify-center text-2xl shadow-md shrink-0">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              auto_awesome
            </span>
          </div>
          <div>
            <h2 className="font-['DM_Sans'] font-bold text-base text-[#2e1a28]">
              Gemini Interaction Check
            </h2>
            <p className="text-xs text-[#604868]">
              Checks {supplements.length} supplements against your Follicular phase and
              detected symptoms.
            </p>
          </div>
        </div>

        <button
          onClick={handleRunAiAnalysis}
          disabled={isAnalyzing}
          className="w-full bg-[#e040a0] hover:bg-[#a02070] text-white py-3.5 px-6 rounded-full font-bold text-sm shadow-[0_4px_16px_rgba(224,64,160,0.25)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {isAnalyzing ? (
            <>
              <span className="material-symbols-outlined animate-spin text-lg">
                autorenew
              </span>
              <span>Analyzing stack with Gemini AI...</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-lg">analytics</span>
              <span>Run AI Interaction Analysis</span>
            </>
          )}
        </button>
      </div>

      {/* AI Report Output */}
      {report ? (
        <div className="space-y-4 animate-in fade-in duration-300">
          {/* Summary Card */}
          <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#dcc8e0]/40 shadow-sm space-y-2">
            <h3 className="font-bold text-sm text-[#e040a0] uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">verified</span>
              Analysis Summary
            </h3>
            <p className="text-sm text-[#2e1a28] leading-relaxed">{report.summary}</p>
          </div>

          {/* Duplicates Found */}
          {report.duplicates.length > 0 && (
            <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#f59e0b]/30 shadow-sm space-y-3">
              <h3 className="font-bold text-sm text-[#d97706] flex items-center gap-2">
                <span className="material-symbols-outlined">layers</span>
                Ingredient Overlaps ({report.duplicates.length})
              </h3>
              <div className="space-y-2">
                {report.duplicates.map((dup, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#f8eef8] rounded-xl flex flex-col sm:flex-row justify-between gap-1 text-xs"
                  >
                    <span className="font-bold text-[#2e1a28]">
                      {dup.ingredient} (Found in {dup.count} items)
                    </span>
                    <span className="text-[#604868]">
                      Sources: {dup.sources.join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Warnings */}
          {report.warnings.length > 0 && (
            <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#e53e3e]/30 shadow-sm space-y-3">
              <h3 className="font-bold text-sm text-[#e53e3e] flex items-center gap-2">
                <span className="material-symbols-outlined">warning</span>
                Safety Alerts ({report.warnings.length})
              </h3>
              <div className="space-y-2.5">
                {report.warnings.map((warn, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-[#ffe8e8] rounded-xl text-xs space-y-1"
                  >
                    <p className="font-bold text-[#9b1c1c]">{warn.title}</p>
                    <p className="text-[#2e1a28]">{warn.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#0096cc]/30 shadow-sm space-y-3">
            <h3 className="font-bold text-sm text-[#0096cc] flex items-center gap-2">
              <span className="material-symbols-outlined">lightbulb</span>
              Recommendations
            </h3>
            <ul className="space-y-2 text-xs text-[#2e1a28]">
              {report.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#e040a0] font-bold">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        /* Pre-loaded Default Insight Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#dcc8e0]/40 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#ffd6ee] text-[#e040a0] flex items-center justify-center">
              <span className="material-symbols-outlined">water_drop</span>
            </div>
            <h3 className="font-bold text-sm text-[#2e1a28]">
              Follicular Phase Nutrition
            </h3>
            <p className="text-xs text-[#604868] leading-relaxed">
              Estrogen levels are rising. Focus on Vitamin D3 and B-vitamins to support
              follicle development and natural energy levels.
            </p>
          </div>

          <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#dcc8e0]/40 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#eedcff] text-[#7c52aa] flex items-center justify-center">
              <span className="material-symbols-outlined">bolt</span>
            </div>
            <h3 className="font-bold text-sm text-[#2e1a28]">
              Magnesium & Cramp Ease
            </h3>
            <p className="text-xs text-[#604868] leading-relaxed">
              200mg of Magnesium daily helps relax uterine muscle tissue and prevents
              pre-ovulatory tension.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
