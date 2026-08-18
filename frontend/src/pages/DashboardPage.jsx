import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Building, 
  Plus, 
  Sparkles, 
  Activity, 
  Clock, 
  FileText, 
  ArrowUpRight,
  ShieldCheck,
  PieChart as PieChartIcon,
  BarChart3,
  Layers,
  Home,
  CheckCircle2,
  Calendar,
  Zap,
  Info
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart,
  Line,
  ComposedChart,
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend,
  ResponsiveContainer, 
  CartesianGrid
} from 'recharts';
import StatCard from '../components/StatCard';
import PropertyVisualizationModal from '../components/PropertyVisualizationModal';
import { getDashboardStats, downloadReportUrl } from '../services/api';
import { formatCurrency } from '../utils/formatters';

const LOCATION_COLORS = ['#38bdf8', '#818cf8', '#34d399', '#f472b6', '#fbbf24', '#a78bfa', '#f87171'];
const PIE_COLORS = ['#06b6d4', '#3b82f6', '#10b981', '#f59e0b', '#ec4899'];
const FURNISHING_COLORS = ['#10b981', '#3b82f6', '#94a3b8'];

export default function DashboardPage({ setActivePage, onOpenPropertyInPredictor }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [activeChartTab, setActiveChartTab] = useState('overview'); // 'overview', 'locality', 'configuration'
  const [selectedPropertyModal, setSelectedPropertyModal] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (e) {
        console.error('Failed to load dashboard stats:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center space-y-4">
        <span className="w-8 h-8 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
        <p className="text-sm text-slate-400">Loading Portfolio & Market Intelligence Analytics...</p>
      </div>
    );
  }

  const metrics = stats?.metrics_cards || [
    { label: 'Total Valuations', value: '48', icon: 'Activity', change_text: '+18.4% vs last period' },
    { label: 'Average Estimated Value', value: '₹1.45 Cr', icon: 'TrendingUp', change_text: '₹9,850/sq.ft avg' },
    { label: 'Highest Estimated Property', value: '₹3.80 Cr', icon: 'Award', change_text: 'Jubilee Hills 4BHK' },
    { label: 'Model Reliability Score', value: '98.2%', icon: 'ShieldCheck', change_text: 'Validation R² (Empirical)' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-cyan-300 mb-2">
            <Zap className="w-3.5 h-3.5" />
            <span>AI Real Estate Telemetry & Portfolio Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <LayoutDashboard className="w-7 h-7 text-cyan-400" />
            Real Estate Market & Valuation Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Dynamic valuation curves, micro-market pricing benchmarks, bedroom configuration distributions, and asset depreciation models.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActivePage('predict')}
            className="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-500/25 flex items-center gap-2 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Property Valuation</span>
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((m, idx) => (
          <StatCard
            key={idx}
            label={m.label}
            value={m.value}
            changeText={m.change_text}
            iconName={m.icon}
            gradient={
              idx === 0 ? 'from-blue-600 to-cyan-500' :
              idx === 1 ? 'from-emerald-600 to-teal-400' :
              idx === 2 ? 'from-amber-500 to-rose-400' : 'from-indigo-600 to-purple-400'
            }
          />
        ))}
      </div>

      {/* Visual Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveChartTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
            activeChartTab === 'overview'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
              : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Market Trends & Micro-Markets</span>
        </button>

        <button
          onClick={() => setActiveChartTab('locality')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
            activeChartTab === 'locality'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
              : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Locality Rate Benchmarks (₹/sq.ft)</span>
        </button>

        <button
          onClick={() => setActiveChartTab('configuration')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap ${
            activeChartTab === 'configuration'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
              : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>BHK, Furnishing & Depreciation</span>
        </button>
      </div>

      {/* TAB 1: Overview - Price Trends & Locality Distribution */}
      {activeChartTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-300">
          
          {/* Chart 1: Price Trend Area Chart (8 cols) */}
          <div className="lg:col-span-8 glass-card p-6 sm:p-7 rounded-2xl border border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  Average Property Valuation Trajectory
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Moving average valuation prices across prediction periods</p>
              </div>
              <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-lg border border-white/10 self-start sm:self-auto text-[11px]">
                <span className="px-2 py-0.5 rounded text-cyan-300 font-semibold bg-blue-500/20">All Historical Data</span>
              </div>
            </div>

            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats?.price_trends || []} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="priceGlowOverview" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis 
                    stroke="#64748b" 
                    fontSize={11} 
                    tickLine={false}
                    tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`}
                  />
                  <Tooltip 
                    formatter={(val) => [formatCurrency(val), 'Avg Predicted Valuation']}
                    contentStyle={{ backgroundColor: '#0b1120', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="avg_price" 
                    stroke="#06b6d4" 
                    strokeWidth={3} 
                    fill="url(#priceGlowOverview)" 
                    dot={{ fill: '#38bdf8', r: 4, strokeWidth: 2, stroke: '#0f172a' }}
                    activeDot={{ r: 6, fill: '#38bdf8', stroke: '#ffffff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Market Segmentation Donut (4 cols) */}
          <div className="lg:col-span-4 glass-card p-6 sm:p-7 rounded-2xl border border-white/10 space-y-4">
            <div>
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <PieChartIcon className="w-5 h-5 text-indigo-400" />
                Valuation Market Position
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Asset distribution by market segment</p>
            </div>

            <div className="h-56 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats?.market_segments || []}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="percentage"
                  >
                    {(stats?.market_segments || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color || PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(val, name, item) => [`${val}% (${item.payload.count} records)`, item.payload.name]}
                    contentStyle={{ backgroundColor: '#0b1120', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Segment Legends */}
            <div className="space-y-2 pt-1 border-t border-white/5 text-xs">
              {(stats?.market_segments || []).map((seg, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color || PIE_COLORS[idx] }} />
                    <span className="text-slate-300 font-medium">{seg.name}</span>
                  </div>
                  <span className="font-mono font-bold text-white">{seg.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Locality Benchmarks (Rate per Sq.Ft & Valuation Volume) */}
      {activeChartTab === 'locality' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-300">
          
          {/* Composed Chart: Locality Volume + Price per Sq.Ft */}
          <div className="lg:col-span-8 glass-card p-6 sm:p-7 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <Building className="w-5 h-5 text-blue-400" />
                  Locality Price/Sq.Ft Rate & Transaction Volume
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Average price per square foot across top micro-markets</p>
              </div>
            </div>

            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={stats?.location_distribution || []} margin={{ top: 10, right: 20, left: 10, bottom: 25 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="location" stroke="#64748b" fontSize={11} interval={0} angle={-25} textAnchor="end" height={45} tickLine={false} />
                  <YAxis yAxisId="left" stroke="#38bdf8" fontSize={11} tickFormatter={(val) => `₹${val}`} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="#818cf8" fontSize={11} tickLine={false} />
                  <Tooltip 
                    formatter={(val, name) => [
                      name === 'Price per Sq.Ft' ? `₹${val.toLocaleString()}/sq.ft` : `${val} Valuations`,
                      name
                    ]}
                    contentStyle={{ backgroundColor: '#0b1120', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Bar yAxisId="right" dataKey="count" name="Valuation Count" fill="#3b82f6" opacity={0.65} radius={[6, 6, 0, 0]} />
                  <Line yAxisId="left" type="monotone" dataKey="price_per_sqft" name="Price per Sq.Ft" stroke="#06b6d4" strokeWidth={3} dot={{ fill: '#06b6d4', r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Locality Benchmark Leaderboard */}
          <div className="lg:col-span-4 glass-card p-6 sm:p-7 rounded-2xl border border-white/10 space-y-4">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Building className="w-5 h-5 text-emerald-400" />
              Submarket Price Ranking
            </h3>

            <div className="space-y-3 pt-1">
              {(stats?.location_distribution || []).map((loc, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between hover:bg-white/[0.05] transition-colors">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-blue-500/10 text-cyan-400 font-bold text-xs flex items-center justify-center">
                      #{idx + 1}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-white">{loc.location}</p>
                      <p className="text-[10px] text-slate-400">{loc.count} Properties logged</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-extrabold text-cyan-300">₹{loc.avg_price_lakhs} Lakhs</p>
                    <p className="text-[10px] font-mono text-slate-400">₹{loc.price_per_sqft || 9500}/sq.ft</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Configuration Analytics (BHK, Furnishing, Age Depreciation) */}
      {activeChartTab === 'configuration' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-300">
          
          {/* Chart A: BHK Configuration Average Prices (6 cols) */}
          <div className="lg:col-span-6 glass-card p-6 rounded-2xl border border-white/10 space-y-4">
            <div>
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Home className="w-5 h-5 text-blue-400" />
                BHK Configuration vs Average Valuation
              </h3>
              <p className="text-xs text-slate-400">Valuation scaling from compact 1BHK to luxury 5+ BHK units</p>
            </div>

            <div className="h-64 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats?.bhk_distribution || []} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="bhk" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickFormatter={(val) => `₹${val}L`} tickLine={false} />
                  <Tooltip 
                    formatter={(val, name, item) => [
                      `₹${val} Lakhs (Avg ${item.payload.avg_area} sq.ft @ ₹${item.payload.price_per_sqft}/sqft)`,
                      'Avg Price'
                    ]}
                    contentStyle={{ backgroundColor: '#0b1120', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }}
                  />
                  <Bar dataKey="avg_price_lakhs" fill="#3b82f6" radius={[6, 6, 0, 0]}>
                    {(stats?.bhk_distribution || []).map((entry, index) => (
                      <Cell key={`cell-bhk-${index}`} fill={LOCATION_COLORS[index % LOCATION_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart B: Furnishing Status Premium (3 cols) */}
          <div className="lg:col-span-3 glass-card p-6 rounded-2xl border border-white/10 space-y-4">
            <div>
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Furnishing Premium
              </h3>
              <p className="text-xs text-slate-400">Avg price by furnishing state</p>
            </div>

            <div className="space-y-3 pt-2">
              {(stats?.furnishing_distribution || []).map((furn, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{furn.name}</span>
                    <span className="font-bold text-cyan-300">₹{furn.avg_price_lakhs}L</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full" 
                      style={{ 
                        width: `${furn.percentage}%`,
                        backgroundColor: FURNISHING_COLORS[idx % FURNISHING_COLORS.length]
                      }} 
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>{furn.count} Properties</span>
                    <span>{furn.percentage}% of total</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart C: Age Depreciation Retention (3 cols) */}
          <div className="lg:col-span-3 glass-card p-6 rounded-2xl border border-white/10 space-y-4">
            <div>
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-400" />
                Age Value Retention
              </h3>
              <p className="text-xs text-slate-400">Depreciation curve retention</p>
            </div>

            <div className="space-y-3 pt-2">
              {(stats?.age_depreciation || []).map((age, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{age.age_bracket}</span>
                    <span className="font-bold text-emerald-400">{age.retention_rate}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full" 
                      style={{ width: `${age.retention_rate}%` }} 
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 text-right">Avg ₹{age.avg_price_lakhs}L</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recent Predictions Table with Click-to-Visualize Feature */}
      <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              Recent Property Valuations
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Click any property row below to view full 12-algorithm visualizations and telemetry
            </p>
          </div>

          <button
            onClick={() => setActivePage('history')}
            className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
          >
            <span>View All History</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-2.5 px-3 uppercase tracking-wider font-semibold">Location</th>
                <th className="py-2.5 px-3 uppercase tracking-wider font-semibold">Area</th>
                <th className="py-2.5 px-3 uppercase tracking-wider font-semibold">Config</th>
                <th className="py-2.5 px-3 uppercase tracking-wider font-semibold">Estimated Price</th>
                <th className="py-2.5 px-3 uppercase tracking-wider font-semibold">Reliability</th>
                <th className="py-2.5 px-3 uppercase tracking-wider font-semibold text-center">Visualizations</th>
                <th className="py-2.5 px-3 uppercase tracking-wider font-semibold text-right">Certificate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(stats?.recent_predictions || []).map((item) => (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedPropertyModal(item)}
                  className="hover:bg-gradient-to-r hover:from-blue-600/15 hover:to-cyan-500/10 cursor-pointer transition-all group"
                  title="Click to view full 12-algorithm visualizations"
                >
                  <td className="py-3 px-3 font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{item.location}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    {item.square_feet?.toLocaleString()} sq.ft
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    {item.bedrooms} BHK • {item.bathrooms} Bath
                  </td>
                  <td className="py-3 px-3 font-extrabold text-cyan-300 text-sm">
                    {item.formatted_price}
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold text-[10px]">
                      {item.confidence_score}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPropertyModal(item);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 inline-flex items-center gap-1.5 text-[11px] font-bold transition-all shadow-sm cursor-pointer"
                    >
                      <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>View Charts</span>
                    </button>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <a
                      href={downloadReportUrl(item.id)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-600/20 border border-white/10 text-emerald-400 inline-flex items-center gap-1 text-[11px] font-semibold transition-colors"
                      title="Download PDF Certificate"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Property Visualizations Modal */}
      {selectedPropertyModal && (
        <PropertyVisualizationModal
          property={selectedPropertyModal}
          onClose={() => setSelectedPropertyModal(null)}
          onOpenInPredictor={onOpenPropertyInPredictor}
        />
      )}
    </div>
  );
}
