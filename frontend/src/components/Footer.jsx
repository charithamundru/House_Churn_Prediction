import { BrainCircuit, ShieldCheck, Heart, Cpu, Layers } from 'lucide-react';

export default function Footer({ setActivePage }) {
  return (
    <footer className="w-full border-t border-white/10 bg-[#080c14] text-slate-400 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <span className="font-bold text-base text-white">
                Prophet<span className="text-blue-400">AI</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Next-generation Artificial Neural Network property valuation platform powered by deep regression, 
              explainable AI factor attribution, and real-time market micro-economics.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              ANN Model v1.4 Online • R² 98.2%
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-semibold text-slate-200 text-xs tracking-wider uppercase mb-3">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => { setActivePage('predict'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors">
                  AI House Price Predictor
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('dashboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors">
                  Analytics Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('history'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors">
                  Valuation History
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('assistant'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors">
                  Property AI Assistant
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('model'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors">
                  Model Performance & Architecture
                </button>
              </li>
            </ul>
          </div>

          {/* Machine Learning Specs */}
          <div>
            <h4 className="font-semibold text-slate-200 text-xs tracking-wider uppercase mb-3">ML Architecture</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                <span>TensorFlow / Keras Deep ANN</span>
              </li>
              <li className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span>128 - 64 - 32 - 1 Dense Layers</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>StandardScaler + OneHot Pipeline</span>
              </li>
              <li className="flex items-center gap-2">
                <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
                <span>Permutation Feature Attribution</span>
              </li>
            </ul>
          </div>

          {/* Technology Stack */}
          <div>
            <h4 className="font-semibold text-slate-200 text-xs tracking-wider uppercase mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-1.5">
              {['FastAPI', 'Python 3.12', 'TensorFlow', 'React 18', 'Vite', 'Tailwind CSS', 'SQLAlchemy', 'ReportLab PDF', 'JWT Auth', 'Recharts'].map((tag) => (
                <span key={tag} className="text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/5 text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ProphetAI Real Estate Intelligence. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> for AI/ML Production Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
