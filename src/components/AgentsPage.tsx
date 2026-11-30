import React, { useState, useEffect } from "react";
import {
  Bot,
  Sparkles,
  Zap,
  CheckCircle2,
  Clock,
  Play,
  X,
  RefreshCw,
  Send,
  Cpu,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { AgentItem, ApprovalItem } from "../types";
import { AgentResultCard } from "./AgentResultCard";

interface AgentsPageProps {
  agents: AgentItem[];
  onOpenApprovalsWithItem?: (item?: Partial<ApprovalItem>) => void;
}

export const AgentsPage: React.FC<AgentsPageProps> = ({
  agents,
  onOpenApprovalsWithItem,
}) => {
  const [activeTestAgent, setActiveTestAgent] = useState<AgentItem | null>(null);
  const [testInput, setTestInput] = useState<string>("");
  const [testResult, setTestResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [executionError, setExecutionError] = useState<string | null>(null);
  const [isGeminiLive, setIsGeminiLive] = useState<boolean>(true);

  // Check backend server health
  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (data.geminiConfigured) {
          setIsGeminiLive(true);
        }
      })
      .catch(() => {});
  }, []);

  const handleOpenPlayground = (agent: AgentItem) => {
    setActiveTestAgent(agent);
    setTestResult(null);
    setExecutionError(null);

    const presetPrompts: Record<string, string> = {
      "Support Agent": "Customer Ticket #4821: User unable to download monthly invoice PDF from billing portal. Receiving HTTP 500 session error. High urgency.",
      "Finance Agent": "Invoice Audit: INV-9042 from Acme Corp. Amount: ₹42,500. GSTIN: 27AABCT3518Q1ZB. Matched PO #8921. Tax verification pending.",
      "HR Agent": "New Hire Onboarding: Rahul Verma, Senior Frontend Engineer. Relocation route: Pune to Bengaluru. Requested stipend ₹35,000.",
      "Operations Agent": "Warehouse Alert: SKU-8821-RAM memory sticks down to 12% safety stock. Lead time 3 days. Trigger reorder requisition.",
      "Decision Agent": "Safety Review: Proposed customer refund ₹12,000 for downtime incident. Customer tier: Enterprise Pro. Upstream agent confidence: 94%.",
    };

    setTestInput(presetPrompts[agent.name] || presetPrompts["Support Agent"]);
  };

  const handleRunAgentTest = async () => {
    if (!activeTestAgent) return;
    setIsLoading(true);
    setTestResult(null);
    setExecutionError(null);

    try {
      const res = await fetch("/api/agents/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentType: activeTestAgent.name,
          inputData: { prompt: testInput },
          workflowContext: { agentRole: activeTestAgent.role },
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}: Failed to execute agent step.`);
      }

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || "Agent execution failed on backend server.");
      }

      setTestResult(data);
    } catch (err: any) {
      setExecutionError(err.message || "Execution error encountered.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-600/15 text-amber-300 border border-amber-600/30">
              Autonomous Helping Partner System
            </span>
            <span className="text-xs text-stone-400 font-mono">5 Specialized Helping Partners</span>
          </div>
          <h1 className="text-2xl font-extrabold text-amber-50 mt-1">
            Helping Partner Control Center
          </h1>
          <p className="text-xs text-stone-400 mt-1">
            Real business automation workers executing repetitive tasks with risk evaluation and human guardrails
          </p>
        </div>

        {/* Global AI Engine Badge */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1c130d]/90 border border-[#38261b] text-xs shadow-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          <span className="font-semibold text-amber-100">
            {isGeminiLive ? "LIVE GEMINI ENGINE" : "SIMULATION MODE"}
          </span>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => {
          const agentThemeMap: Record<string, { gradient: string; border: string; glow: string; text: string; btn: string; tagBg: string }> = {
            "Support Agent": {
              gradient: "from-orange-950/60 via-amber-950/40 to-[#140d09]/90",
              border: "border-orange-600/30 hover:border-orange-500/60",
              glow: "shadow-orange-900/20",
              text: "text-orange-300",
              btn: "bg-orange-600/15 hover:bg-orange-600 text-orange-300 hover:text-white border-orange-600/30",
              tagBg: "bg-orange-600/20 text-orange-300 border-orange-600/30",
            },
            "Finance Agent": {
              gradient: "from-amber-950/60 via-yellow-950/40 to-[#140d09]/90",
              border: "border-amber-600/30 hover:border-amber-500/60",
              glow: "shadow-amber-900/20",
              text: "text-amber-300",
              btn: "bg-amber-600/15 hover:bg-amber-600 text-amber-300 hover:text-white border-amber-600/30",
              tagBg: "bg-amber-600/20 text-amber-300 border-amber-600/30",
            },
            "HR Agent": {
              gradient: "from-rose-950/60 via-orange-950/40 to-[#140d09]/90",
              border: "border-rose-600/30 hover:border-rose-500/60",
              glow: "shadow-rose-900/20",
              text: "text-rose-300",
              btn: "bg-rose-600/15 hover:bg-rose-600 text-rose-300 hover:text-white border-rose-600/30",
              tagBg: "bg-rose-600/20 text-rose-300 border-rose-600/30",
            },
            "Decision Agent": {
              gradient: "from-amber-900/60 via-orange-900/40 to-[#140d09]/90",
              border: "border-amber-500/30 hover:border-amber-400/60",
              glow: "shadow-amber-900/20",
              text: "text-amber-300",
              btn: "bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-white border-amber-500/30",
              tagBg: "bg-amber-500/20 text-amber-300 border-amber-500/30",
            },
            "Operations Agent": {
              gradient: "from-stone-900/60 via-amber-950/40 to-[#140d09]/90",
              border: "border-stone-600/30 hover:border-stone-500/60",
              glow: "shadow-amber-900/20",
              text: "text-amber-200",
              btn: "bg-stone-700/30 hover:bg-amber-600 text-amber-200 hover:text-white border-stone-600/30",
              tagBg: "bg-stone-700/30 text-amber-200 border-stone-600/30",
            },
          };

          const theme = agentThemeMap[agent.name] || agentThemeMap["Support Agent"];

          return (
            <div
              key={agent.id}
              className={`p-6 rounded-2xl glass-card bg-gradient-to-br ${theme.gradient} border ${theme.border} hover:${theme.glow} shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1`}
            >
              <div>
                {/* Top Avatar & Name */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#1b120c] border border-amber-500/20 flex items-center justify-center text-2xl shadow-lg relative group-hover:scale-105 transition-transform">
                      <span className="relative z-10">{agent.avatar}</span>
                      <div className="absolute inset-0 rounded-2xl bg-amber-500/10 blur-sm -z-0" />
                    </div>
                    <div>
                      <h3 className={`font-bold text-base text-amber-50 group-hover:${theme.text} transition-colors`}>
                        {agent.name}
                      </h3>
                      <p className="text-[11px] text-stone-400">{agent.role}</p>
                    </div>
                  </div>

                  {/* Status Indicator Pill */}
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 shrink-0 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400" />
                    Active Worker
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-stone-300 mt-4 leading-relaxed line-clamp-3">
                  "{agent.description}"
                </p>

                {/* Capabilities */}
                <div className="mt-4 pt-4 border-t border-[#2d1e16] space-y-1.5">
                  {agent.capabilities.map((cap, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-stone-400">
                      <Sparkles className={`w-3 h-3 ${theme.text} shrink-0`} />
                      <span className="truncate">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics & Action Footer */}
              <div className="mt-6 pt-4 border-t border-[#2d1e16] flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 text-stone-400">
                  <div>
                    <span className="text-[9px] uppercase text-stone-500 block font-semibold">
                      Tasks
                    </span>
                    <span className="font-bold text-amber-100">
                      {agent.tasksCompleted}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-stone-500 block font-semibold">
                      Success
                    </span>
                    <span className="font-bold text-emerald-400">
                      {agent.successRate}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-stone-500 block font-semibold">
                      Speed
                    </span>
                    <span className="text-stone-300">
                      {agent.avgExecutionTime}
                    </span>
                  </div>
                </div>

                <button
                  id={`run-agent-${agent.id}`}
                  onClick={() => handleOpenPlayground(agent)}
                  className={`px-3.5 py-2 rounded-xl border ${theme.btn} font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Run Agent</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Agent Execution Modal */}
      {activeTestAgent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#150e09] border border-[#38261b] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#38261b] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 rounded-xl bg-[#1d140e] border border-[#38261b]">
                  {activeTestAgent.avatar}
                </span>
                <div>
                  <h3 className="font-bold text-lg text-amber-50 flex items-center gap-2">
                    Execute {activeTestAgent.name}
                  </h3>
                  <p className="text-xs text-stone-400">
                    {activeTestAgent.role} • Powered by Gemini 3.6 Flash
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTestAgent(null)}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content Body */}
            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              <div>
                <label className="text-xs font-semibold text-stone-300 block mb-1.5">
                  Business Context / Incoming Request
                </label>
                <textarea
                  rows={3}
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  placeholder="Enter customer ticket details, invoice data, or operational request..."
                  className="w-full bg-[#1c130d] border border-[#38261b] rounded-xl p-3 text-xs text-amber-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                onClick={handleRunAgentTest}
                disabled={isLoading || !testInput.trim()}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 hover:from-amber-500 hover:to-orange-500 text-amber-50 font-bold text-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-lg shadow-amber-900/40 hover:scale-[1.01] active:scale-[0.99]"
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-200" />
                )}
                <span>{isLoading ? "Executing Agent Reasoning..." : "Run Agent Execution"}</span>
              </button>

              {/* Execution Steps & Structured Result Card */}
              {(isLoading || testResult || executionError) && (
                <div className="pt-2">
                  <AgentResultCard
                    agentName={activeTestAgent.name}
                    agentAvatar={activeTestAgent.avatar}
                    agentRole={activeTestAgent.role}
                    isLoading={isLoading}
                    resultData={testResult}
                    mode={testResult?.mode || (isGeminiLive ? "live_gemini" : "simulated_fallback")}
                    error={executionError}
                    onRetry={handleRunAgentTest}
                    onOpenApprovalsWithItem={onOpenApprovalsWithItem}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

