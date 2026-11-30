import React, { useState } from "react";
import {
  ArrowLeft,
  Play,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Edit,
  Bot,
  Zap,
  UserCheck,
  Sparkles,
} from "lucide-react";
import { WorkflowItem, ApprovalItem } from "../types";

interface WorkflowDetailProps {
  workflow: WorkflowItem;
  onBack: () => void;
  onOpenBuilder: () => void;
  onOpenApprovalsWithItem?: (item?: Partial<ApprovalItem>) => void;
}

export const WorkflowDetail: React.FC<WorkflowDetailProps> = ({
  workflow,
  onBack,
  onOpenBuilder,
  onOpenApprovalsWithItem,
}) => {
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);

  const steps = [
    { label: "Trigger Received", agent: "System Webhook", status: "completed" },
    { label: "Ticket Classified", agent: "Support Agent", status: "completed" },
    { label: "Knowledge Searched", agent: "Knowledge Base Agent", status: "completed" },
    { label: "Response Generated", agent: "Response Generation Agent", status: "completed" },
    { label: "Waiting for Human Approval", agent: "Decision Agent / Human", status: "awaiting" },
  ];

  const handleRunWorkflow = async () => {
    setIsExecuting(true);
    setActiveStepIndex(0);

    for (let i = 0; i < steps.length; i++) {
      setActiveStepIndex(i);
      await new Promise((res) => setTimeout(res, 800));
    }
    setIsExecuting(false);

    // Directly trigger / prep approval item for last step
    if (onOpenApprovalsWithItem) {
      onOpenApprovalsWithItem({
        title: `${workflow.name} - Human Review Required`,
        category: (workflow.category as any) || "Refund",
        customerOrEntity: "Enterprise SLA Customer #84920",
        amount: "₹8,500",
        aiRecommendation: "Approve",
        confidence: 94,
        reasoning: `Workflow "${workflow.name}" completed step-by-step agent reasoning and hit the final risk threshold.`,
        workflowId: workflow.id,
        workflowName: workflow.name,
      });
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Top Header Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2.5 rounded-2xl bg-black/40 border border-white/10 hover:border-white/20 text-slate-300 transition-colors cursor-pointer backdrop-blur-xl"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-cyan-300 border border-white/15">
                {workflow.category}
              </span>
              <h1 className="text-2xl font-extrabold text-white">
                {workflow.name}
              </h1>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {workflow.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenBuilder}
            className="px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs font-semibold text-slate-200 transition-all flex items-center gap-2 cursor-pointer backdrop-blur-xl"
          >
            <Edit className="w-4 h-4 text-cyan-400" />
            Edit Pipeline
          </button>

          <button
            onClick={handleRunWorkflow}
            disabled={isExecuting}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs shadow-xl shadow-indigo-600/30 transition-all flex items-center gap-2 cursor-pointer border-t border-white/30 border-l border-white/20"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isExecuting ? "Executing..." : "Run Workflow"}</span>
          </button>
        </div>
      </div>

      {/* Metadata Overview Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-3xl glass-card backdrop-blur-2xl">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">
            Status
          </span>
          <p className="text-sm font-bold text-emerald-400 mt-0.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {workflow.status}
          </p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">
            Tasks Automated
          </span>
          <p className="text-sm font-bold text-white mt-0.5">
            {workflow.tasksAutomated} tasks
          </p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">
            Success Rate
          </span>
          <p className="text-sm font-bold text-cyan-300 mt-0.5">
            {workflow.successRate}%
          </p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">
            Avg Duration
          </span>
          <p className="text-sm font-bold text-slate-200 mt-0.5">
            {workflow.avgDuration}
          </p>
        </div>
      </div>

      {/* Main Content: Graph Visualizer + Live Execution Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Workflow Visual Steps */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyan-400" />
            Workflow Architecture Graph
          </h3>

          <div className="p-6 rounded-3xl glass-card backdrop-blur-2xl space-y-4">
            {workflow.nodes.map((node, index) => {
              const isCurrent = activeStepIndex === index;
              return (
                <div key={node.id} className="relative">
                  <div
                    className={`p-4 rounded-2xl bg-black/40 border transition-all ${
                      isCurrent
                        ? "border-cyan-400 ring-2 ring-cyan-500/30 bg-black/70 shadow-lg shadow-cyan-500/10"
                        : "border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-cyan-300 font-bold text-xs">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-white">
                            {node.data.label}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {node.data.purpose}
                          </p>
                        </div>
                      </div>

                      {node.data.model && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-cyan-300 border border-white/15">
                          {node.data.model}
                        </span>
                      )}
                    </div>
                  </div>

                  {index < workflow.nodes.length - 1 && (
                    <div className="w-0.5 h-4 bg-white/10 mx-auto my-1" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Column: Live Execution Stream Panel */}
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            Live Execution
          </h3>

          <div className="p-6 rounded-3xl glass-card backdrop-blur-2xl space-y-4">
            <p className="text-xs text-slate-400">
              Real-time multi-partner execution status
            </p>

            <div className="space-y-3 font-mono text-xs">
              {steps.map((step, idx) => {
                const isPassed = activeStepIndex > idx || (!isExecuting && activeStepIndex === -1);
                const isCurrent = activeStepIndex === idx && isExecuting;

                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl border flex items-start gap-3 transition-all ${
                      isCurrent
                        ? "bg-cyan-950/40 border-cyan-500/50 text-cyan-200 animate-pulse"
                        : isPassed
                        ? "bg-black/60 border-white/10 text-slate-200"
                        : "bg-black/30 border-white/5 text-slate-500"
                    }`}
                  >
                    {isCurrent ? (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping mt-1" />
                    ) : isPassed ? (
                      step.status === "awaiting" ? (
                        <ShieldAlert className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      )
                    ) : (
                      <Clock className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                    )}

                    <div>
                      <p className="font-semibold">{step.label}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        Agent: {step.agent}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 space-y-2 backdrop-blur-xl">
              <div className="flex items-center gap-2 font-bold text-amber-200">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Last Step Connected: Human Approval</span>
              </div>
              <p className="text-[11px] text-stone-300">
                The final step of execution requires human sign-off before final dispatch.
              </p>
              <button
                id="open-approval-window-detail-btn"
                onClick={() => {
                  if (onOpenApprovalsWithItem) {
                    onOpenApprovalsWithItem({
                      title: `${workflow.name} - Final Step Approval`,
                      category: (workflow.category as any) || "Refund",
                      customerOrEntity: "John Doe (Enterprise Tier)",
                      amount: "₹8,500",
                      reasoning: `Workflow "${workflow.name}" completed execution steps and is holding at the final approval node.`,
                      workflowId: workflow.id,
                      workflowName: workflow.name,
                    });
                  }
                }}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-500 hover:from-amber-500 hover:to-orange-500 text-amber-50 font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-amber-900/30"
              >
                <UserCheck className="w-4 h-4" />
                <span>Open in Approval Control Center →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
