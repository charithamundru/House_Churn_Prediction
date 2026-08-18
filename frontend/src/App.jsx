import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIAssistantDrawer from './components/AIAssistantDrawer';

// Pages
import LandingPage from './pages/LandingPage';
import PredictPage from './pages/PredictPage';
import DashboardPage from './pages/DashboardPage';
import HistoryPage from './pages/HistoryPage';
import ModelPerformancePage from './pages/ModelPerformancePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboardPage from './pages/AdminDashboardPage';

import { Bot, Sparkles } from 'lucide-react';

function AppContent() {
  const [activePage, setActivePage] = useState('landing');
  const [activePropertyContext, setActivePropertyContext] = useState(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [predictInitialValues, setPredictInitialValues] = useState(null);

  const handleOpenAssistantWithContext = (propertyContext) => {
    setActivePropertyContext(propertyContext);
    setIsAssistantOpen(true);
  };

  const handleQuickPredictFromLanding = (quickData) => {
    setPredictInitialValues(quickData);
    setActivePage('predict');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActivePage = () => {
    switch (activePage) {
      case 'landing':
        return (
          <LandingPage
            setActivePage={setActivePage}
            onQuickPredict={handleQuickPredictFromLanding}
          />
        );
      case 'predict':
        return (
          <PredictPage
            initialProperty={predictInitialValues}
            onOpenAssistantWithContext={handleOpenAssistantWithContext}
            setActivePage={setActivePage}
          />
        );
      case 'dashboard':
        return (
          <DashboardPage
            setActivePage={setActivePage}
            onOpenPropertyInPredictor={(prop) => {
              setPredictInitialValues(prop);
              setActivePage('predict');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'history':
        return (
          <HistoryPage
            setActivePage={setActivePage}
            onOpenPropertyInPredictor={(prop) => {
              setPredictInitialValues(prop);
              setActivePage('predict');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'model':
        return (
          <ModelPerformancePage />
        );
      case 'assistant':
        return (
          <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
            <div className="glass-card p-8 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20">
                  <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                    <Bot className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Property AI Assistant</h1>
                  <p className="text-xs text-slate-400">Ask any real estate, valuation, or investment questions</p>
                </div>
              </div>
              <p className="text-sm text-slate-300 mb-6">
                Our conversational assistant uses your active valuation data combined with market domain expertise to explain pricing, propose renovation scenarios, and answer property inquiries.
              </p>
              <button
                onClick={() => setIsAssistantOpen(true)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm shadow-xl flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Open Assistant Drawer</span>
              </button>
            </div>
          </div>
        );
      case 'login':
        return <LoginPage setActivePage={setActivePage} />;
      case 'register':
        return <RegisterPage setActivePage={setActivePage} />;
      case 'profile':
        return <ProfilePage setActivePage={setActivePage} />;
      case 'admin':
        return <AdminDashboardPage />;
      default:
        return (
          <LandingPage
            setActivePage={setActivePage}
            onQuickPredict={handleQuickPredictFromLanding}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-[#f8fafc] selection:bg-blue-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Page Viewport */}
      <main className="flex-1">
        {renderActivePage()}
      </main>

      {/* Floating Property AI Assistant Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="relative group p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-2xl shadow-blue-500/30 hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5 cursor-pointer border border-white/20"
          aria-label="Open AI Assistant"
        >
          <Bot className="w-5 h-5 text-cyan-200 group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline font-bold text-xs tracking-wide">
            Property AI Assistant
          </span>
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0b0f19] animate-ping" />
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0b0f19]" />
        </button>
      </div>

      {/* Slide-over Property AI Assistant Drawer */}
      <AIAssistantDrawer
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        activePropertyContext={activePropertyContext}
        onTriggerWhatIf={() => {
          setActivePage('predict');
        }}
      />

      {/* Comprehensive Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
