import React from "react";
import { Handle, Position } from "@xyflow/react";
import {
  Zap,
  Bot,
  UserCheck,
  Play,
  ShieldAlert,
  Bell,
  Sparkles,
  CheckCircle2,
  Clock,
} from "lucide-react";

const nodeIconMap: Record<string, any> = {
  trigger: Zap,
  agent: Bot,
  action: Play,
  condition: ShieldAlert,
  approval: UserCheck,
  notification: Bell,
};

export const CustomWorkflowNode: React.FC<any> = ({ data, selected }) => {
  const nodeType = data.type || "agent";
  const Icon = nodeIconMap[nodeType] || Bot;

  const colorStyles: Record<string, { card: string; iconBg: string; iconColor: string }> = {
    trigger: {
      card: "bg-gradient-to-br from-cyan-950/80 via-slate-900/95 to-slate-900/95 border-cyan-500/40 hover:border-cyan-400 shadow-cyan-500/10",
      iconBg: "bg-cyan-500/20 border-cyan-500/40",
      iconColor: "text-cyan-300",
    },
    agent: {
      card: "bg-gradient-to-br from-purple-950/80 via-slate-900/95 to-slate-900/95 border-purple-500/40 hover:border-purple-400 shadow-purple-500/10",
      iconBg: "bg-purple-500/20 border-purple-500/40",
      iconColor: "text-purple-300",
    },
    action: {
      card: "bg-gradient-to-br from-emerald-950/80 via-slate-900/95 to-slate-900/95 border-emerald-500/40 hover:border-emerald-400 shadow-emerald-500/10",
      iconBg: "bg-emerald-500/20 border-emerald-500/40",
      iconColor: "text-emerald-300",
    },
    condition: {
      card: "bg-gradient-to-br from-amber-950/80 via-slate-900/95 to-slate-900/95 border-amber-500/40 hover:border-amber-400 shadow-amber-500/10",
      iconBg: "bg-amber-500/20 border-amber-500/40",
      iconColor: "text-amber-300",
    },
    approval: {
      card: "bg-gradient-to-br from-orange-950/80 via-slate-900/95 to-slate-900/95 border-amber-500/50 hover:border-amber-400 shadow-amber-500/20",
      iconBg: "bg-amber-500/20 border-amber-500/40",
      iconColor: "text-amber-300",
    },
    notification: {
      card: "bg-gradient-to-br from-blue-950/80 via-slate-900/95 to-slate-900/95 border-blue-500/40 hover:border-blue-400 shadow-blue-500/10",
      iconBg: "bg-blue-500/20 border-blue-500/40",
      iconColor: "text-blue-300",
    },
  };

  const nodeTheme = colorStyles[nodeType] || colorStyles.agent;

  return (
    <div
      className={`w-64 rounded-2xl ${nodeTheme.card} backdrop-blur-2xl border p-4 shadow-2xl transition-all duration-300 relative ${
        selected ? "ring-2 ring-purple-400 border-purple-400 shadow-purple-500/50 scale-[1.02]" : ""
      } ${data.status === "running" ? "animate-pulse ring-2 ring-cyan-400 border-cyan-400 shadow-cyan-500/30" : ""}`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-cyan-400 !w-3.5 !h-3.5 !border-2 !border-[#07080d] shadow-sm shadow-cyan-400"
      />

      <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg border ${nodeTheme.iconBg} shadow-sm`}>
            <Icon className={`w-4 h-4 ${nodeTheme.iconColor}`} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900/90 text-slate-300 border border-slate-800">
            {nodeType}
          </span>
        </div>

        {/* Status Indicator */}
        <span
          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
            data.status === "running"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
              : data.status === "awaiting"
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
              : data.status === "completed"
              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
              : "bg-slate-800 text-slate-400"
          }`}
        >
          {data.status === "running" && (
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          )}
          {data.status === "completed" && <CheckCircle2 className="w-3 h-3" />}
          {data.status === "awaiting" && <Clock className="w-3 h-3" />}
          {data.status || "Active"}
        </span>
      </div>

      <div className="mt-2.5 space-y-1">
        <h4 className="font-bold text-xs text-white truncate">{data.label}</h4>
        {data.purpose && (
          <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
            {data.purpose}
          </p>
        )}
      </div>

      {/* Model & Tasks Tag */}
      {(data.model || data.tasksCompleted !== undefined) && (
        <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400">
          {data.model && (
            <span className="flex items-center gap-1 text-purple-300 font-mono">
              <Sparkles className="w-3 h-3" />
              {data.model}
            </span>
          )}
          {data.tasksCompleted !== undefined && (
            <span>{data.tasksCompleted} tasks</span>
          )}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-purple-400 !w-3 !h-3 !border-2 !border-[#0d0f17]"
      />
    </div>
  );
};
