import React, { useState } from "react";
import {
  UserCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ShieldAlert,
  Bot,
  Sparkles,
  ArrowRight,
  Clock,
  X,
  Send,
  RefreshCw,
} from "lucide-react";
import { ApprovalItem } from "../types";

interface ApprovalsPageProps {
  approvals: ApprovalItem[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export const ApprovalsPage: React.FC<ApprovalsPageProps> = ({
  approvals,
  onApprove,
  onReject,
}) => {
  const [activeTab, setActiveTab] = useState<"pending" | "history">("pending");
  const [historyLogs, setHistoryLogs] = useState<ApprovalItem[]>([]);
  const [askAgentModalItem, setAskAgentModalItem] = useState<ApprovalItem | null>(null);
  const [agentQuestion, setAgentQuestion] = useState<string>("");
  const [agentAnswer, setAgentAnswer] = useState<string | null>(null);
  const [isConsultingAgent, setIsConsultingAgent] = useState<boolean>(false);

  const pendingItems = approvals.filter((a) => a.status === "Pending");

  const handleApproveAction = (id: string) => {
    const target = approvals.find((a) => a.id === id);
    if (target) {
      setHistoryLogs((prev) => [
        { ...target, status: "Approved", timestamp: "Just now" },
        ...prev,
      ]);
    }
    onApprove(id);
  };

  const handleRejectAction = (id: string) => {
    const target = approvals.find((a) => a.id === id);
    if (target) {
      setHistoryLogs((prev) => [
        { ...target, status: "Rejected", timestamp: "Just now" },
        ...prev,
      ]);
    }
    onReject(id);
  };

  const handleAskDecisionAgent = async () => {
    if (!askAgentModalItem) return;
    setIsConsultingAgent(true);
    setAgentAnswer(null);

    try {
      const res = await fetch("/api/approvals/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          approvalId: askAgentModalItem.id,
          context: {
            title: askAgentModalItem.title,
            customerOrEntity: askAgentModalItem.customerOrEntity,
            amount: askAgentModalItem.amount,
            reasoning: askAgentModalItem.reasoning,
            userQuestion: agentQuestion || "Why is human approval mandatory for this item?",
          },
        }),
      });

      const data = await res.json();
      setAgentAnswer(
        data.detailedReasoning ||
          `Decision Agent Rationale: Human sign-off is required because ${askAgentModalItem.amount ? `amount (${askAgentModalItem.amount}) exceeds standard auto-dispatch policy` : "policy safety threshold requires supervisor review"}. Risk level assessed as ${askAgentModalItem.riskLevel}.`
      );
    } catch {
      setAgentAnswer("Agent consultation error. Please review compliance matrix directly.");
    } finally {
      setIsConsultingAgent(false);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-600/15 text-amber-300 border border-amber-600/30">
              Human In The Loop
            </span>
            <span className="text-xs text-stone-400 font-mono">
              {pendingItems.length} Pending Actions
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-amber-50 mt-1">
            Human Approval Control Center
          </h1>
          <p className="text-xs text-stone-400 mt-1">
            AI recommends decisions, but human supervisors maintain final authority on high-impact actions.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#1c130d] border border-[#38261b] text-xs">
          <button
            onClick={() => setActiveTab("pending")}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer ${
              activeTab === "pending"
                ? "bg-gradient-to-r from-amber-600 to-orange-600 text-amber-50 shadow-md"
                : "text-stone-400 hover:text-amber-200"
            }`}
          >
            Pending ({pendingItems.length})
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-4 py-2 rounded-lg font-semibold transition-all cursor-pointer ${
              activeTab === "history"
                ? "bg-gradient-to-r from-amber-600 to-orange-600 text-amber-50 shadow-md"
                : "text-stone-400 hover:text-amber-200"
            }`}
          >
            History Log ({historyLogs.length})
          </button>
        </div>
      </div>

