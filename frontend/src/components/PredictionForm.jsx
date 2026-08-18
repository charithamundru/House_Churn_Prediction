import React, { useState } from 'react';
import { 
  Building, 
  BedDouble, 
  Bath, 
  Clock, 
  Compass, 
  MapPin, 
  Car, 
  Sliders, 
  Sparkles, 
  ChevronDown, 
  ChevronUp,
  Shield, 
  Home, 
  Maximize2, 
  Layers, 
  Award,
  Info,
  BrainCircuit,
  Zap,
  CheckCircle2,
  Cpu
} from 'lucide-react';

export const ALL_ALGORITHM_OPTIONS = [
  // --- DEEP LEARNING (DL) ---
  { 
    id: 'ann', 
    name: 'Artificial Neural Network (Deep ANN)', 
    shortName: 'Deep ANN', 
    category: 'Deep Learning',
    type: 'Deep Learning', 
    icon: '🧠', 
    accuracy: '98.3%', 
    badge: 'Neural MLP', 
    desc: '5-layer deep neural network with Batch Normalization & Dropout. Excels at complex non-linear micro-market patterns.'
  },
  { 
    id: 'dl_resnet', 
    name: 'Tabular Residual Network (ResNet)', 
    shortName: 'Tabular ResNet', 
    category: 'Deep Learning',
    type: 'Deep Learning', 
    icon: '⚡', 
    accuracy: '98.5%', 
    badge: 'Residual Skip Blocks', 
    desc: 'Dense skip connections (x + F(x)) preventing vanishing gradients and improving deep representation flow.'
  },
  { 
    id: 'dl_wide_deep', 
    name: 'Wide & Deep Neural Network', 
    shortName: 'Wide & Deep', 
    category: 'Deep Learning',
    type: 'Deep Learning', 
    icon: '🌐', 
    accuracy: '98.3%', 
    badge: 'Linear + Dense MLP', 
    desc: 'Combines linear memorization shortcuts for categorical locality rules with deep non-linear embeddings.'
  },
  { 
    id: 'dl_tabnet', 
    name: 'Attentive Tabular Network (TabNet)', 
    shortName: 'TabNet Attention', 
    category: 'Deep Learning',
    type: 'Deep Learning', 
    icon: '🎯', 
    accuracy: '98.1%', 
    badge: 'Attentive Masks', 
    desc: 'Sparse sequential attention masks dynamically focusing on salient property attributes at each decision step.'
  },
  { 
    id: 'dl_cnn1d', 
    name: '1D-Convolutional Network (1D-CNN)', 
    shortName: '1D-CNN Tabular', 
    category: 'Deep Learning',
    type: 'Deep Learning', 
    icon: '🔬', 
    accuracy: '97.8%', 
    badge: 'Conv1D Spatial', 
    desc: '1D Convolutional filter banks extracting local cross-channel spatial feature correlations.'
  },
  { 
    id: 'dl_bilstm', 
    name: 'Bidirectional LSTM (BiLSTM)', 
    shortName: 'BiLSTM Recurrent', 
    category: 'Deep Learning',
    type: 'Deep Learning', 
    icon: '🔄', 
    accuracy: '97.5%', 
    badge: 'Recurrent Memory', 
    desc: 'Bidirectional forward and backward recurrent gating tracking sequential feature interactions.'
  },

  // --- MACHINE LEARNING (ML) ---
  { 
    id: 'gradient_boosting', 
    name: 'Gradient Boosting Regressor (GBM)', 
    shortName: 'Gradient Boosting', 
    category: 'Machine Learning',
    type: 'Ensemble ML', 
    icon: '👑', 
    accuracy: '98.6%', 
    badge: 'Top Performer 👑', 
    desc: 'Sequential decision tree boosting minimizing gradient residual errors with highest empirical test accuracy.'
  },
  { 
    id: 'random_forest', 
    name: 'Random Forest Regressor', 
    shortName: 'Random Forest', 
    category: 'Machine Learning',
    type: 'Ensemble ML', 
    icon: '🌲', 
    accuracy: '96.7%', 
    badge: 'Robust Bagging', 
    desc: '150 randomized decision trees voting together. Exceptional stability against noise and outliers.'
  },
  { 
    id: 'svr', 
    name: 'Support Vector Regressor (SVR)', 
    shortName: 'SVR (RBF)', 
    category: 'Machine Learning',
    type: 'Kernel ML', 
    icon: '🎯', 
    accuracy: '96.6%', 
    badge: 'Hyperplane Margin', 
    desc: 'RBF-kernel support vector machine optimizing an epsilon-insensitive tube in high dimensions.'
  },
  { 
    id: 'ridge', 
    name: 'Ridge Linear Regression (L2)', 
    shortName: 'Ridge Regression', 
    category: 'Machine Learning',
    type: 'Linear ML', 
    icon: '📈', 
    accuracy: '94.4%', 
    badge: 'L2 Parametric', 
    desc: 'L2-regularized linear baseline providing transparent parametric coefficient weights.'
  },
  { 
    id: 'decision_tree', 
    name: 'Decision Tree Regressor', 
    shortName: 'Decision Tree', 
    category: 'Machine Learning',
    type: 'Tree-Based ML', 
    icon: '🌳', 
    accuracy: '90.5%', 
    badge: 'Direct Rules', 
    desc: 'Hierarchical recursive binary tree splitting on feature threshold rules.'
  },
  { 
    id: 'knn', 
    name: 'K-Nearest Neighbors (KNN)', 
    shortName: 'KNN (k=7)', 
    category: 'Machine Learning',
    type: 'Instance ML', 
    icon: '📍', 
    accuracy: '84.5%', 
    badge: 'Spatial Comps', 
    desc: 'Distance-weighted valuation based on the 7 closest historical property transactions.'
  }
];

