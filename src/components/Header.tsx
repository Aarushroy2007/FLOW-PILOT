import React from "react";
import { Play, Sparkles, Cpu, Download, Search } from "lucide-react";

interface HeaderProps {
  onRunDemo: () => void;
  onExportZip: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onRunDemo,
  onExportZip,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <header className="px-8 py-5 border-b border-white/10 bg-black/50 backdrop-blur-3xl sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 shadow-xl">
      {/* Welcome Title */}
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Good evening, Aarush 👋
          </h1>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400" />
            Live Automation
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Your business operations are running automatically with multi-agent intelligence.
        </p>
      </div>

      {/* Quick Search & Actions */}
      <div className="flex items-center gap-3">
        {/* Search Input */}
        <div className="relative hidden md:block group">
          <Search className="w-4 h-4 text-slate-400 group-focus-within:text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors" />
          <input
            type="text"
            placeholder="Search workflows, partners..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 pl-10 pr-4 py-2 bg-black/50 border border-white/12 rounded-2xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-400/20 transition-all backdrop-blur-xl shadow-inner"
          />
        </div>

        {/* AI Engine Status Pill */}
        <div className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-200 backdrop-blur-xl shadow-sm">
          <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-semibold text-slate-100">Autonomous AI Engine</span>
        </div>

        {/* Export Project Zip Button */}
        <button
          id="export-zip-btn"
          onClick={onExportZip}
          title="Export Project Zip Package"
          className="px-3.5 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs font-medium text-slate-200 flex items-center gap-2 transition-all cursor-pointer shadow-sm backdrop-blur-xl"
        >
          <Download className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Export ZIP</span>
        </button>

        {/* Primary Action: Run Demo Workflow */}
        <button
          id="run-demo-workflow-btn"
          onClick={onRunDemo}
          className="relative group px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-xs tracking-wide shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center gap-2 cursor-pointer overflow-hidden border-t border-white/30 border-l border-white/20"
        >
          {/* Animated Shimmer Line */}
          <span className="absolute -inset-full top-0 block w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 group-hover:animate-shimmer" />
          <Play className="w-3.5 h-3.5 fill-current text-white animate-pulse" />
          <span className="relative z-10 flex items-center gap-1.5">
            Run Demo Workflow
            <Sparkles className="w-3.5 h-3.5 text-cyan-200 animate-spin" style={{ animationDuration: '4s' }} />
          </span>
        </button>
      </div>
    </header>
  );
};
