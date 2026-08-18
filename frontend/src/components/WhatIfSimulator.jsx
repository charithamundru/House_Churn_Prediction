import React, { useState, useEffect } from 'react';
import { 
  Sliders, 
  TrendingUp, 
  TrendingDown, 
  ArrowRight, 
  Sparkles, 
  RefreshCw, 
  Maximize2, 
  BedDouble, 
  Clock, 
  MapPin, 
  Home, 
  Award,
  Layers
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { simulateWhatIf } from '../services/api';
import { formatCurrency } from '../utils/formatters';

const LOCATIONS_LIST = [
  'Jubilee Hills', 'Banjara Hills', 'Hitec City', 'Gachibowli',
  'Madhapur', 'Financial District', 'Kondapur', 'Tellapur',
  'Manikonda', 'Kukatpally', 'Nallagandla', 'Miyapur', 'Begumpet'
];

export default function WhatIfSimulator({ baseProperty, baseResult, onApplyModified }) {
  const [modProperty, setModProperty] = useState(baseProperty || {
    square_feet: 1650,
    bedrooms: 3,
    bathrooms: 2,
    property_age: 3,
    distance_to_city: 8.5,
    location: 'Hitec City',
    furnishing_status: 'Semi-Furnished',
    parking_spaces: 2,
    floor_level: 6,
    total_floors: 16,
    amenities_score: 8,
    facing: 'East',
    gated_community: 1
  });

  const [simulationResult, setSimulationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Sync if base property changes
  useEffect(() => {
    if (baseProperty) {
      setModProperty(baseProperty);
    }
  }, [baseProperty]);

  // Execute simulation when modified parameters change
  useEffect(() => {
    let active = true;
    const runSim = async () => {
      if (!baseProperty) return;
      setLoading(true);
      try {
        const data = await simulateWhatIf(baseProperty, modProperty);
        if (active) {
          setSimulationResult(data);
        }
      } catch (err) {
        console.error('What-If simulation error:', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    const timer = setTimeout(runSim, 200);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [modProperty, baseProperty]);

  const handleChange = (field, val) => {
    setModProperty((prev) => ({ ...prev, [field]: val }));
  };

  const basePrice = simulationResult?.base_prediction?.predicted_price || baseResult?.predicted_price || 0;
  const modPrice = simulationResult?.modified_prediction?.predicted_price || basePrice;
  const delta = simulationResult?.price_delta || (modPrice - basePrice);
  const isPositive = delta >= 0;
  const pctChange = simulationResult?.price_delta_percentage || ((delta / (basePrice || 1)) * 100);

  // Chart data
  const chartData = [
    { name: 'Current Property', value: Math.round(basePrice / 100000), formatted: formatCurrency(basePrice), fill: '#3b82f6' },
    { name: 'Simulated Scenario', value: Math.round(modPrice / 100000), formatted: formatCurrency(modPrice), fill: isPositive ? '#10b981' : '#f43f5e' },
  ];

  return (
    <div className="w-full glass-card p-6 sm:p-8 rounded-2xl border border-indigo-500/30 shadow-2xl space-y-6 bg-gradient-to-b from-[#0e1628]/95 to-[#0b0f19]">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-400" />
            What-If Price Simulator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Adjust property dimensions in real-time to calculate marginal equity impact.
          </p>
        </div>

        <button
          onClick={() => setModProperty(baseProperty)}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 flex items-center gap-1.5 w-fit"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset to Baseline
        </button>
      </div>

      {/* Comparison Scoreboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Baseline Card */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Current Property
          </span>
          <p className="text-xl sm:text-2xl font-bold text-white">
            {formatCurrency(basePrice)}
          </p>
          <p className="text-[11px] text-slate-400 truncate">
            {baseProperty?.square_feet} sq.ft • {baseProperty?.bedrooms} BHK • {baseProperty?.location}
          </p>
        </div>

        {/* Delta Card */}
        <div className={`p-4 rounded-xl border space-y-1 ${
          isPositive ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
              Estimated Difference
            </span>
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            ) : (
              <TrendingDown className="w-4 h-4 text-rose-400" />
            )}
          </div>
          <p className={`text-xl sm:text-2xl font-extrabold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isPositive ? '+' : ''}{formatCurrency(delta)}
          </p>
          <p className="text-xs font-semibold text-slate-300">
            {isPositive ? '+' : ''}{pctChange.toFixed(1)}% vs baseline
          </p>
        </div>

        {/* Modified Card */}
        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 space-y-1">
          <span className="text-[11px] font-semibold text-cyan-300 uppercase tracking-wider">
            Simulated Valuation
          </span>
          <p className="text-xl sm:text-2xl font-extrabold text-cyan-300">
            {formatCurrency(modPrice)}
          </p>
          <p className="text-[11px] text-slate-400 truncate">
            {modProperty.square_feet} sq.ft • {modProperty.bedrooms} BHK • {modProperty.location}
          </p>
        </div>
      </div>

      {/* Comparison Bar Chart */}
      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
              <XAxis type="number" unit="L" stroke="#64748b" fontSize={11} />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} width={120} />
              <Tooltip 
                formatter={(val, name, item) => [item.payload.formatted, 'Estimated Price']}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {simulationResult?.summary_insight && (
          <p className="text-xs text-slate-300 mt-2 bg-slate-900/60 p-2.5 rounded-lg border border-white/5 leading-relaxed">
            ✨ <span className="font-semibold text-white">Simulation Insight:</span> {simulationResult.summary_insight}
          </p>
        )}
      </div>

      {/* Interactive Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
        
        {/* Area Slider */}
        <div className="space-y-1.5 bg-white/[0.02] p-3 rounded-xl border border-white/5">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-blue-400" />
              Area (Sq.Ft)
            </span>
            <span className="text-blue-400">{modProperty.square_feet.toLocaleString()} sq.ft</span>
          </div>
          <input
            type="range"
            min="600"
            max="5000"
            step="50"
            value={modProperty.square_feet}
            onChange={(e) => handleChange('square_feet', parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>

        {/* Bedrooms */}
        <div className="space-y-1.5 bg-white/[0.02] p-3 rounded-xl border border-white/5">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1">
              <BedDouble className="w-3.5 h-3.5 text-indigo-400" />
              Bedrooms
            </span>
            <span className="text-indigo-400">{modProperty.bedrooms} BHK</span>
          </div>
          <input
            type="range"
            min="1"
            max="6"
            step="1"
            value={modProperty.bedrooms}
            onChange={(e) => handleChange('bedrooms', parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        {/* Age Slider */}
        <div className="space-y-1.5 bg-white/[0.02] p-3 rounded-xl border border-white/5">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              Property Age
            </span>
            <span className="text-emerald-400">{modProperty.property_age} Years</span>
          </div>
          <input
            type="range"
            min="0"
            max="25"
            step="1"
            value={modProperty.property_age}
            onChange={(e) => handleChange('property_age', parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Location Dropdown */}
        <div className="space-y-1.5 bg-white/[0.02] p-3 rounded-xl border border-white/5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            Location
          </label>
          <select
            value={modProperty.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="w-full px-2.5 py-1.5 bg-slate-900 border border-white/10 rounded-lg text-xs text-white"
          >
            {LOCATIONS_LIST.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Furnishing */}
        <div className="space-y-1.5 bg-white/[0.02] p-3 rounded-xl border border-white/5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
            <Home className="w-3.5 h-3.5 text-amber-400" />
            Furnishing
          </label>
          <select
            value={modProperty.furnishing_status}
            onChange={(e) => handleChange('furnishing_status', e.target.value)}
            className="w-full px-2.5 py-1.5 bg-slate-900 border border-white/10 rounded-lg text-xs text-white"
          >
            <option value="Unfurnished">Unfurnished</option>
            <option value="Semi-Furnished">Semi-Furnished</option>
            <option value="Fully Furnished">Fully Furnished (+14%)</option>
          </select>
        </div>

        {/* Amenities */}
        <div className="space-y-1.5 bg-white/[0.02] p-3 rounded-xl border border-white/5">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-purple-400" />
              Amenities
            </span>
            <span className="text-purple-400">{modProperty.amenities_score}/10</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={modProperty.amenities_score || 7}
            onChange={(e) => handleChange('amenities_score', parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
        </div>
      </div>
    </div>
  );
}
