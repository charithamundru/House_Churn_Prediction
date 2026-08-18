import React, { useState, useEffect } from 'react';
import { BrainCircuit, Database, Cpu, Sparkles, CheckCircle2, LineChart } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Collecting property data & micro-market attributes', icon: Database },
  { id: 2, label: 'Executing StandardScaler & One-Hot categorical pipeline', icon: Cpu },
  { id: 3, label: 'Running 128-neuron deep Artificial Neural Network', icon: BrainCircuit },
  { id: 4, label: 'Calculating permutation feature attribution & confidence intervals', icon: LineChart },
  { id: 5, label: 'Synthesizing natural language valuation insights', icon: Sparkles },
];

export default function LoadingAnimation({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < STEPS.length) {
          return prev + 1;
        } else {
          clearInterval(interval);
          if (onComplete) {
            setTimeout(onComplete, 300);
          }
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="w-full glass-card p-8 rounded-2xl border border-blue-500/30 shadow-2xl relative overflow-hidden bg-gradient-to-b from-[#0e172a] to-[#0b0f19] text-center">
      {/* Scanning Laser Beam Effect */}
      <div className="animate-scan" />

      {/* Pulsing AI Brain Core */}
      <div className="relative mx-auto w-20 h-20 mb-6 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping" />
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-xl shadow-blue-500/30">
          <div className="w-full h-full bg-[#0b0f19] rounded-[14px] flex items-center justify-center">
            <BrainCircuit className="w-8 h-8 text-cyan-400 animate-pulse" />
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-white tracking-tight">
        AI is Analyzing Your Property...
      </h3>
      <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
        Evaluating 14 input dimensions through our pre-trained Keras Deep Neural Network.
      </p>

      {/* Progress Steps List */}
      <div className="mt-8 space-y-3 max-w-md mx-auto text-left">
        {STEPS.map((step) => {
          const Icon = step.icon;
          const isDone = currentStep > step.id;
          const isCurrent = currentStep === step.id;

          return (
            <div
              key={step.id}
              className={`flex items-center gap-3 p-2.5 rounded-xl transition-all duration-300 ${
                isCurrent
                  ? 'bg-blue-500/15 border border-blue-500/30 text-white translate-x-1'
                  : isDone
                  ? 'text-slate-400 bg-white/[0.02]'
                  : 'text-slate-600 opacity-40'
              }`}
            >
              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : isCurrent ? (
                  <span className="w-5 h-5 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin block" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>
              <span className={`text-xs font-medium ${isCurrent ? 'font-semibold text-cyan-300' : ''}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Overall Linear Progress Bar */}
      <div className="mt-6 max-w-md mx-auto">
        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 transition-all duration-300"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-mono">
          <span>Layer Feed-Forward</span>
          <span>{Math.round((currentStep / STEPS.length) * 100)}%</span>
        </div>
      </div>
    </div>
  );
}
