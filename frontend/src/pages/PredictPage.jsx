import React, { useState, useRef } from 'react';
import { 
  Building, 
  Sparkles, 
  ArrowLeft, 
  Sliders, 
  Bot, 
  Share2, 
  FileText, 
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import PredictionForm from '../components/PredictionForm';
import LoadingAnimation from '../components/LoadingAnimation';
import ResultCard from '../components/ResultCard';
import ExplainabilityView from '../components/ExplainabilityView';
import WhatIfSimulator from '../components/WhatIfSimulator';
import ShareModal from '../components/ShareModal';
import { predictHousePrice, downloadDirectReport } from '../services/api';

export default function PredictPage({
  initialProperty = null,
  onOpenAssistantWithContext,
  setActivePage
}) {
  const [activeProperty, setActiveProperty] = useState(initialProperty);
  const [predictionResult, setPredictionResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const [showSimulator, setShowSimulator] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const resultRef = useRef(null);

  const handlePredict = async (propertyData) => {
    setActiveProperty(propertyData);
    setIsLoading(true);
    setShowAnimation(true);
    setErrorMsg(null);

    try {
      const result = await predictHousePrice(propertyData);
      setPredictionResult(result);
    } catch (err) {
      console.error('Prediction API error:', err);
      setErrorMsg(
        err.response?.data?.detail || 
        'An error occurred while generating your ANN prediction. Please check your inputs and try again.'
      );
      setShowAnimation(false);
      setIsLoading(false);
    }
  };

  const handleAnimationComplete = () => {
    setShowAnimation(false);
    setIsLoading(false);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleDownloadPdf = async () => {
    if (!activeProperty) return;
    setIsDownloadingPdf(true);
    try {
      await downloadDirectReport(activeProperty);
    } catch (err) {
      console.error('PDF download error:', err);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Top Banner Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            AI House Price Predictor
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Predict your property's estimated market value using Artificial Intelligence and Neural Networks.
          </p>
        </div>

        {predictionResult && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setPredictionResult(null);
                setShowSimulator(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              New Prediction
            </button>
          </div>
        )}
      </div>

      {/* Error Callout */}
      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form / Loading State */}
        <div className={`${predictionResult ? 'lg:col-span-6' : 'lg:col-span-12'} transition-all duration-300`}>
          {showAnimation ? (
            <LoadingAnimation onComplete={handleAnimationComplete} />
          ) : (
            <PredictionForm
              onSubmit={handlePredict}
              initialValues={activeProperty}
              isLoading={isLoading}
            />
          )}
        </div>

        {/* Right Column: Result Card & Quick Actions (shown when predictionResult exists) */}
        {predictionResult && !showAnimation && (
          <div ref={resultRef} className="lg:col-span-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            
            {/* Primary Valuation Result Card */}
            <ResultCard
              result={predictionResult}
              onOpenWhatIf={() => setShowSimulator(!showSimulator)}
              onOpenAssistant={() => onOpenAssistantWithContext && onOpenAssistantWithContext(predictionResult)}
              onOpenShare={() => setShowShareModal(true)}
              onDownloadReport={handleDownloadPdf}
              isDownloading={isDownloadingPdf}
            />

            {/* Explainable AI Factor Breakdown */}
            <ExplainabilityView
              influencers={predictionResult.influencers}
              basePriceFormatted={predictionResult.formatted_price}
            />
          </div>
        )}
      </div>

      {/* What-If Simulator Section (if toggled or requested) */}
      {showSimulator && predictionResult && activeProperty && (
        <div className="pt-6 animate-in fade-in duration-300">
          <WhatIfSimulator
            baseProperty={activeProperty}
            baseResult={predictionResult}
          />
        </div>
      )}

      {/* Share Modal Dialog */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        result={predictionResult}
      />
    </div>
  );
}
