import React, { useState } from 'react';
import { Share2, X, Copy, Check, Building, BrainCircuit, Sparkles } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function ShareModal({ isOpen, onClose, result }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !result) return null;

  const props = result?.property_summary || {};
  const shareText = `Check out this AI property valuation: ${props.bedrooms} BHK (${props.square_feet} sq.ft) in ${props.location} estimated at ${result.formatted_price} via ProphetAI (ANN Model).`;
  const shareUrl = window.location.href;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl p-6 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-purple-400" />
            <h3 className="font-bold text-base text-white">Share Property Valuation</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shareable Card Preview */}
        <div className="my-5 p-4 rounded-xl bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-blue-500/20 shadow-inner space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-semibold">
              <BrainCircuit className="w-4 h-4" />
              <span>ProphetAI Valuation</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
              {result.confidence_score}% Reliability
            </span>
          </div>

          <div>
            <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Estimated Price</span>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">
              {result.formatted_price}
            </p>
          </div>

          <div className="text-xs text-slate-300 grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            <div>
              <span className="text-slate-500 text-[10px] block">Location</span>
              <span className="font-medium">{props.location}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">Area</span>
              <span className="font-medium">{props.square_feet?.toLocaleString()} sq.ft</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">Configuration</span>
              <span className="font-medium">{props.bedrooms} BHK • {props.bathrooms} Bath</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">Market Position</span>
              <span className="font-medium">{result.market_gauge?.position}</span>
            </div>
          </div>
        </div>

        {/* Copy Link Input */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-300">Shareable Summary Link</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs text-slate-300 truncate focus:outline-none"
            />
            <button
              onClick={handleCopy}
              className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