const PRESETS = [
  {
    id: 'starter',
    label: '2 BHK Urban Starter',
    icon: '🏢',
    values: {
      square_feet: 1150,
      bedrooms: 2,
      bathrooms: 2,
      property_age: 4,
      distance_to_city: 12.0,
      location: 'Kondapur',
      furnishing_status: 'Semi-Furnished',
      parking_spaces: 1,
      floor_level: 5,
      total_floors: 12,
      amenities_score: 7,
      facing: 'East',
      gated_community: 1
    }
  },
  {
    id: 'luxury',
    label: '3 BHK Tech Hub Suite',
    icon: '✨',
    values: {
      square_feet: 1850,
      bedrooms: 3,
      bathrooms: 3,
      property_age: 2,
      distance_to_city: 8.0,
      location: 'Hitec City',
      furnishing_status: 'Fully Furnished',
      parking_spaces: 2,
      floor_level: 9,
      total_floors: 22,
      amenities_score: 9,
      facing: 'East',
      gated_community: 1
    }
  },
  {
    id: 'villa',
    label: '4 BHK Luxury Villa',
    icon: '🏰',
    values: {
      square_feet: 3400,
      bedrooms: 4,
      bathrooms: 4,
      property_age: 1,
      distance_to_city: 4.5,
      location: 'Jubilee Hills',
      furnishing_status: 'Fully Furnished',
      parking_spaces: 3,
      floor_level: 2,
      total_floors: 3,
      amenities_score: 10,
      facing: 'North',
      gated_community: 1
    }
  },
  {
    id: 'value',
    label: 'Value Buy Residence',
    icon: '🏷️',
    values: {
      square_feet: 1200,
      bedrooms: 2,
      bathrooms: 2,
      property_age: 8,
      distance_to_city: 19.0,
      location: 'Miyapur',
      furnishing_status: 'Unfurnished',
      parking_spaces: 1,
      floor_level: 3,
      total_floors: 8,
      amenities_score: 5,
      facing: 'West',
      gated_community: 0
    }
  }
];

