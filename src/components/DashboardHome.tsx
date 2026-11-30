import React from "react";
import {
  GitFork,
  Bot,
  UserCheck,
  Clock,
  ArrowUpRight,
  Play,
  Pause,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Zap,
} from "lucide-react";
import { WorkflowItem } from "../types";

interface DashboardHomeProps {
  workflows: WorkflowItem[];
  onSelectWorkflow: (workflowId: string) => void;
  onOpenBuilder: () => void;
  onOpenApprovals: () => void;
  onOpenAgents: () => void;
  pendingApprovalsCount: number;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  workflows,
  onSelectWorkflow,
  onOpenBuilder,
  onOpenApprovals,
  onOpenAgents,
  pendingApprovalsCount,
}) => {
  const summaryMetrics = [
    {
      title: "Active Workflows",
      value: "8",
      change: "+2 this week",
      icon: GitFork,
      color: "from-white/10 via-white/5 to-transparent border-white/20 text-cyan-300 shadow-cyan-950/20",
      iconBg: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30 shadow-cyan-500/20",
    },
    {
      title: "Tasks Automated",
      value: "1,284",
      change: "+34% this month",
      icon: Bot,
      color: "from-white/10 via-white/5 to-transparent border-white/20 text-purple-300 shadow-purple-950/20",
      iconBg: "bg-purple-500/15 text-purple-300 border-purple-500/30 shadow-purple-500/20",
    },
    {
      title: "Human Approvals",
      value: `${pendingApprovalsCount || 17}`,
      change: "Pending Decision",
      icon: UserCheck,
      color: "from-white/10 via-white/5 to-transparent border-white/20 text-amber-300 shadow-amber-950/20",
      iconBg: "bg-amber-500/15 text-amber-300 border-amber-500/30 shadow-amber-500/20",
      actionable: true,
    },
    {
      title: "Time Saved",
      value: "42.5 hrs",
      change: "Avg 12 min/task",
      icon: Clock,
      color: "from-white/10 via-white/5 to-transparent border-white/20 text-emerald-300 shadow-emerald-950/20",
      iconBg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 shadow-emerald-500/20",
    },
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* 1. Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {summaryMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              onClick={() => {
                if (metric.actionable) onOpenApprovals();
              }}
              className={`p-5 rounded-3xl glass-card bg-gradient-to-br ${metric.color} backdrop-blur-2xl transition-all duration-300 relative overflow-hidden group hover:-translate-y-1 shadow-2xl ${
                metric.actionable ? "cursor-pointer" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">
                  {metric.title}
                </span>
                <div className={`p-2.5 rounded-2xl border ${metric.iconBg} group-hover:scale-110 transition-transform shadow-lg backdrop-blur-md`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-extrabold text-white tracking-tight">
                  {metric.value}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">{metric.change}</span>
                  {metric.actionable && (
                    <span className="text-amber-300 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Review <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Active Automations Section */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              Active Automations
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Live multi-partner workflows executing end-to-end business logic
            </p>
          </div>
          <button
            id="create-workflow-btn"
            onClick={onOpenBuilder}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs transition-all flex items-center gap-2 shadow-xl shadow-indigo-600/30 border-t border-white/30 border-l border-white/20 cursor-pointer hover:scale-[1.02]"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
            + New Workflow
          </button>
        </div>

        {/* Workflow Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {workflows.map((wf) => {
            const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
              Support: {
                bg: "bg-cyan-500/15",
                text: "text-cyan-300",
                border: "border-cyan-500/30",
              },
              Finance: {
                bg: "bg-indigo-500/15",
                text: "text-indigo-300",
                border: "border-indigo-500/30",
              },
              HR: {
                bg: "bg-purple-500/15",
                text: "text-purple-300",
                border: "border-purple-500/30",
              },
              Operations: {
                bg: "bg-amber-500/15",
                text: "text-amber-300",
                border: "border-amber-500/30",
              },
            };
            const catStyle = categoryColors[wf.category] || categoryColors.Support;

            return (
              <div
                key={wf.id}
                className="p-6 rounded-3xl glass-card backdrop-blur-2xl shadow-2xl transition-all duration-300 group flex flex-col justify-between hover:border-white/30 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${catStyle.bg} ${catStyle.text} border ${catStyle.border} backdrop-blur-md`}>
                        {wf.category}
                      </span>
                      <h3 className="text-lg font-extrabold text-white group-hover:text-cyan-300 transition-colors mt-1">
                        {wf.name}
                      </h3>
                    </div>
                  {/* Status Badge */}
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1.5 shrink-0 shadow-sm backdrop-blur-md ${
                      wf.status === "Running"
                        ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 shadow-emerald-500/10"
                        : "bg-amber-500/15 text-amber-300 border-amber-500/30 shadow-amber-500/10"
                    }`}
                  >
                    {wf.status === "Running" ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400" />
                        Running
                      </>
                    ) : (
                      <>
                        <Pause className="w-3 h-3 text-amber-400" />
                        Paused
                      </>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 mt-2 leading-relaxed">
                  {wf.description}
                </p>

                {/* Agents Involved */}
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Agents involved:
                  </span>
                  {wf.agentsInvolved.map((agent, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-xl bg-white/5 text-slate-200 border border-white/10 flex items-center gap-1 shadow-sm backdrop-blur-md"
                    >
                      <Bot className="w-3 h-3 text-cyan-400" />
                      {agent}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Metrics & Action */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-4 text-slate-400">
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 block font-bold">
                      Automated
                    </span>
                    <span className="font-bold text-white">
                      {wf.tasksAutomated} tasks
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 block font-bold">
                      Success Rate
                    </span>
                    <span className="font-bold text-emerald-400">
                      {wf.successRate}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-slate-500 block font-bold">
                      Last Run
                    </span>
                    <span className="text-slate-300">{wf.lastRun}</span>
                  </div>
                </div>

                <button
                  id={`view-wf-${wf.id}`}
                  onClick={() => onSelectWorkflow(wf.id)}
                  className="px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-xl border border-white/15 shadow-lg group-hover:bg-cyan-500 group-hover:border-cyan-400"
                >
                  <span>View Workflow</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
        </div>
      </div>

      {/* 3. Quick AI Agent Overview Bar */}
      <div className="p-6 rounded-3xl glass-card backdrop-blur-2xl border-t border-white/20 border-l border-white/10 flex flex-wrap items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-cyan-300 shadow-inner">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-white text-sm">
              5 Helping Partners Active in Control Center
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Support, Finance, HR, Operations, and Decision partners are operational.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenAgents}
          className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white border border-white/15 transition-all cursor-pointer backdrop-blur-xl shadow-lg"
        >
          Open Helping Partner Control Center
        </button>
      </div>
    </div>
  );
};
