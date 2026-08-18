import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  BrainCircuit, 
  ShieldCheck, 
  FileText, 
  Sliders, 
  TrendingUp, 
  Layers, 
  Award, 
  Zap, 
  BarChart3,
  MapPin,
  Maximize2,
  BedDouble,
  Bath,
  Clock,
  Car,
  Compass,
  CheckCircle2,
  ArrowUpRight,
  ExternalLink,
  Calculator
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
import { predictHousePrice, downloadReportUrl, downloadDirectReport } from '../services/api';
import { formatCurrency } from '../utils/formatters';

export default function PropertyVisualizationModal({
  property,
  onClose,
  onOpenInPredictor
}) {
  const [loading, setLoading] = useState(false);
  const [fullData, setFullData] = useState(null);
  const [selectedModelId, setSelectedModelId] = useState('dl_tabnet');
  const [categoryFilter, setCategoryFilter] = useState('ALL'); // ALL, DL, ML
  const [activeTab, setActiveTab] = useState('algorithms'); // algorithms, influencers, specs
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (!property) return;
    
    // If the passed property already has full 12-algorithm comparison data
    if (property.algorithm_comparison && property.algorithm_comparison.length > 0) {
      setFullData(property);
      setSelectedModelId(property.selected_model?.id || 'dl_tabnet');
    } else {
      // Fetch full telemetry through API
      fetchFullVisualizations(property);
    }
  }, [property]);

  const fetchFullVisualizations = async (prop) => {
    setLoading(true);
    try {
      const payload = {
        square_feet: prop.square_feet || 1500,
        bedrooms: prop.bedrooms || 3,
        bathrooms: prop.bathrooms || 2,
        property_age: prop.property_age || 3,
        distance_to_city: prop.distance_to_city || 8,
        location: prop.location || 'Hitec City',
        furnishing_status: prop.furnishing_status || 'Semi-Furnished',
        parking_spaces: prop.parking_spaces || 1,
        floor_level: prop.floor_level || 4,
        total_floors: prop.total_floors || 14,
        amenities_score: prop.amenities_score || 7,
        facing: prop.facing || 'East',
        gated_community: prop.gated_community !== undefined ? prop.gated_community : 1,
        model_id: 'dl_tabnet'
      };
      
      const res = await predictHousePrice(payload);
      setFullData(res);
      setSelectedModelId(res.selected_model?.id || 'dl_tabnet');
    } catch (err) {
      console.error('Failed to load full property visualizations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!property && !fullData) return;
    setIsDownloading(true);
    try {
      const propPayload = fullData?.property_summary || property;
      await downloadDirectReport(propPayload);
    } catch (e) {
      console.error('PDF download error:', e);
    } finally {
      setIsDownloading(false);
    }
  };

  if (!property) return null;

  const currentAlgo = fullData?.algorithm_comparison?.find((a) => a.model_id === selectedModelId) || {
    predicted_price: fullData?.predicted_price || property?.predicted_price || 0,
    formatted_price: fullData?.formatted_price || property?.formatted_price || '₹0',
    accuracy_pct: fullData?.selected_model?.accuracy_pct || property?.confidence_score || 98.2,
    model_name: fullData?.selected_model?.name || 'Attentive Tabular Network (TabNet)',
    model_type: fullData?.selected_model?.type || 'Deep Learning'
  };

  const predPrice = currentAlgo.predicted_price || fullData?.predicted_price || property?.predicted_price || 0;
  const confidence = currentAlgo.accuracy_pct || fullData?.confidence_score || property?.confidence_score || 98.2;
  const gauge = fullData?.market_gauge || { 
    position: property?.market_gauge_position || 'Fair Market Value', 
    rate_per_sqft: Math.round(predPrice / (property.square_feet || 1500)), 
    gauge_score: 65 
  };
  const props = fullData?.property_summary || property;
  const influencers = fullData?.influencers || [];

  // Filtered comparison items
  const allComparisonItems = fullData?.algorithm_comparison || [];
  const displayedItems = allComparisonItems.filter((algo) => {
    if (categoryFilter === 'DL') return (algo.category?.includes('Deep') || algo.model_type?.includes('Deep'));
    if (categoryFilter === 'ML') return (!algo.category?.includes('Deep') && !algo.model_type?.includes('Deep'));
    return true;
  });

  const chartData = displayedItems.map((algo) => {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-slate-900 border border-cyan-500/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Top Header Bar */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950/80 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-extrabold shadow-lg shadow-cyan-500/10">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  {props.location} Property Visualizations
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-[10px] font-bold">
                  {props.bedrooms} BHK • {props.square_feet?.toLocaleString()} Sq.Ft
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Comprehensive 12-Algorithm Machine Learning & Deep Learning Valuation Telemetry
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Close Visualizations"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
          
          {loading ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin mx-auto" />
              <p className="text-xs text-slate-300 font-medium animate-pulse">
                Evaluating 12 Deep Learning & Machine Learning architectures for this property...
              </p>
            </div>
          ) : (
            <>
              {/* 1. Hero Valuation & Key Metrics Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                
                {/* A. Estimated Value */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-950/60 to-slate-900 border border-blue-500/30 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                    <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" />
                    Estimated Valuation
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">
                    {currentAlgo.formatted_price}
                  </h3>
                  <p className="text-[10px] text-cyan-300 font-semibold truncate">
                    Model: {currentAlgo.model_name}
                  </p>
                </div>

                {/* B. Calculated Rate / Sq.Ft */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-emerald-500/20 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5 text-emerald-400" />
                    Unit Rate / Sq.Ft
                  </span>
                  <h3 className="text-2xl font-extrabold text-emerald-400">
                    ₹{Math.round(gauge.rate_per_sqft || 8500).toLocaleString()}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    Based on {props.square_feet?.toLocaleString()} sq.ft built-up
                  </p>
                </div>

                {/* C. Model Reliability */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-950/40 to-slate-900 border border-purple-500/20 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                    Model Accuracy (R²)
                  </span>
                  <h3 className="text-2xl font-extrabold text-purple-300">
                    {confidence}%
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    Empirical Test Set Confidence
                  </p>
                </div>

                {/* D. Market Position */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-950/40 to-slate-900 border border-cyan-500/20 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-cyan-400" />
                    Market Tier
                  </span>
                  <h3 className="text-xl font-extrabold text-cyan-300 truncate">
                    {gauge.position}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    Locality Benchmark Rating
                  </p>
                </div>
              </div>

              {/* 2. Visual Property Specifications Matrix */}
              <div className="p-4 rounded-2xl bg-black/20 border border-white/5 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                  <span className="flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-cyan-400" />
                    Property Specifications Matrix
                  </span>
                  <span className="text-cyan-400 font-mono text-[11px]">
                    {props.furnishing_status || 'Semi-Furnished'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[10px] text-slate-500 block">Super Built-up</span>
                    <span className="font-bold text-white">{props.square_feet?.toLocaleString()} sq.ft</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[10px] text-slate-500 block">Configuration</span>
                    <span className="font-bold text-white">{props.bedrooms} BHK • {props.bathrooms} Bath</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[10px] text-slate-500 block">Property Age</span>
                    <span className="font-bold text-white">{props.property_age} Years</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[10px] text-slate-500 block">Tech Hub Commute</span>
                    <span className="font-bold text-white">{props.distance_to_city} km</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[10px] text-slate-500 block">Parking & Facing</span>
                    <span className="font-bold text-white">{props.parking_spaces || 1} Car • {props.facing || 'East'}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-[10px] text-slate-500 block">Amenities Luxury</span>
                    <span className="font-bold text-emerald-400">{props.amenities_score || 7} / 10 Score</span>
                  </div>
                </div>
              </div>

              {/* 3. Navigation View Switcher (12 Algorithms vs Feature Attribution) */}
              <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                <button
                  onClick={() => setActiveTab('algorithms')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'algorithms'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>12-Algorithm Comparative Valuation</span>
                </button>

                <button
                  onClick={() => setActiveTab('influencers')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'influencers'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Explainable AI (Price Drivers)</span>
                </button>
              </div>

              {/* TAB 1: 12-Algorithm Visualization */}
              {activeTab === 'algorithms' && (
                <div className="space-y-4">
                  {/* Category Filter Pills */}
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400">
                      Comparing valuations across 6 Deep Learning and 6 Machine Learning models:
                    </p>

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
                  </div>

                  {/* Multi-Model Comparison Bar Chart */}
                  {chartData.length > 0 && (
                    <div className="p-4 rounded-2xl bg-black/30 border border-white/5 space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                        <span>Valuation Comparison (₹ in Lakhs):</span>
                        <span className="text-[10px] text-slate-500">
                          <span className="text-cyan-400">● Deep Learning</span> • <span className="text-emerald-400">● Machine Learning</span>
                        </span>
                      </div>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 35 }}>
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
                              {chartData.map((entry) => (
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

                  {/* Quick Model Selector Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {displayedItems.map((algo) => {
                      const isCurrent = (algo.model_id === selectedModelId);
                      const isDL = algo.category?.includes('Deep') || algo.model_type?.includes('Deep');
                      return (
                        <div
                          key={algo.model_id}
                          onClick={() => setSelectedModelId(algo.model_id)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isCurrent
                              ? 'bg-blue-600/25 border-cyan-400 shadow-md shadow-cyan-500/10'
                              : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/20'
                          }`}
                        >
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
                            <p className="text-[10px] text-slate-400 mt-0.5">
                              Accuracy: <span className="text-emerald-400 font-semibold">{algo.accuracy_pct}%</span>
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-xs font-extrabold text-cyan-300">
                              {algo.formatted_price}
                            </p>
                            <span className="text-[9px] text-slate-500">
                              {isCurrent ? '● Selected' : 'Click to view'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: Explainable AI / Influencers */}
              {activeTab === 'influencers' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400">
                    Feature importance attribution breakdown for this property:
                  </p>

                  <div className="space-y-2.5">
                    {influencers.map((inf, idx) => {
                      const isPositive = inf.direction === 'positive';
                      const isNegative = inf.direction === 'negative';
                      const factorName = inf.feature || inf.factor || 'Market Driver';
                      const pct = inf.impact_percentage || inf.percentage || 10;
                      const impactLabel = inf.impact || `${isPositive ? '+' : ''}${pct}%`;
                      
                      return (
                        <div key={idx} className="p-3.5 rounded-xl bg-black/25 border border-white/5 space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${
                                isPositive ? 'bg-emerald-400' : (isNegative ? 'bg-rose-400' : 'bg-cyan-400')
                              }`} />
                              <span className="font-bold text-slate-200">{factorName}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`font-mono font-extrabold text-xs ${
                                isPositive ? 'text-emerald-400' : (isNegative ? 'text-rose-400' : 'text-cyan-300')
                              }`}>
                                {impactLabel}
                              </span>
                              <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${
                                isPositive ? 'bg-emerald-500/20 text-emerald-300' : (isNegative ? 'bg-rose-500/20 text-rose-300' : 'bg-white/10 text-slate-300')
                              }`}>
                                {inf.direction}
                              </span>
                            </div>
                          </div>

                          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                isPositive 
                                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400' 
                                  : (isNegative ? 'bg-gradient-to-r from-rose-500 to-amber-500' : 'bg-cyan-500')
                              }`}
                              style={{ width: `${Math.min(100, Math.max(8, pct * 1.8))}%` }}
                            />
                          </div>

                          <p className="text-[10px] text-slate-400">
                            {inf.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Bottom Action Footer */}
        <div className="p-4 sm:p-5 bg-slate-950 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-400">
            Valuation ID: <span className="font-mono text-cyan-300 font-bold">#{props.id || 'LIVE-BENCHMARK'}</span> • Location: <span className="font-bold text-white">{props.location}</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {/* Download PDF Button */}
            <button
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-white/5 hover:bg-emerald-600/20 border border-white/10 hover:border-emerald-500/40 text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <FileText className="w-4 h-4" />
              <span>{isDownloading ? 'Generating PDF...' : 'Download PDF Certificate'}</span>
            </button>

            {/* Open in Predictor / Simulator Button */}
            <button
              onClick={() => {
                if (onOpenInPredictor) {
                  onOpenInPredictor(props);
                }
                onClose();
              }}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-xs font-bold text-white shadow-lg shadow-blue-500/25 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Sliders className="w-4 h-4" />
              <span>Open in What-If Simulator</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
