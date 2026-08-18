import React from 'react';
import { BrainCircuit, ArrowUp, ArrowDown, Minus, Info, Sparkles } from 'lucide-react';

export default function ExplainabilityView({ influencers = [], basePriceFormatted = '' }) {
  if (!influencers || influencers.length === 0) return null;

  return (
    <div className="w-full glass-card p-6 sm:p-8 rounded-2xl border border-white/10 shadow-xl space-y-6">
      
      {/* Title & Introduction */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-cyan-400" />
            Why did the AI predict this price?
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Explainable AI (XAI) feature sensitivity decomposition derived from our 128-node neural network.
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-semibold text-blue-400 flex items-center gap-1.5 w-fit">
          <Sparkles className="w-3.5 h-3.5" />
          Factor Contribution Analysis
        </div>
      </div>

      {/* Influencer Progress Bars Grid */}
      <div className="space-y-4">
        {influencers.map((inf, index) => {
          const impact = inf.impact_percentage || 50;
          const isPositive = inf.direction === 'positive';
          const isNegative = inf.direction === 'negative';

          return (
            <div
              key={index}
              className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 transition-all duration-200"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-slate-800 text-xs font-bold text-slate-300 flex items-center justify-center border border-white/5">
                    {index + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {inf.feature}
                  </span>
                  
                  {/* Direction Badge */}
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                      isPositive
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : isNegative
                        ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                        : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {isPositive && <ArrowUp className="w-2.5 h-2.5" />}
                    {isNegative && <ArrowDown className="w-2.5 h-2.5" />}
                    {!isPositive && !isNegative && <Minus className="w-2.5 h-2.5" />}
                    {inf.impact_level} Impact
                  </span>
                </div>

                {/* Percentage Weight */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-cyan-300">
                    {impact}%
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    index === 0
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-400'
                      : index === 1
                      ? 'bg-gradient-to-r from-indigo-500 to-blue-400'
                      : isNegative
                      ? 'bg-gradient-to-r from-amber-500 to-rose-400'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(10, impact))}%` }}
                />
              </div>

              {/* Description */}
              {inf.description && (
                <p className="text-[11px] text-slate-400 mt-2">
                  {inf.description}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Customer Friendly Methodology Footnote */}
      <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-white/5 text-[11px] text-slate-400">
        <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <b>How AI factor attribution works:</b> Our engine calculates local partial derivatives and permutation sensitivities across the ANN's learned weight matrices to quantify exactly how each property attribute shifts the final market valuation.
        </p>
      </div>
    </div>
  );
}
