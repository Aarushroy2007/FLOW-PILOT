import React, { useState, useEffect } from "react";
import {
  Settings,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Download,
  Building2,
  Key,
  Database,
  RefreshCw,
  Sparkles,
} from "lucide-react";

interface SettingsPageProps {
  onExportZip: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onExportZip }) => {
  const [healthInfo, setHealthInfo] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkHealth = async () => {
    setIsChecking(true);
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      setHealthInfo(data);
    } catch {
      setHealthInfo({ status: "error", geminiConfigured: false });
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-purple-300 border border-slate-700">
            System Preferences
          </span>
          <span className="text-xs text-slate-400 font-mono">FlowPilot v2.4</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white mt-1">
          Settings & Workspace Configuration
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage backend server connections, AI engine status, and export app bundle
        </p>
      </div>

      {/* 1. AI Engine Server Status */}
      <div className="p-6 rounded-2xl glass-card backdrop-blur-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">
                Server-Side AI Engine
              </h3>
              <p className="text-xs text-slate-400">
                Executes multi-agent LLM reasoning securely via server API endpoints
              </p>
            </div>
          </div>

          <button
            onClick={checkHealth}
            disabled={isChecking}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isChecking ? "animate-spin" : ""}`} />
          </button>
        </div>

        {healthInfo && (
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              {healthInfo.geminiConfigured ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-400" />
              )}
              <div>
                <p className="font-semibold text-slate-200">
                  {healthInfo.geminiConfigured
                    ? "AI API Engine Active in Environment"
                    : "Simulated Fallback Mode Active"}
                </p>
                <p className="text-[11px] text-slate-400">
                  Engine: standard-agent-v1 • Service: {healthInfo.service || "FlowPilot Engine"}
                </p>
              </div>
            </div>

            <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-slate-900 text-slate-400">
              {healthInfo.timestamp || "Active"}
            </span>
          </div>
        )}
      </div>

      {/* 2. Workspace & Export Code Bundle */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">
              Export Project Code Bundle
            </h3>
            <p className="text-xs text-slate-400">
              Download complete FlowPilot React + Express + Tailwind project bundle
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          FlowPilot is built with React 19, TypeScript, Tailwind CSS, Framer Motion, Recharts, React Flow, and Express. You can export the codebase directly for local deployment or GitHub hosting.
        </p>

        <button
          onClick={onExportZip}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export FlowPilot Source ZIP</span>
        </button>
      </div>
    </div>
  );
};
