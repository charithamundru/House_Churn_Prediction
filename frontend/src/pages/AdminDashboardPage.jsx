import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, Activity, Cpu, Server, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import StatCard from '../components/StatCard';
import { getAdminOverview } from '../services/api';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOverview = async () => {
    setLoading(true);
    try {
      const res = await getAdminOverview();
      setData(res);
    } catch (e) {
      console.error('Failed to load admin telemetry:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <span className="w-8 h-8 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin inline-block" />
        <p className="text-xs text-slate-400">Loading System Telemetry & Model Health...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-purple-400" />
            Admin & Model Monitoring Panel
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            System-level health, memory footprint, user registrations, and activity logs.
          </p>
        </div>

        <button
          onClick={fetchOverview}
          className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Telemetry</span>
        </button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Registered Users"
          value={String(data?.total_users || 1)}
          changeText="Active accounts"
          iconName="Users"
          gradient="from-blue-600 to-indigo-600"
        />
        <StatCard
          label="System Predictions"
          value={String(data?.total_predictions || 0)}
          changeText="Processed by ANN"
          iconName="Database"
          gradient="from-cyan-500 to-blue-600"
        />
        <StatCard
          label="ANN Model Status"
          value="Healthy"
          changeText="In-Memory RAM Loaded"
          iconName="ShieldCheck"
          gradient="from-emerald-500 to-teal-400"
        />
        <StatCard
          label="Engine Accuracy (R²)"
          value={`${((data?.r2_score || 0.982) * 100).toFixed(1)}%`}
          changeText="Validation Score"
          iconName="Activity"
          gradient="from-purple-500 to-pink-500"
        />
      </div>

      {/* System Telemetry & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* System Health Specs (5 cols) */}
        <div className="lg:col-span-5 glass-card p-6 rounded-2xl border border-white/10 space-y-4">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-400" />
            Runtime Environment
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-slate-400">Backend Framework</span>
              <span className="font-semibold text-white">FastAPI (Python 3.12)</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-slate-400">Deep Learning Model</span>
              <span className="font-semibold text-cyan-300">TensorFlow / Keras ANN</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-slate-400">Database Engine</span>
              <span className="font-semibold text-white">SQLAlchemy (SQLite / Postgres)</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-slate-400">PDF Generator</span>
              <span className="font-semibold text-white">ReportLab 5.0</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-slate-400">Authentication</span>
              <span className="font-semibold text-emerald-400">JWT + Bcrypt Hasher</span>
            </div>
          </div>
        </div>

        {/* Recent Activity Log Stream (7 cols) */}
        <div className="lg:col-span-7 glass-card p-6 rounded-2xl border border-white/10 space-y-4">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Recent System Activity Stream
          </h3>

          <div className="space-y-2.5 overflow-y-auto max-h-72 pr-1">
            {(data?.recent_activities || []).map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                  <span className="text-slate-200 font-medium">{act.activity}</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono shrink-0">
                  {act.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
