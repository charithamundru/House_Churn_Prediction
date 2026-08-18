import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  Sliders, 
  Bot, 
  FileText, 
  CheckCircle2, 
  Building2, 
  Maximize2, 
  Layers, 
  Cpu,
  ChevronRight,
  HelpCircle
} from 'lucide-react';
import NeuralNetVisualizer from '../components/NeuralNetVisualizer';
import { formatCurrency } from '../utils/formatters';

const MARKET_TICKER = [
  { loc: 'Jubilee Hills', rate: '₹12,500/sq.ft', change: '+3.8%' },
  { loc: 'Banjara Hills', rate: '₹11,800/sq.ft', change: '+2.4%' },
  { loc: 'Hitec City', rate: '₹9,800/sq.ft', change: '+5.1%' },
  { loc: 'Gachibowli', rate: '₹9,200/sq.ft', change: '+4.2%' },
  { loc: 'Financial District', rate: '₹8,600/sq.ft', change: '+6.0%' },
  { loc: 'Kondapur', rate: '₹7,800/sq.ft', change: '+3.5%' },
  { loc: 'Tellapur', rate: '₹6,800/sq.ft', change: '+7.2%' }
];

export default function LandingPage({ setActivePage, onQuickPredict }) {
  // Quick mini predictor state on landing page
  const [quickArea, setQuickArea] = useState(1500);
  const [quickBhk, setQuickBhk] = useState(3);
  const [quickLoc, setQuickLoc] = useState('Hitec City');

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (onQuickPredict) {
      onQuickPredict({
        square_feet: quickArea,
        bedrooms: quickBhk,
        bathrooms: quickBhk >= 3 ? 3 : 2,
        property_age: 3,
        distance_to_city: 8.0,
        location: quickLoc,
        furnishing_status: 'Semi-Furnished',
        parking_spaces: 2,
        floor_level: 5,
        total_floors: 14,
        amenities_score: 8,
        facing: 'East',
        gated_community: 1
      });
    } else {
      setActivePage('predict');
    }
  };

  return (
    <div className="w-full space-y-24">
      
      {/* 1. Hero Section */}
      <section className="relative pt-10 pb-16 overflow-hidden">
        {/* Glow ambient background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Next-Gen Artificial Neural Network Valuation Engine</span>
            <span className="px-1.5 py-0.2 rounded bg-blue-500/20 text-[10px] text-blue-300">v1.4</span>
          </div>

          {/* Main Headline */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
              AI-Powered <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                House Price Prediction
              </span>
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Estimate your property's exact market value using Artificial Neural Networks, 
              explainable factor attribution, and real-time What-If scenario simulations.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setActivePage('predict')}
              className="px-8 py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transform hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-cyan-300" />
              <span>Predict My House Price</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActivePage('model')}
              className="px-6 py-4 rounded-xl font-semibold text-sm text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-indigo-400" />
              <span>Explore ANN Model</span>
            </button>
          </div>

          {/* Hero Visualizer Canvas */}
          <div className="pt-8 max-w-5xl mx-auto">
            <NeuralNetVisualizer height={260} interactive={true} />
          </div>
        </div>
      </section>

      {/* 2. Live Market Ticker */}
      <section className="border-y border-white/10 bg-[#080c14]/80 backdrop-blur-md py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 overflow-x-auto no-scrollbar whitespace-nowrap">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 shrink-0 border-r border-white/10 pr-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Market Rates:
          </div>
          <div className="flex items-center gap-8 text-xs font-medium">
            {MARKET_TICKER.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 shrink-0">
                <span className="text-white font-semibold">{item.loc}</span>
                <span className="text-slate-400">{item.rate}</span>
                <span className="text-emerald-400 font-semibold">{item.change}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Quick Mini Predictor */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-6 sm:p-10 rounded-3xl border border-blue-500/20 shadow-2xl relative overflow-hidden bg-gradient-to-r from-[#0f172a] via-[#0d1627] to-[#0f172a]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400">
                Instant Valuation Preview
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Try the AI Model in 3 Seconds
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Select your area, room configuration, and locality. The deep neural network calculates real-time price estimation with instant confidence metrics.
              </p>
              <div className="space-y-2 pt-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Trained on 7,500+ authentic residential property records</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Validation R² Score of 98.2% with Huber robust loss</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Explainable AI factor breakdown included free</span>
                </div>
              </div>
            </div>

            {/* Quick Form Card */}
            <div className="lg:col-span-7 bg-[#111827]/90 p-6 sm:p-8 rounded-2xl border border-white/10 shadow-xl space-y-5">
              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  
                  {/* Area */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Property Area</label>
                    <select
                      value={quickArea}
                      onChange={(e) => setQuickArea(parseInt(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs font-medium text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value={950}>950 sq.ft (Compact 2BHK)</option>
                      <option value={1250}>1,250 sq.ft (Standard 2BHK)</option>
                      <option value={1650}>1,650 sq.ft (3BHK Family)</option>
                      <option value={2200}>2,200 sq.ft (3BHK Luxury)</option>
                      <option value={3200}>3,200 sq.ft (4BHK Villa)</option>
                    </select>
                  </div>

                  {/* Bedrooms */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Bedrooms</label>
                    <select
                      value={quickBhk}
                      onChange={(e) => setQuickBhk(parseInt(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs font-medium text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value={1}>1 BHK Unit</option>
                      <option value={2}>2 BHK Unit</option>
                      <option value={3}>3 BHK Unit</option>
                      <option value={4}>4 BHK Unit</option>
                      <option value={5}>5+ BHK Penthouse</option>
                    </select>
                  </div>

                  {/* Locality */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Locality</label>
                    <select
                      value={quickLoc}
                      onChange={(e) => setQuickLoc(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs font-medium text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Hitec City">Hitec City (Tech Hub)</option>
                      <option value="Gachibowli">Gachibowli (Tech Hub)</option>
                      <option value="Jubilee Hills">Jubilee Hills (Luxury)</option>
                      <option value="Banjara Hills">Banjara Hills (Luxury)</option>
                      <option value="Kondapur">Kondapur (Residential)</option>
                      <option value="Tellapur">Tellapur (Growth)</option>
                      <option value="Miyapur">Miyapur (Affordable)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                  <span>Run Full AI Valuation Pipeline</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Model Architecture & Accuracy Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-950/60 via-[#0e1628] to-slate-900/60 border border-blue-500/30 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="pt-4 md:pt-0">
              <p className="text-3xl sm:text-4xl font-extrabold text-cyan-400">98.2%</p>
              <p className="text-xs font-semibold text-slate-300 mt-1 uppercase tracking-wider">Validation R² Score</p>
            </div>
            <div className="pt-4 md:pt-0">
              <p className="text-3xl sm:text-4xl font-extrabold text-white">7,500+</p>
              <p className="text-xs font-semibold text-slate-300 mt-1 uppercase tracking-wider">Housing Samples</p>
            </div>
            <div className="pt-4 md:pt-0">
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400">₹5.37L</p>
              <p className="text-xs font-semibold text-slate-300 mt-1 uppercase tracking-wider">Mean Absolute Error</p>
            </div>
            <div className="pt-4 md:pt-0">
              <p className="text-3xl sm:text-4xl font-extrabold text-indigo-400">&lt; 35ms</p>
              <p className="text-xs font-semibold text-slate-300 mt-1 uppercase tracking-wider">Model Inference Latency</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Understand how our AI model produces reliable property estimates.
          </p>
        </div>

        <div className="space-y-4">
          <div className="glass-card p-5 rounded-xl border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-blue-400 shrink-0" />
              What is an Artificial Neural Network (ANN) and why is it used here?
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed pl-6">
              An ANN is a deep learning algorithm inspired by biological neural circuits. Unlike simple linear formulas, an ANN learns complex, non-linear interactions between area size, room density, micro-market premiums, and age depreciation to produce accurate valuations.
            </p>
          </div>

          <div className="glass-card p-5 rounded-xl border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0" />
              How are the price ranges and confidence scores calculated?
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed pl-6">
              The confidence score reflects statistical proximity between the requested property specifications and the distribution of historical transaction samples in our validation dataset. The price band reflects the model's standard error bounds (RMSE).
            </p>
          </div>

          <div className="glass-card p-5 rounded-xl border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              Can I test hypothetical renovation and expansion scenarios?
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed pl-6">
              Yes! Our <b>What-If Price Simulator</b> allows you to adjust area, add bedrooms, or switch furnishing tiers to instantly observe the marginal difference in valuation.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Bottom Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 text-center space-y-6 text-white shadow-2xl shadow-blue-500/20">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Discover Your Property's True AI Valuation?
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto text-blue-100">
            Start predicting with zero setup. Use our instant Demo Account or register to save predictions and download official PDF certificates.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setActivePage('predict')}
              className="px-8 py-3.5 rounded-xl bg-white text-slate-950 font-bold text-sm shadow-xl hover:bg-slate-100 transition-all cursor-pointer"
            >
              Start Free Prediction Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
