import React, { useState, useEffect } from "react";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  RefreshCw,
  ShieldAlert,
  Cpu,
  UserCheck,
  ArrowRight,
  Info,
} from "lucide-react";

interface AgentResultCardProps {
  agentName: string;
  agentAvatar?: string;
  agentRole?: string;
  isLoading?: boolean;
  activeStepIndex?: number;
  stepsList?: string[];
  resultData?: any;
  mode?: "live_gemini" | "simulated_fallback" | string;
  error?: string | null;
  onRetry?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  onRequestMoreInfo?: () => void;
  onOpenApprovalsWithItem?: (item?: any) => void;
}

export const AgentResultCard: React.FC<AgentResultCardProps> = ({
  agentName,
  agentAvatar = "🤖",
  agentRole = "Autonomous AI Agent",
  isLoading = false,
  activeStepIndex = 0,
  stepsList = [
    "Reading customer request & business context",
    "Classifying issue intent & sentiment",
    "Searching knowledge base & compliance policies",
    "Calculating AI confidence & risk assessment",
    "Formatting final recommendation & response",
  ],
  resultData,
  mode = "live_gemini",
  error = null,
  onRetry,
  onApprove,
  onReject,
  onRequestMoreInfo,
  onOpenApprovalsWithItem,
}) => {
  const [showRawJson, setShowRawJson] = useState(false);
  const [copied, setCopied] = useState(false);
  const [approvalDecision, setApprovalDecision] = useState<"Approved" | "Rejected" | "Info Requested" | null>(null);

  // Auto step progression simulation during loading state
  const [simStep, setSimStep] = useState(0);

  useEffect(() => {
    if (isLoading) {
      setSimStep(0);
      const interval = setInterval(() => {
        setSimStep((prev) => (prev < stepsList.length - 1 ? prev + 1 : prev));
      }, 700);
      return () => clearInterval(interval);
    } else {
      setSimStep(stepsList.length);
    }
  }, [isLoading, stepsList.length]);

  const currentStep = isLoading ? simStep : activeStepIndex;

  const handleCopyJson = () => {
    if (!resultData) return;
    navigator.clipboard.writeText(JSON.stringify(resultData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper for confidence badge colors
  const getConfidenceInfo = (conf: number | undefined) => {
    const val = conf !== undefined ? (conf <= 1 ? Math.round(conf * 100) : Math.round(conf)) : 90;
    if (val >= 90) {
      return {
        val,
        label: "High Confidence",
        bgColor: "bg-emerald-500",
        textColor: "text-emerald-400",
        borderColor: "border-emerald-500/30",
        pillBg: "bg-emerald-500/15",
      };
    } else if (val >= 70) {
      return {
        val,
        label: "Medium Confidence",
        bgColor: "bg-cyan-500",
        textColor: "text-cyan-400",
        borderColor: "border-cyan-500/30",
        pillBg: "bg-cyan-500/15",
      };
    } else {
      return {
        val,
        label: "Low Confidence",
        bgColor: "bg-amber-500",
        textColor: "text-amber-400",
        borderColor: "border-amber-500/30",
        pillBg: "bg-amber-500/15",
      };
    }
  };

  // Helper for risk badge styling
  const getRiskInfo = (riskStr: string | undefined) => {
    const r = (riskStr || "Medium").toLowerCase();
    if (r.includes("high")) {
      return { label: "🔴 High Risk", color: "bg-rose-500/20 text-rose-300 border-rose-500/40" };
    } else if (r.includes("medium")) {
      return { label: "🟡 Medium Risk", color: "bg-amber-500/20 text-amber-300 border-amber-500/40" };
    } else {
      return { label: "🟢 Low Risk", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" };
    }
  };

  // 1. Error State
  if (error) {
    return (
      <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-500/40 backdrop-blur-xl shadow-2xl space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400">
            <AlertTriangle className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h4 className="text-base font-bold text-rose-200">⚠ Agent Execution Failed</h4>
            <p className="text-xs text-rose-300/80 mt-1">{error}</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-400 space-y-1">
          <p className="font-semibold text-slate-300">Possible Reasons:</p>
          <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-400">
            <li>Temporary model quota or server response delay</li>
            <li>Malformed business context input</li>
          </ul>
        </div>

        <div className="flex items-center gap-3 pt-1">
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-all shadow-lg shadow-rose-600/30"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry Agent
            </button>
          )}
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs cursor-pointer transition-all border border-slate-700"
          >
            Continue Manually
          </button>
        </div>
      </div>
    );
  }

  // 2. Loading / Execution Steps State
  if (isLoading) {
    return (
      <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/50 via-[#17110d]/90 to-[#17110d]/90 border border-amber-600/40 backdrop-blur-xl shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-[#38261b] pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-600/20 border border-amber-600/40 flex items-center justify-center text-xl shadow-md">
              {agentAvatar}
            </div>
            <div>
              <h4 className="font-bold text-sm text-amber-50 flex items-center gap-2">
                {agentName}
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: "3s" }} />
              </h4>
              <p className="text-[11px] text-stone-400">{agentRole}</p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-amber-600/20 text-amber-300 border border-amber-600/30 flex items-center gap-1.5 animate-pulse">
            <RefreshCw className="w-3 h-3 animate-spin" />
            PROCESSING
          </span>
        </div>

        {/* Execution Steps Box */}
        <div className="space-y-3 pl-2">
          {stepsList.map((stepText, idx) => {
            const isDone = idx < simStep;
            const isCurrent = idx === simStep;

            return (
              <div key={idx} className="flex items-center gap-3 text-xs transition-all duration-300">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : isCurrent ? (
                  <div className="w-4 h-4 rounded-full border-2 border-amber-400 border-t-transparent animate-spin shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-[#38261b] bg-[#1c130d] shrink-0" />
                )}

                <span
                  className={`font-medium ${
                    isDone
                      ? "text-stone-300"
                      : isCurrent
                      ? "text-amber-300 font-bold animate-pulse"
                      : "text-stone-500"
                  }`}
                >
                  {stepText}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (!resultData) return null;

  // Extract structured fields safely
  const res = resultData.result || resultData;
  const category = res.category || res.classification || "Business Process";
  const priority = res.priority || res.riskLevel || "Medium";
  const confidenceVal = res.confidence !== undefined ? res.confidence : 92;
  const confInfo = getConfidenceInfo(confidenceVal);
  const riskInfo = getRiskInfo(priority);
  const requiresApproval = !!(res.requiresHumanApproval || res.requiresApproval);
  const recommendation = res.recommendedAction || res.recommendation || (requiresApproval ? "Human Review Required" : "Auto-Approved");
  const reasoning = res.reasoning || res.summary || res.output || "Processed automatically by Helping Partner.";
  const detailsObj = res.details || {};

  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1c130d]/95 via-[#1c130d]/95 to-[#140d09]/95 border border-amber-600/30 backdrop-blur-xl shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#38261b] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#140d09] border border-amber-500/20 flex items-center justify-center text-2xl shadow-lg relative">
            <span>{agentAvatar}</span>
            <div className="absolute inset-0 rounded-2xl bg-amber-500/10 blur-sm -z-0" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-amber-50 flex items-center gap-2">
              ✨ {agentName} Analysis
            </h3>
            <p className="text-[11px] text-stone-400">{agentRole}</p>
          </div>
        </div>

        {/* Live vs Simulation Mode Badge */}
        <span
          className={`px-3 py-1 rounded-full text-[10px] font-bold border flex items-center gap-1.5 shadow-sm ${
            mode === "live_gemini"
              ? "bg-amber-600/15 text-amber-300 border-amber-600/30"
              : "bg-orange-600/15 text-orange-300 border-orange-600/30"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              mode === "live_gemini" ? "bg-amber-400 animate-pulse" : "bg-orange-400"
            }`}
          />
          {mode === "live_gemini" ? "LIVE AI" : "SIMULATION"}
        </span>
      </div>

      {/* Main Analysis Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Category Card */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
          <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">Category</span>
          <p className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-400" />
            {category}
          </p>
        </div>

        {/* Priority & Risk Level */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
          <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">Priority / Risk</span>
          <div>
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${riskInfo.color}`}>
              {riskInfo.label}
            </span>
          </div>
        </div>
      </div>

      {/* AI Confidence Bar */}
      <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">AI Confidence Score</span>
          <span className={`font-bold ${confInfo.textColor}`}>
            {confInfo.val}% • {confInfo.label}
          </span>
        </div>
        <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
          <div
            className={`h-full ${confInfo.bgColor} rounded-full transition-all duration-700 shadow-sm`}
            style={{ width: `${confInfo.val}%` }}
          />
        </div>
      </div>

      {/* Recommendation & Reasoning */}
      <div className="p-4 rounded-xl bg-slate-950/90 border border-purple-500/20 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider">Recommendation</span>
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
              requiresApproval
                ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
            }`}
          >
            {recommendation}
          </span>
        </div>
        <div className="pt-2 border-t border-slate-800/60">
          <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-wider block mb-1">
            Agent Reasoning
          </span>
          <p className="text-xs text-slate-200 leading-relaxed">{reasoning}</p>
        </div>
      </div>

      {/* Human-in-the-Loop Section (If required) */}
      {requiresApproval && (
        <div className="p-5 rounded-xl bg-gradient-to-r from-amber-950/50 via-slate-950/90 to-amber-950/30 border border-amber-500/40 space-y-4 shadow-lg shadow-amber-500/10">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-amber-200">⚠ Human Approval Required</h4>
              <p className="text-[11px] text-slate-300">
                High-impact policy action flagged. Please confirm or override decision.
              </p>
            </div>
          </div>

          {approvalDecision ? (
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Action Recorded: <span className="text-white">{approvalDecision}</span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => {
                  setApprovalDecision("Approved");
                  if (onApprove) onApprove();
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-md shadow-emerald-600/20"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Approve
              </button>

              <button
                onClick={() => {
                  setApprovalDecision("Rejected");
                  if (onReject) onReject();
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-rose-600/30 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/40 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
              >
                <XCircle className="w-3.5 h-3.5" />
                Reject
              </button>

              {onOpenApprovalsWithItem && (
                <button
                  onClick={() => {
                    onOpenApprovalsWithItem({
                      title: `${agentName} Action Requires Approval`,
                      category: category,
                      customerOrEntity: "Helping Partner Execution Task",
                      reasoning: reasoning,
                      riskLevel: priority.toLowerCase().includes("high") ? "High" : "Medium",
                    });
                  }}
                  className="py-2 px-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-amber-50 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all border border-amber-400/40 shadow-md shadow-amber-900/30"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  Open Approval Window →
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Expandable "View Raw Data" Accordion */}
      <div className="pt-2 border-t border-slate-800/80">
        <button
          onClick={() => setShowRawJson(!showRawJson)}
          className="flex items-center justify-between w-full text-xs font-semibold text-slate-400 hover:text-purple-300 transition-colors py-1 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            View Raw Data (Developer Details)
          </span>
          {showRawJson ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showRawJson && (
          <div className="mt-3 relative rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-emerald-400 overflow-x-auto max-h-64 shadow-inner">
            <button
              onClick={handleCopyJson}
              className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 cursor-pointer transition-all"
              title="Copy JSON"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <pre className="whitespace-pre-wrap">{JSON.stringify(resultData, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
};
