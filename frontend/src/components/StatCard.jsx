import React from 'react';
import { 
  Activity, 
  TrendingUp, 
  Award, 
  ShieldCheck, 
  Building, 
  Clock, 
  Users, 
  Database 
} from 'lucide-react';

const ICON_MAP = {
  Activity,
  TrendingUp,
  Award,
  ShieldCheck,
  Building,
  Clock,
  Users,
  Database
};

export default function StatCard({ label, value, changeText, iconName, gradient = 'from-blue-600 to-cyan-500' }) {
  const IconComponent = ICON_MAP[iconName] || Activity;

  return (
    <div className="glass-card p-5 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all duration-300 relative overflow-hidden group">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full pointer-events-none" />

      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </span>
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${gradient} p-0.5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
          <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
            <IconComponent className="w-4 h-4 text-cyan-400" />
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {value}
        </h3>
        {changeText && (
          <p className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
            <span>●</span> {changeText}
          </p>
        )}
      </div>
    </div>
  );
}