const LOCATIONS_DATA = [
  { name: 'Jubilee Hills', rate: 12500, tier: 'Ultra-Luxury', dist: 4.5 },
  { name: 'Banjara Hills', rate: 11800, tier: 'Ultra-Luxury', dist: 3.8 },
  { name: 'Hitec City', rate: 9800, tier: 'Tech-Hub', dist: 11.0 },
  { name: 'Gachibowli', rate: 9200, tier: 'Tech-Hub', dist: 13.5 },
  { name: 'Madhapur', rate: 8900, tier: 'Tech-Hub', dist: 9.5 },
  { name: 'Financial District', rate: 8600, tier: 'Tech-Hub', dist: 15.0 },
  { name: 'Kondapur', rate: 7800, tier: 'Premium Residential', dist: 12.0 },
  { name: 'Tellapur', rate: 6800, tier: 'Growth Corridor', dist: 18.0 },
  { name: 'Manikonda', rate: 6400, tier: 'Residential', dist: 10.5 },
  { name: 'Kukatpally', rate: 5900, tier: 'Commercial Hub', dist: 14.0 },
  { name: 'Nallagandla', rate: 6200, tier: 'Residential', dist: 16.5 },
  { name: 'Miyapur', rate: 5200, tier: 'Affordable Hub', dist: 19.0 },
  { name: 'Begumpet', rate: 7500, tier: 'Central City', dist: 2.5 },
  { name: 'Uppal', rate: 4800, tier: 'East Zone', dist: 15.0 },
  { name: 'Bachupally', rate: 4600, tier: 'Growth Corridor', dist: 21.0 }
];