      {/* Main Content View */}
      {activeTab === "pending" ? (
        pendingItems.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-[#1c130d]/60 border border-[#38261b] backdrop-blur-xl space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-lg font-bold text-amber-50">All Decisions Cleared!</h3>
            <p className="text-xs text-stone-400 max-w-md mx-auto">
              There are no pending approvals requiring human intervention right now. All automated workflows are operating within standard safety limits.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pendingItems.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl glass-card bg-gradient-to-br from-amber-950/40 via-[#17110d]/90 to-[#17110d]/90 border border-amber-600/30 hover:border-amber-500/60 hover:shadow-amber-900/10 shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5 group"
              >
                <div>
                  {/* Category & Risk */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-600/20 text-amber-300 border border-amber-600/40 shadow-sm">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-amber-50 mt-1 group-hover:text-amber-200 transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold border shrink-0 shadow-sm ${
                        item.riskLevel === "High"
                          ? "bg-rose-600/20 text-rose-300 border-rose-600/40"
                          : "bg-amber-600/20 text-amber-300 border-amber-600/40"
                      }`}
                    >
                      {item.riskLevel} Risk
                    </span>
                  </div>

                  {/* Customer & Amount */}
                  <div className="mt-4 p-3.5 rounded-xl bg-[#1c130d]/90 border border-[#38261b] flex items-center justify-between text-xs shadow-inner">
                    <div>
                      <span className="text-[10px] uppercase text-stone-500 block font-semibold">
                        Customer / Entity
                      </span>
                      <span className="font-bold text-amber-100">
                        {item.customerOrEntity}
                      </span>
                    </div>

                    {item.amount && (
                      <div className="text-right">
                        <span className="text-[10px] uppercase text-stone-500 block font-semibold">
                          Amount
                        </span>
                        <span className="font-extrabold text-amber-300 text-sm">
                          {item.amount}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* AI Recommendation & Confidence */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-400 font-medium flex items-center gap-1.5">
                        <Bot className="w-4 h-4 text-amber-400" />
                        AI Recommendation:
                        <span className="font-bold text-amber-200">
                          {item.aiRecommendation}
                        </span>
                      </span>

                      <span className="font-bold text-emerald-400 text-xs">
                        {item.confidence}% Confidence
                      </span>
                    </div>

                    {/* Progress Confidence Bar */}
                    <div className="w-full h-1.5 bg-[#251a12] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-600 via-orange-500 to-emerald-400 rounded-full transition-all duration-500"
                        style={{ width: `${item.confidence}%` }}
                      />
                    </div>

                    <p className="text-xs text-stone-300 leading-relaxed pt-1">
                      <span className="font-semibold text-stone-400">Reason:</span>{" "}
                      {item.reasoning}
                    </p>
                  </div>
                </div>

                {/* Decision Actions */}
                <div className="pt-4 border-t border-[#2d1e16] flex items-center gap-2">
                  <button
                    id={`approve-btn-${item.id}`}
                    onClick={() => handleApproveAction(item.id)}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-500 hover:from-emerald-600 hover:to-emerald-400 text-white font-semibold text-xs shadow-lg shadow-emerald-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-emerald-400/30"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Approve
                  </button>

                  <button
                    id={`reject-btn-${item.id}`}
                    onClick={() => handleRejectAction(item.id)}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-800 to-red-700 hover:from-rose-700 hover:to-red-600 text-white border border-rose-600/40 font-semibold text-xs shadow-lg shadow-rose-950/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>

                  <button
                    id={`ask-agent-btn-${item.id}`}
                    onClick={() => {
                      setAskAgentModalItem(item);
                      setAgentAnswer(null);
                      setAgentQuestion("");
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[#251a12] hover:bg-[#322318] text-amber-200 border border-[#38261b] font-medium text-xs transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4 text-amber-400" />
                    <span>Ask Agent</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        /* History Logs Tab */
        <div className="p-6 rounded-2xl bg-[#1c130d]/60 border border-[#38261b] backdrop-blur-xl space-y-4">
          <h3 className="font-bold text-base text-amber-50">Historical Decision Logs</h3>
          {historyLogs.length === 0 ? (
            <p className="text-xs text-stone-500 py-6 text-center">
              No historical decisions recorded in this session yet.
            </p>
          ) : (
            <div className="space-y-3">
              {historyLogs.map((log, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#140e0a] border border-[#38261b] flex items-center justify-between text-xs"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-amber-50">{log.title}</p>
                    <p className="text-stone-400">{log.customerOrEntity} • {log.amount || "N/A"}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      log.status === "Approved"
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                    }`}
                  >
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Ask Agent Modal Drawer */}
      {askAgentModalItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#150e09] border border-[#38261b] rounded-2xl w-full max-w-lg p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#38261b] pb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base text-amber-50">
                  Ask Decision Agent
                </h3>
              </div>
              <button
                onClick={() => setAskAgentModalItem(null)}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-[#1c130d] border border-[#38261b] text-xs text-stone-300 space-y-1">
              <p className="font-bold text-amber-50">{askAgentModalItem.title}</p>
              <p className="text-stone-400">
                Entity: {askAgentModalItem.customerOrEntity} | Amount: {askAgentModalItem.amount || "N/A"}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-stone-300 block">
                Ask specific policy question to AI
              </label>
              <input
                type="text"
                value={agentQuestion}
                onChange={(e) => setAgentQuestion(e.target.value)}
                placeholder="e.g. Why is human sign-off required instead of auto-approval?"
                className="w-full bg-[#1c130d] border border-[#38261b] rounded-xl p-3 text-xs text-amber-100 focus:outline-none focus:border-amber-500"
              />
              <button
                onClick={handleAskDecisionAgent}
                disabled={isConsultingAgent}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-amber-50 font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isConsultingAgent ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-200" />
                )}
                <span>Consult Agent</span>
              </button>
            </div>

            {agentAnswer && (
              <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/40 text-xs text-amber-200 leading-relaxed">
                <p className="font-bold text-amber-300 mb-1 flex items-center gap-1.5">
                  <Bot className="w-4 h-4" /> Decision Agent Rationale:
                </p>
                {agentAnswer}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
