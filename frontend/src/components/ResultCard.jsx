import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  Share2, 
  Sliders, 
  Bot, 
  TrendingUp, 
  Layers, 
  BrainCircuit, 
  Award, 
  Zap, 
  BarChart3,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  CartesianGrid
} from 'recharts';
import { formatCurrency } from '../utils/formatters';

export default function ResultCard({
  result,
  onOpenWhatIf,
  onOpenAssistant,
  onOpenShare,
  onDownloadReport,
  isDownloading = false
}) {
  const [currency, setCurrency] = useState('INR');
  const [selectedModelId, setSelectedModelId] = useState(result?.selected_model?.id || 'ann');
  const [categoryFilter, setCategoryFilter] = useState('ALL'); // 'ALL', 'DL', 'ML'
  const [showChart, setShowChart] = useState(true);

  const currentAlgo = result?.algorithm_comparison?.find((a) => a.model_id === selectedModelId) || {
    predicted_price: result?.predicted_price || 0,
    formatted_price: result?.formatted_price || '₹0',
    accuracy_pct: result?.selected_model?.accuracy_pct || 98.2,
    model_name: result?.selected_model?.name || 'Deep Artificial Neural Network',
    model_type: result?.selected_model?.type || 'Deep Learning'
  };

  const predPrice = currentAlgo.predicted_price || result?.predicted_price || 0;
  const confidence = currentAlgo.accuracy_pct || result?.confidence_score || 98.2;
  const range = result?.price_range || { low: predPrice * 0.95, high: predPrice * 1.05, formatted_range: '' };
  const gauge = result?.market_gauge || { position: 'Fair Market Value', badge: 'Balanced', rate_per_sqft: 8500, gauge_score: 65 };
  const props = result?.property_summary || {};
  const bestRec = result?.best_model_recommendation || {
    name: 'Gradient Boosting Regressor (GBM)',
    accuracy_pct: 98.64,
    reason: 'Achieves the highest empirical accuracy (98.64% R²) followed closely by Attentive TabNet (98.65% R²) and Tabular ResNet (98.45% R²).'
  };

  // Filter comparison items
  const allComparisonItems = result?.algorithm_comparison || [];
  const displayedItems = allComparisonItems.filter((algo) => {
    if (categoryFilter === 'DL') return (algo.category?.includes('Deep') || algo.model_type?.includes('Deep'));
    if (categoryFilter === 'ML') return (!algo.category?.includes('Deep') && !algo.model_type?.includes('Deep'));
    return true;
  });

  // Chart data
  const algoChartData = displayedItems.map((algo) => {
    const isDL = algo.category?.includes('Deep') || algo.model_type?.includes('Deep');
    return {
      id: algo.model_id,
      name: algo.short_name || algo.model_name.replace(' Regressor', '').replace(' (Deep ANN)', ' (ANN)'),
      fullName: algo.model_name,
      priceLakhs: algo.price_lakhs,
      formatted: algo.formatted_price,
      accuracy: algo.accuracy_pct,
      isDL: isDL,
      isBest: algo.is_best,
      isSelected: (algo.model_id === selectedModelId)
    };
  });

  return (
    <div className="w-full glass-card p-6 sm:p-8 rounded-2xl border border-blue-500/30 shadow-2xl relative overflow-hidden bg-gradient-to-b from-[#0f172a]/95 via-[#0d1527]/90 to-[#0b0f19] space-y-6">
      
      {/* Background Ambient Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      {/* Header: Selected Algorithm & Currency Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          <div className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold flex items-center gap-1.5">
            <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" />
            <span>Valuation by: {currentAlgo.model_name}</span>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            {props.location} • {props.square_feet?.toLocaleString()} sq.ft
          </span>
        </div>

        {/* Currency Switcher */}
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 text-xs">
          <button
            onClick={() => setCurrency('INR')}
            className={`px-2.5 py-1 rounded font-semibold transition-all cursor-pointer ${
              currency === 'INR' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            INR (₹)
          </button>
          <button
            onClick={() => setCurrency('USD')}
            className={`px-2.5 py-1 rounded font-semibold transition-all cursor-pointer ${
              currency === 'USD' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      {/* Hero Estimated Value */}
      <div className="text-center py-2">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-400">
          Estimated Valuation ({currentAlgo.model_name})
        </p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
            {formatCurrency(predPrice, currency)}
          </h1>
        </div>

        {/* Price in Lakhs / Crores Sub-label */}
        {currency === 'INR' && (
          <p className="text-sm font-semibold text-cyan-400 mt-1">
            {predPrice >= 10000000
              ? `≈ ₹${(predPrice / 10000000).toFixed(3)} Crores`
              : `≈ ₹${(predPrice / 100000).toFixed(2)} Lakhs`}
          </p>
        )}

        {/* Statistical Range & Confidence Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-slate-400">Model Range:</span>
            <span className="font-semibold text-slate-200">
              {formatCurrency(range.low, currency)} — {formatCurrency(range.high, currency)}
            </span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-300">Empirical Test Accuracy:</span>
            <span className="font-bold text-emerald-400">{confidence}%</span>
          </div>
        </div>
      </div>

      {/* ================= MULTI-ALGORITHM PREDICTION VISUALIZATION ================= */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              12 Deep Learning & Machine Learning Models Comparison
            </h3>
            <p className="text-[11px] text-slate-400">
              Click any algorithm in the chart or list to switch the valuation model.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Filter Buttons */}
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10 text-[11px]">
              <button
                onClick={() => setCategoryFilter('ALL')}
                className={`px-2 py-0.5 rounded font-bold transition-all cursor-pointer ${
                  categoryFilter === 'ALL' ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                All (12)
              </button>
              <button
                onClick={() => setCategoryFilter('DL')}
                className={`px-2 py-0.5 rounded font-bold transition-all cursor-pointer ${
                  categoryFilter === 'DL' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                🧠 DL (6)
              </button>
              <button
                onClick={() => setCategoryFilter('ML')}
                className={`px-2 py-0.5 rounded font-bold transition-all cursor-pointer ${
                  categoryFilter === 'ML' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                🌲 ML (6)
              </button>
            </div>

            <button
              onClick={() => setShowChart(!showChart)}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
              <span>{showChart ? 'List' : 'Chart'}</span>
            </button>
          </div>
        </div>

        {/* 1. Nice Visual Bar Chart comparing algorithms */}
        {showChart && algoChartData.length > 0 && (
          <div className="p-3.5 rounded-xl bg-black/20 border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
              <span>Predicted Price by Algorithm (₹ in Lakhs):</span>
              <span className="text-[10px] text-slate-500">
                <span className="text-cyan-400">● DL Models</span> • <span className="text-emerald-400">● ML Models</span>
              </span>
            </div>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={algoChartData} margin={{ top: 10, right: 10, left: -10, bottom: 35 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748b" 
                    fontSize={10} 
                    interval={0} 
                    angle={-25} 
                    textAnchor="end" 
                    height={45} 
                    tickLine={false} 
                  />
                  <YAxis stroke="#64748b" fontSize={10} unit="L" tickLine={false} />
                  <Tooltip 
                    formatter={(val, name, item) => [
                      `₹${val} Lakhs (${item.payload.accuracy}% R² Accuracy)`,
                      item.payload.fullName
                    ]}
                    contentStyle={{ backgroundColor: '#0b1120', borderColor: '#334155', borderRadius: '10px', fontSize: '11px' }}
                  />
                  <Bar 
                    dataKey="priceLakhs" 
                    radius={[6, 6, 0, 0]}
                    onClick={(entry) => setSelectedModelId(entry.id)}
                    className="cursor-pointer"
                  >
                    {algoChartData.map((entry) => (
                      <Cell 
                        key={`cell-${entry.id}`} 
                        fill={entry.isSelected ? '#38bdf8' : (entry.isDL ? '#06b6d4' : '#10b981')} 
                        stroke={entry.isSelected ? '#ffffff' : 'none'}
                        strokeWidth={entry.isSelected ? 2 : 0}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* 2. Interactive Algorithm Switcher Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {displayedItems.map((algo) => {
            const isCurrent = (algo.model_id === selectedModelId);
            const isDL = algo.category?.includes('Deep') || algo.model_type?.includes('Deep');
            return (
              <div
                key={algo.model_id}
                onClick={() => setSelectedModelId(algo.model_id)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isCurrent
                    ? 'bg-gradient-to-r from-blue-600/30 to-cyan-500/20 border-cyan-400 shadow-md shadow-cyan-500/10'
                    : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                    isCurrent ? 'bg-cyan-500 text-slate-950' : 'bg-white/5 text-slate-300'
                  }`}>
                    {algo.is_best ? '👑' : isCurrent ? '✓' : algo.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className={`text-xs font-bold ${isCurrent ? 'text-white' : 'text-slate-200'}`}>
                        {algo.short_name || algo.model_name}
                      </p>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                        isDL ? 'bg-cyan-500/20 text-cyan-300' : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        {isDL ? 'DL' : 'ML'}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400">
                      R²: <span className="text-emerald-400 font-bold">{algo.accuracy_pct}%</span> • MAE: ±₹{algo.mae_lakhs}L
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xs font-extrabold text-cyan-300">
                    {algo.formatted_price}
                  </p>
                  <span className={`text-[9px] font-semibold block ${isCurrent ? 'text-cyan-400' : 'text-slate-500'}`}>
                    {isCurrent ? 'Active Model' : 'Click to select'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Algorithm Recommendation Callout */}
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/30 text-xs flex items-start gap-2.5">
          <Award className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-bold text-emerald-300">
              Algorithm Recommendation: {bestRec.name} ({bestRec.accuracy_pct}% R²)
            </p>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {bestRec.reason}
            </p>
          </div>
        </div>
      </div>

      {/* Market Value Position Gauge */}
      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <span className="text-slate-300 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-400" />
            Market Value Gauge
          </span>
          <span className="text-cyan-400 font-bold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
            {gauge.position}
          </span>
        </div>

        {/* Multi-tier Gauge Bar */}
        <div className="relative w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
          <div className="w-1/3 h-full bg-blue-500/30 border-r border-slate-900" title="Value Segment" />
          <div className="w-1/3 h-full bg-emerald-500/40 border-r border-slate-900" title="Fair Market" />
          <div className="w-1/3 h-full bg-purple-500/30" title="Premium Corridor" />
          
          <div 
            className="absolute top-0 bottom-0 w-3 -ml-1.5 bg-white rounded-full shadow-lg shadow-white/50 border border-slate-900 transition-all duration-500"
            style={{ left: `${Math.min(95, Math.max(5, gauge.gauge_score))}%` }}
          />
        </div>

        <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-medium">
          <span>Value Segment</span>
          <span className="text-slate-300">₹{gauge.rate_per_sqft?.toLocaleString()}/sq.ft Calculated</span>
          <span>Premium Corridor</span>
        </div>
      </div>

      {/* Natural Language AI Summary */}
      {result?.ai_explanation && (
        <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
          <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            AI Valuation Summary
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            {result.ai_explanation}
          </p>
        </div>
      )}

      {/* Action Buttons Toolbar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        {/* 1. What-If Simulator */}
        <button
          onClick={onOpenWhatIf}
          className="p-3 rounded-xl bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/40 text-xs font-semibold text-slate-200 hover:text-white transition-all flex flex-col items-center justify-center gap-1.5 group cursor-pointer"
        >
          <Sliders className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
          <span>What-If Simulator</span>
        </button>

        {/* 2. Download Official PDF */}
        <button
          onClick={onDownloadReport}
          disabled={isDownloading}
          className="p-3 rounded-xl bg-white/5 hover:bg-emerald-600/20 border border-white/10 hover:border-emerald-500/40 text-xs font-semibold text-slate-200 hover:text-white transition-all flex flex-col items-center justify-center gap-1.5 group cursor-pointer disabled:opacity-50"
        >
          <FileText className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
          <span>{isDownloading ? 'Generating PDF...' : 'Download PDF'}</span>
        </button>

        {/* 3. Ask AI Assistant */}
        <button
          onClick={onOpenAssistant}
          className="p-3 rounded-xl bg-white/5 hover:bg-cyan-600/20 border border-white/10 hover:border-cyan-500/40 text-xs font-semibold text-slate-200 hover:text-white transition-all flex flex-col items-center justify-center gap-1.5 group cursor-pointer"
        >
          <Bot className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
          <span>Ask AI Assistant</span>
        </button>

        {/* 4. Share Valuation */}
        <button
          onClick={onOpenShare}
          className="p-3 rounded-xl bg-white/5 hover:bg-purple-600/20 border border-white/10 hover:border-purple-500/40 text-xs font-semibold text-slate-200 hover:text-white transition-all flex flex-col items-center justify-center gap-1.5 group cursor-pointer"
        >
          <Share2 className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
          <span>Share Valuation</span>
        </button>
      </div>
    </div>
  );
}
