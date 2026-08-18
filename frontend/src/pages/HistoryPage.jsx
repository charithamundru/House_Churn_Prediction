import React, { useState, useEffect } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  Trash2, 
  FileText, 
  Layers, 
  ArrowUpDown, 
  Sparkles, 
  Building,
  CheckSquare,
  Square,
  RefreshCw,
  BarChart3
} from 'lucide-react';
import { getPredictionHistory, deletePrediction, downloadReportUrl } from '../services/api';
import { formatCurrency, formatDate } from '../utils/formatters';
import ComparisonModal from '../components/ComparisonModal';
import PropertyVisualizationModal from '../components/PropertyVisualizationModal';

export default function HistoryPage({ setActivePage, onOpenPropertyInPredictor }) {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedPropertyModal, setSelectedPropertyModal] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await getPredictionHistory(100, 0, searchTerm);
      setPredictions(data || []);
    } catch (e) {
      console.error('Failed to load history:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [searchTerm]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this prediction record?')) return;
    try {
      await deletePrediction(id);
      setPredictions((prev) => prev.filter((p) => p.id !== id));
      setSelectedIds((prev) => prev.filter((sid) => sid !== id));
    } catch (e) {
      console.error('Delete error:', e);
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => 
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const selectedProperties = predictions.filter((p) => selectedIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <History className="w-6 h-6 text-indigo-400" />
            Prediction History & Portfolio
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Review past property valuations, download official certificates, and benchmark properties side-by-side.
          </p>
        </div>

        {/* Multi-compare Action Button */}
        {selectedIds.length > 1 && (
          <button
            onClick={() => setShowComparison(true)}
            className="px-4 py-2 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-lg shadow-indigo-500/25 flex items-center gap-2 animate-bounce"
          >
            <Layers className="w-4 h-4" />
            <span>Compare Selected ({selectedIds.length})</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by location (e.g. Hitec City)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-white/10 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={fetchHistory}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs flex items-center gap-1.5"
            title="Refresh History"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="glass-card rounded-2xl border border-white/10 overflow-hidden">
        {loading ? (
          <div className="p-16 text-center space-y-3">
            <span className="w-6 h-6 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin inline-block" />
            <p className="text-xs text-slate-400">Loading prediction archives...</p>
          </div>
        ) : predictions.length === 0 ? (
          <div className="p-16 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">No Predictions Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              You haven't run any valuations yet. Predict your first property to start building your portfolio.
            </p>
            <button
              onClick={() => setActivePage('predict')}
              className="px-4 py-2 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-500 shadow-md inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>Predict House Price</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02] text-slate-400">
                  <th className="py-3 px-4 w-10 text-center">
                    <span className="sr-only">Select</span>
                  </th>
                  <th className="py-3 px-3 uppercase tracking-wider font-semibold">Date</th>
                  <th className="py-3 px-3 uppercase tracking-wider font-semibold">Location</th>
                  <th className="py-3 px-3 uppercase tracking-wider font-semibold">Area</th>
                  <th className="py-3 px-3 uppercase tracking-wider font-semibold">Config</th>
                  <th className="py-3 px-3 uppercase tracking-wider font-semibold">Age / Dist</th>
                  <th className="py-3 px-3 uppercase tracking-wider font-semibold">Estimated Price</th>
                  <th className="py-3 px-3 uppercase tracking-wider font-semibold">Reliability</th>
                  <th className="py-3 px-3 uppercase tracking-wider font-semibold text-center">Visualizations</th>
                  <th className="py-3 px-4 uppercase tracking-wider font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {predictions.map((item) => {
                  const isSelected = selectedIds.includes(item.id);
                  return (
                    <tr 
                      key={item.id} 
                      onClick={() => setSelectedPropertyModal(item)}
                      className={`hover:bg-gradient-to-r hover:from-blue-600/15 hover:to-cyan-500/10 cursor-pointer transition-all ${
                        isSelected ? 'bg-indigo-500/10' : ''
                      }`}
                      title="Click to view full 12-algorithm visualizations"
                    >
                      <td 
                        className="py-3.5 px-4 text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => toggleSelect(item.id)}
                          className="text-slate-400 hover:text-indigo-400 cursor-pointer"
                        >
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-indigo-400" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                      <td className="py-3.5 px-3 text-slate-400 font-mono">
                        {formatDate(item.created_at)}
                      </td>
                      <td className="py-3.5 px-3 font-semibold text-white">
                        {item.location}
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">
                        {item.square_feet?.toLocaleString()} sq.ft
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">
                        {item.bedrooms} BHK • {item.bathrooms} Bath
                      </td>
                      <td className="py-3.5 px-3 text-slate-400">
                        {item.property_age} yrs • {item.distance_to_city} km
                      </td>
                      <td className="py-3.5 px-3 font-extrabold text-cyan-300 text-sm">
                        {item.formatted_price}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold text-[10px]">
                          {item.confidence_score}%
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedPropertyModal(item)}
                          className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 inline-flex items-center gap-1.5 text-[11px] font-bold transition-all shadow-sm cursor-pointer"
                        >
                          <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
                          <span>View Charts</span>
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <a
                            href={downloadReportUrl(item.id)}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-emerald-600/20 border border-white/10 text-emerald-400 transition-colors"
                            title="Download PDF Certificate"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </a>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-600/20 border border-white/10 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                            title="Delete Record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Multi-Property Comparison Modal */}
      <ComparisonModal
        isOpen={showComparison}
        onClose={() => setShowComparison(false)}
        properties={selectedProperties}
      />

      {/* Single Property Visualizations Modal */}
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
