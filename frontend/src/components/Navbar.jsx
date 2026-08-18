import React, { useState } from 'react';
import { 
  Building2, 
  BrainCircuit, 
  LayoutDashboard, 
  History, 
  Cpu, 
  Bot, 
  ShieldCheck, 
  User, 
  LogOut, 
  LogIn, 
  UserPlus, 
  Sun, 
  Moon, 
  Menu, 
  X,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ activePage, setActivePage }) {
  const { user, isAuthenticated, logout, demoLogin } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isDemoLoading, setIsDemoLoading] = useState(false);

  const handleNav = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onDemoClick = async () => {
    try {
      setIsDemoLoading(true);
      await demoLogin();
      setActivePage('predict');
    } catch (e) {
      console.error(e);
    } finally {
      setIsDemoLoading(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0b0f19]/85 backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div 
            onClick={() => handleNav('landing')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300">
              <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  Prophet<span className="text-blue-400">AI</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-md">
                  ANN
                </span>
              </div>
              <span className="text-[10px] tracking-wider text-slate-400 font-medium uppercase">
                Real Estate Intelligence
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => handleNav('landing')}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
                activePage === 'landing'
                  ? 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNav('predict')}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activePage === 'predict'
                  ? 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Predict
            </button>
            <button
              onClick={() => handleNav('dashboard')}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activePage === 'dashboard'
                  ? 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>
            <button
              onClick={() => handleNav('history')}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activePage === 'history'
                  ? 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <History className="w-4 h-4" />
              My Predictions
            </button>
            <button
              onClick={() => handleNav('model')}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activePage === 'model'
                  ? 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Cpu className="w-4 h-4" />
              About Model
            </button>
            <button
              onClick={() => handleNav('assistant')}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${
                activePage === 'assistant'
                  ? 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Bot className="w-4 h-4 text-emerald-400" />
              AI Assistant
            </button>
          </nav>

          {/* Right Action Icons & Auth Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Theme Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 border border-white/5 transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-slate-200 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white">
                    {user?.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                  <span className="max-w-[120px] truncate">{user?.name || 'My Account'}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-[#111827] border border-white/10 shadow-2xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-2 border-b border-white/5">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-white truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => handleNav('profile')}
                      className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-blue-400" />
                      Account Profile
                    </button>
                    <button
                      onClick={() => handleNav('admin')}
                      className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-purple-400" />
                      Admin & Monitoring
                    </button>
                    <div className="border-t border-white/5 my-1" />
                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                        setActivePage('landing');
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={onDemoClick}
                  disabled={isDemoLoading}
                  className="px-3 py-1.5 text-xs font-semibold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isDemoLoading ? 'Loading...' : 'Demo Account'}
                </button>
                <button
                  onClick={() => handleNav('login')}
                  className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>
                <button
                  onClick={() => handleNav('register')}
                  className="px-3.5 py-1.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-lg shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#0b0f19] px-4 pt-2 pb-6 space-y-2">
          <button
            onClick={() => handleNav('landing')}
            className="w-full text-left px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 rounded-lg"
          >
            Home
          </button>
          <button
            onClick={() => handleNav('predict')}
            className="w-full text-left px-3 py-2 text-base font-medium text-blue-400 hover:bg-blue-500/10 rounded-lg flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            AI Predictor
          </button>
          <button
            onClick={() => handleNav('dashboard')}
            className="w-full text-left px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 rounded-lg flex items-center gap-2"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => handleNav('history')}
            className="w-full text-left px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 rounded-lg flex items-center gap-2"
          >
            <History className="w-4 h-4" />
            My Predictions
          </button>
          <button
            onClick={() => handleNav('model')}
            className="w-full text-left px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 rounded-lg flex items-center gap-2"
          >
            <Cpu className="w-4 h-4" />
            About Model
          </button>
          <button
            onClick={() => handleNav('assistant')}
            className="w-full text-left px-3 py-2 text-base font-medium text-emerald-400 hover:bg-emerald-500/10 rounded-lg flex items-center gap-2"
          >
            <Bot className="w-4 h-4" />
            AI Property Assistant
          </button>
          
          <div className="border-t border-white/10 pt-3 space-y-2">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => handleNav('profile')}
                  className="w-full text-left px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 rounded-lg flex items-center gap-2"
                >
                  <User className="w-4 h-4 text-blue-400" />
                  Account ({user?.name})
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                    setActivePage('landing');
                  }}
                  className="w-full text-left px-3 py-2 text-base font-medium text-red-400 hover:bg-red-500/10 rounded-lg flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={onDemoClick}
                  className="w-full py-2.5 text-center text-sm font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded-lg"
                >
                  1-Click Demo Login
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleNav('login')}
                    className="py-2 text-center text-sm font-medium text-slate-200 bg-white/5 rounded-lg"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleNav('register')}
                    className="py-2 text-center text-sm font-semibold text-white bg-blue-600 rounded-lg"
                  >
                    Register
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