export default function PredictionForm({ onSubmit, initialValues = null, isLoading = false }) {
  const [formData, setFormData] = useState(
    initialValues || {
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
      gated_community: 1,
      model_id: 'ann'
    }
  );

  const [selectedAlgo, setSelectedAlgo] = useState(initialValues?.model_id || 'ann');
  const [algoCategoryFilter, setAlgoCategoryFilter] = useState('ALL'); // 'ALL', 'DL', 'ML'
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [errors, setErrors] = useState({});

  const applyPreset = (preset) => {
    setFormData((prev) => ({
      ...prev,
      ...preset.values,
      model_id: selectedAlgo
    }));
    setErrors({});
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleSelectAlgorithm = (algoId) => {
    setSelectedAlgo(algoId);
    setFormData((prev) => ({
      ...prev,
      model_id: algoId
    }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.square_feet || formData.square_feet < 300 || formData.square_feet > 12000) {
      errs.square_feet = 'Please enter area between 300 and 12,000 sq.ft';
    }
    if (!formData.bedrooms || formData.bedrooms < 1 || formData.bedrooms > 10) {
      errs.bedrooms = 'Bedrooms must be between 1 and 10';
    }
    if (!formData.bathrooms || formData.bathrooms < 1 || formData.bathrooms > 10) {
      errs.bathrooms = 'Bathrooms must be between 1 and 10';
    }
    if (formData.property_age === undefined || formData.property_age < 0 || formData.property_age > 70) {
      errs.property_age = 'Age must be between 0 and 70 years';
    }
    if (!formData.distance_to_city || formData.distance_to_city < 0.1 || formData.distance_to_city > 60) {
      errs.distance_to_city = 'Distance must be between 0.1 and 60 km';
    }
    if (!formData.location) {
      errs.location = 'Please select a valid property location';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        model_id: selectedAlgo
      });
    }
  };

  const selectedLocData = LOCATIONS_DATA.find((l) => l.name === formData.location) || LOCATIONS_DATA[2];
  const currentAlgoObj = ALL_ALGORITHM_OPTIONS.find((a) => a.id === selectedAlgo) || ALL_ALGORITHM_OPTIONS[0];

  const filteredAlgos = ALL_ALGORITHM_OPTIONS.filter((a) => {
    if (algoCategoryFilter === 'DL') return a.category === 'Deep Learning';
    if (algoCategoryFilter === 'ML') return a.category === 'Machine Learning';
    return true;
  });

  return (
    <div className="w-full glass-card p-6 sm:p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Building className="w-6 h-6 text-blue-400" />
            AI, Deep Learning & Machine Learning Valuation Form
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Choose your predictive algorithm from 12 trained DL & ML models and enter property attributes.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline">
            Presets:
          </span>
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className="px-2.5 py-1 text-xs font-medium bg-white/5 hover:bg-blue-600/20 hover:border-blue-500/40 border border-white/10 rounded-lg text-slate-200 transition-all flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <span>{preset.icon}</span>
              <span>{preset.label}</span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* ================= ALGORITHM SELECTION BOX SUITE ================= */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/50 via-slate-900/90 to-indigo-950/50 border border-cyan-500/30 space-y-3.5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <BrainCircuit className="w-5 h-5 text-cyan-400" />
              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                  Select Prediction Algorithm (12 DL & ML Models)
                </label>
                <p className="text-[11px] text-slate-400">
                  Select any neural architecture or machine learning model to evaluate your property.
                </p>
              </div>
            </div>

            {/* Selection Dropdown Box */}
            <div className="w-full sm:w-80">
              <select
                value={selectedAlgo}
                onChange={(e) => handleSelectAlgorithm(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-900 border border-cyan-500/50 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-cyan-400 cursor-pointer shadow-inner"
              >
                <optgroup label="🧠 Deep Learning (DL) Architectures">
                  {ALL_ALGORITHM_OPTIONS.filter((a) => a.category === 'Deep Learning').map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.icon} {a.shortName} ({a.accuracy} R² • {a.badge})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="🌲 Machine Learning (ML) Models">
                  {ALL_ALGORITHM_OPTIONS.filter((a) => a.category === 'Machine Learning').map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.icon} {a.shortName} ({a.accuracy} R² • {a.type})
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>

          {/* Filter Category Filter Buttons */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">Filter:</span>
            <button
              type="button"
              onClick={() => setAlgoCategoryFilter('ALL')}
              className={`px-2.5 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                algoCategoryFilter === 'ALL' ? 'bg-cyan-500 text-slate-950 shadow' : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              All Models (12)
            </button>
            <button
              type="button"
              onClick={() => setAlgoCategoryFilter('DL')}
              className={`px-2.5 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                algoCategoryFilter === 'DL' ? 'bg-blue-600 text-white shadow' : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              🧠 Deep Learning (6)
            </button>
            <button
              type="button"
              onClick={() => setAlgoCategoryFilter('ML')}
              className={`px-2.5 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                algoCategoryFilter === 'ML' ? 'bg-emerald-600 text-white shadow' : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              🌲 Machine Learning (6)
            </button>
          </div>

          {/* Quick Selection Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
            {filteredAlgos.map((algo) => {
              const isSelected = selectedAlgo === algo.id;
              const isDL = algo.category === 'Deep Learning';
              return (
                <button
                  key={algo.id}
                  type="button"
                  onClick={() => handleSelectAlgorithm(algo.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-b from-cyan-500/20 to-blue-600/30 border-cyan-400 shadow-md shadow-cyan-500/20 scale-[1.03]'
                      : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.06] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-base">{algo.icon}</span>
                    <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded ${
                      isSelected ? 'bg-cyan-400 text-slate-950' : 'bg-white/10 text-slate-300'
                    }`}>
                      {algo.accuracy}
                    </span>
                  </div>
                  <div>
                    <p className={`text-[11px] font-bold truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                      {algo.shortName}
                    </p>
                    <span className={`text-[9px] font-semibold block truncate ${isDL ? 'text-cyan-400' : 'text-emerald-400'}`}>
                      {algo.category === 'Deep Learning' ? 'DL' : 'ML'} • {algo.badge}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Algorithm Details Callout */}
          <div className="p-3 rounded-xl bg-black/30 border border-white/5 text-[11px] text-slate-300 flex items-center gap-2.5">
            <span className="text-lg shrink-0">{currentAlgoObj.icon}</span>
            <div className="flex-1 leading-snug">
              <span className="font-bold text-cyan-300">{currentAlgoObj.name} ({currentAlgoObj.accuracy} R² • {currentAlgoObj.category}): </span>
              <span className="text-slate-300">{currentAlgoObj.desc}</span>
            </div>
          </div>
        </div>

        {/* Core Primary Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* 1. Property Area (Sq.Ft) */}
          <div className="space-y-2 bg-white/[0.02] p-4 rounded-xl border border-white/5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4 text-blue-400" />
                Super Built-Up Area
              </label>
              <span className="text-xs font-semibold text-blue-400 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                {formData.square_feet.toLocaleString()} sq.ft
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="500"
                max="6000"
                step="50"
                value={formData.square_feet}
                onChange={(e) => handleChange('square_feet', parseInt(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <input
                type="number"
                min="300"
                max="12000"
                value={formData.square_feet}
                onChange={(e) => handleChange('square_feet', parseInt(e.target.value) || 0)}
                className="w-24 px-2.5 py-1.5 bg-slate-900 border border-white/10 rounded-lg text-xs font-mono text-white text-right focus:outline-none focus:border-blue-500"
              />
            </div>
            {errors.square_feet && <p className="text-[11px] text-rose-400">{errors.square_feet}</p>}
          </div>

          {/* 2. Micro-Market Locality */}
          <div className="space-y-2 bg-white/[0.02] p-4 rounded-xl border border-white/5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Property Locality
              </label>
              <span className="text-[11px] font-semibold text-emerald-400">
                Avg ₹{selectedLocData.rate.toLocaleString()}/sq.ft
              </span>
            </div>
            <select
              value={formData.location}
              onChange={(e) => {
                const loc = e.target.value;
                const match = LOCATIONS_DATA.find((l) => l.name === loc);
                handleChange('location', loc);
                if (match) {
                  handleChange('distance_to_city', match.dist);
                }
              }}
              className="w-full px-3 py-2.5 bg-slate-900 border border-white/10 rounded-lg text-xs font-medium text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              {LOCATIONS_DATA.map((loc) => (
                <option key={loc.name} value={loc.name}>
                  {loc.name} ({loc.tier} • ₹{loc.rate}/sq.ft)
                </option>
              ))}
            </select>
            {errors.location && <p className="text-[11px] text-rose-400">{errors.location}</p>}
          </div>

          {/* 3. Bedrooms & Bathrooms Steppers */}
          <div className="space-y-2 bg-white/[0.02] p-4 rounded-xl border border-white/5">
            <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-indigo-400" />
              Bedrooms & Bathrooms
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* BHK */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-semibold">Bedrooms (BHK)</span>
                <div className="flex items-center border border-white/10 rounded-lg overflow-hidden bg-slate-900">
                  <button
                    type="button"
                    onClick={() => handleChange('bedrooms', Math.max(1, formData.bedrooms - 1))}
                    className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white font-bold text-xs cursor-pointer"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-xs text-white">
                    {formData.bedrooms} BHK
                  </span>
                  <button
                    type="button"
                    onClick={() => handleChange('bedrooms', Math.min(10, formData.bedrooms + 1))}
                    className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white font-bold text-xs cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Baths */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-semibold">Baths</span>
                <div className="flex items-center border border-white/10 rounded-lg overflow-hidden bg-slate-900">
                  <button
                    type="button"
                    onClick={() => handleChange('bathrooms', Math.max(1, formData.bathrooms - 1))}
                    className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white font-bold text-xs cursor-pointer"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-xs text-white">
                    {formData.bathrooms} Bath
                  </span>
                  <button
                    type="button"
                    onClick={() => handleChange('bathrooms', Math.min(10, formData.bathrooms + 1))}
                    className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white font-bold text-xs cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Property Age & Distance to Tech Hub */}
          <div className="space-y-2 bg-white/[0.02] p-4 rounded-xl border border-white/5">
            <div className="grid grid-cols-2 gap-3">
              {/* Age */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" />
                    Property Age
                  </span>
                  <span className="text-[10px] font-mono text-amber-400">{formData.property_age} yrs</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="1"
                  value={formData.property_age}
                  onChange={(e) => handleChange('property_age', parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* Distance */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                    <Compass className="w-3 h-3 text-cyan-400" />
                    Distance to Hub
                  </span>
                  <span className="text-[10px] font-mono text-cyan-400">{formData.distance_to_city} km</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="35"
                  step="0.5"
                  value={formData.distance_to_city}
                  onChange={(e) => handleChange('distance_to_city', parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Toggle Advanced Specifications Accordion */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 cursor-pointer py-1"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{showAdvanced ? 'Hide Advanced Specifications' : 'Show Advanced Specifications (Furnishing, Floors, Vastu, Amenities)'}</span>
            {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Advanced Inputs Drawer */}
        {showAdvanced && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 animate-in fade-in duration-200">
            
            {/* Furnishing */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Furnishing State</label>
              <select
                value={formData.furnishing_status}
                onChange={(e) => handleChange('furnishing_status', e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Unfurnished">Unfurnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Fully Furnished">Fully Furnished</option>
              </select>
            </div>

            {/* Parking */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Covered Parking</label>
              <select
                value={formData.parking_spaces}
                onChange={(e) => handleChange('parking_spaces', parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value={0}>0 Spaces</option>
                <option value={1}>1 Space</option>
                <option value={2}>2 Spaces</option>
                <option value={3}>3+ Spaces</option>
              </select>
            </div>

            {/* Amenities Score */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-slate-300">Amenities Luxury (1-10)</label>
                <span className="text-xs font-bold text-cyan-400">{formData.amenities_score}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={formData.amenities_score}
                onChange={(e) => handleChange('amenities_score', parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Facing / Vastu */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Facing / Orientation</label>
              <select
                value={formData.facing}
                onChange={(e) => handleChange('facing', e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="East">East (Vastu Preferred)</option>
                <option value="North">North (Vastu Preferred)</option>
                <option value="West">West</option>
                <option value="South">South</option>
              </select>
            </div>

            {/* Floor Level */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Floor Level / Total</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={formData.floor_level}
                  onChange={(e) => handleChange('floor_level', parseInt(e.target.value) || 1)}
                  className="w-1/2 px-2.5 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs text-white"
                  placeholder="Floor"
                />
                <span className="text-slate-500">/</span>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={formData.total_floors}
                  onChange={(e) => handleChange('total_floors', parseInt(e.target.value) || 1)}
                  className="w-1/2 px-2.5 py-2 bg-slate-900 border border-white/10 rounded-lg text-xs text-white"
                  placeholder="Total"
                />
              </div>
            </div>

            {/* Gated Community */}
            <div className="space-y-1.5 flex flex-col justify-end">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer p-2 rounded-lg bg-slate-900 border border-white/10">
                <input
                  type="checkbox"
                  checked={formData.gated_community === 1}
                  onChange={(e) => handleChange('gated_community', e.target.checked ? 1 : 0)}
                  className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                />
                <span>Gated Community & 24/7 Security</span>
              </label>
            </div>
          </div>
        )}

        {/* Submit Action Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-xl shadow-blue-500/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
        >
          {isLoading ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-cyan-300" />
              <span>Predict House Price with {currentAlgoObj.shortName} ({currentAlgoObj.category})</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
