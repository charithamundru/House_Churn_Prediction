import React from 'react';
import { Layers, X, Building, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function ComparisonModal({ isOpen, onClose, properties = [] }) {
  if (!isOpen || properties.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-5xl bg-[#0e1628] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-white">Multi-Property Valuation Comparison</h3>
              <p className="text-xs text-slate-400">Side-by-side benchmark comparison from ANN inference engine</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comparison Matrix Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-3 px-4 text-slate-400 font-semibold uppercase tracking-wider w-44">Attribute</th>
                {properties.map((p, idx) => (
                  <th key={idx} className="py-3 px-4 text-white font-bold text-sm bg-white/[0.02] rounded-t-xl min-w-[200px]">
                    <div className="flex items-center gap-1.5 text-blue-400 mb-1">
                      <Building className="w-4 h-4" />
                      <span>Property #{idx + 1}</span>
                    </div>
                    <span>{p.location || 'Local Property'}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              
              {/* Predicted Price */}
              <tr className="bg-blue-500/5">
                <td className="py-3 px-4 font-semibold text-slate-300">ANN Valuation</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 font-extrabold text-base text-cyan-300">
                    {formatCurrency(p.predicted_price || p.price)}
                  </td>
                ))}
              </tr>

              {/* Rate per Sq.Ft */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Rate / Sq.Ft</td>
                {properties.map((p, idx) => {
                  const sq = p.square_feet || 1;
                  const pr = p.predicted_price || p.price || 0;
                  const rate = Math.round(pr / sq);
                  return (
                    <td key={idx} className="py-3 px-4 font-semibold text-slate-200">
                      ₹{rate.toLocaleString()}/sq.ft
                    </td>
                  );
                })}
              </tr>

              {/* Super Built-Up Area */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Area</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 text-slate-200 font-medium">
                    {p.square_feet?.toLocaleString()} sq.ft
                  </td>
                ))}
              </tr>

              {/* Bedrooms (BHK) */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Bedrooms</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 text-slate-200 font-medium">
                    {p.bedrooms} BHK
                  </td>
                ))}
              </tr>

              {/* Bathrooms */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Bathrooms</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 text-slate-200 font-medium">
                    {p.bathrooms} Baths
                  </td>
                ))}
              </tr>

              {/* Property Age */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Age</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 text-slate-200 font-medium">
                    {p.property_age} Years
                  </td>
                ))}
              </tr>

              {/* Distance to City */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Commute Distance</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 text-slate-200 font-medium">
                    {p.distance_to_city} km
                  </td>
                ))}
              </tr>

              {/* Furnishing */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Furnishing</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 text-slate-200 font-medium">
                    {p.furnishing_status || 'Semi-Furnished'}
                  </td>
                ))}
              </tr>

              {/* Reliability / Confidence */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Model Reliability</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 text-emerald-400 font-bold">
                    {p.confidence_score || 95}%
                  </td>
                ))}
              </tr>

              {/* Market Position */}
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-400">Market Position</td>
                {properties.map((p, idx) => (
                  <td key={idx} className="py-3 px-4 text-cyan-400 font-medium">
                    {p.market_gauge_position || p.market_gauge?.position || 'Fair Market Value'}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md transition-all cursor-pointer"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
}
