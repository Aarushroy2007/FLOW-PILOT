import React, { useState } from "react";
import {
  Activity,
  CheckCircle2,
  Clock,
  ShieldAlert,
  XCircle,
  Filter,
  Search,
  RefreshCw,
  Bot,
} from "lucide-react";
import { ActivityLogItem } from "../types";

interface ActivityPageProps {
  logs: ActivityLogItem[];
}

export const ActivityPage: React.FC<ActivityPageProps> = ({ logs }) => {
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredLogs = logs.filter((log) => {
    const matchesStatus =
      filterStatus === "All" ||
      (filterStatus === "Running" && log.status === "Running") ||
      (filterStatus === "Completed" && log.status === "Completed") ||
      (filterStatus === "Needs Approval" && log.status === "Needs Approval") ||
      (filterStatus === "Failed" && log.status === "Failed");

    const matchesSearch =
      log.workflowName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.agentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-600/15 text-amber-300 border border-amber-600/30">
              Audit Stream
            </span>
            <span className="text-xs text-stone-400 font-mono">Real-Time</span>
          </div>
          <h1 className="text-2xl font-extrabold text-amber-50 mt-1">
            Activity & Execution Logs
          </h1>
          <p className="text-xs text-stone-400 mt-1">
            Granular step-by-step logs of multi-partner workflow executions and safety checks
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          {["All", "Running", "Completed", "Needs Approval", "Failed"].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  filterStatus === status
                    ? "bg-gradient-to-r from-amber-600 to-orange-600 text-amber-50 shadow-md shadow-amber-900/30"
                    : "bg-[#1c130d] text-stone-400 border border-[#38261b] hover:text-amber-200"
                }`}
              >
                {status}
              </button>
            )
          )}
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Filter logs by workflow name, helping partner, or action..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-[#1c130d]/80 border border-[#38261b] rounded-2xl text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
        />
      </div>

        {/* Logs Table / Stream List */}
        <div className="p-6 rounded-2xl glass-card bg-[#1a120c]/80 border border-[#38261b] backdrop-blur-xl space-y-3 relative overflow-hidden">
          {/* Timeline Vertical Accent */}
          <div className="absolute left-10 top-8 bottom-8 w-[1px] bg-gradient-to-b from-amber-600/30 via-orange-600/20 to-emerald-500/10 hidden md:block" />

          {filteredLogs.length === 0 ? (
            <p className="text-xs text-stone-500 py-8 text-center">
              No logs matched the selected filter criteria.
            </p>
          ) : (
            filteredLogs.map((log) => {
              return (
                <div
                  key={log.id}
                  className="p-4 rounded-xl bg-[#140e0a] border border-[#38261b] hover:border-amber-600/40 hover:shadow-lg transition-all flex flex-wrap items-center justify-between gap-4 font-mono text-xs relative group"
                >
                  {/* Time & Agent */}
                  <div className="flex items-center gap-4 min-w-[240px]">
                    <span className="text-stone-500 font-bold">{log.timestamp}</span>

                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-amber-950/80 text-amber-300 border border-amber-800/80 shadow-sm">
                        <Bot className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-bold text-amber-100 group-hover:text-amber-300 transition-colors">
                        {log.agentName}
                      </span>
                    </div>
                  </div>

                  {/* Action & Details */}
                  <div className="flex-1 min-w-[280px]">
                    <p className="text-amber-100 font-semibold">{log.action}</p>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      {log.details} • <span className="text-amber-300/80 font-medium">{log.workflowName}</span>
                    </p>
                  </div>

                  {/* Status Indicator Tag */}
                  <div className="shrink-0 flex items-center gap-2">
                    {log.durationMs ? (
                      <span className="text-[10px] text-stone-500 font-mono">
                        {log.durationMs}ms
                      </span>
                    ) : null}

                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 border shadow-sm ${
                        log.status === "Completed"
                          ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                          : log.status === "Running"
                          ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                          : log.status === "Needs Approval"
                          ? "bg-amber-600/20 text-amber-300 border-amber-600/40"
                          : "bg-rose-500/15 text-rose-300 border-rose-500/30"
                      }`}
                    >
                      {log.status === "Completed" && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      )}
                      {log.status === "Running" && (
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shadow-sm shadow-amber-400" />
                      )}
                      {log.status === "Needs Approval" && (
                        <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                      )}
                      {log.status === "Failed" && (
                        <XCircle className="w-3.5 h-3.5 text-rose-400" />
                      )}
                      <span>{log.status}</span>
                    </span>
                  </div>
                </div>
            );
          })
        )}
      </div>
    </div>
  );
};
