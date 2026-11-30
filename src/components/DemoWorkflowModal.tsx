import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import {
  X,
  Play,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Bot,
  Sparkles,
  Zap,
  UserCheck,
  Send,
  ArrowRight,
  RefreshCw,
  Award,
} from "lucide-react";

import { ApprovalItem } from "../types";

interface DemoWorkflowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApprovalsWithItem?: (item?: Partial<ApprovalItem>) => void;
  onApproveGlobal?: (id: string) => void;
}

export const DemoWorkflowModal: React.FC<DemoWorkflowModalProps> = ({
  isOpen,
  onClose,
  onOpenApprovalsWithItem,
  onApproveGlobal,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isProcessingStep, setIsProcessingStep] = useState<boolean>(false);
  const [humanApproved, setHumanApproved] = useState<boolean | null>(null);
  const [stepLogs, setStepLogs] = useState<string[]>([]);

  const demoSteps = [
    {
      title: "1. Trigger Received",
      agent: "System Webhook",
      icon: Zap,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      description: "Incoming support ticket #4821 from Enterprise customer John Doe",
      payload: "Ticket Content: 'We experienced 14 minutes of API downtime during our peak sales window. Requesting refund as per SLA agreement.'",
    },
    {
      title: "2. Ticket Classification Agent",
      agent: "Support Agent (standard-agent-v1)",
      icon: Bot,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      description: "Classifies intent, priority level & customer tier",
      payload: "Classification Result: Category 'SLA Refund Request', Priority 'High', Account 'Enterprise Tier 1'.",
    },
    {
      title: "3. Knowledge Base Agent",
      agent: "Knowledge Agent (standard-agent-v1)",
      icon: Bot,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      description: "Searches internal docs & SLA uptime records",
      payload: "Knowledge Match: Found SLA Policy v3.2 & Incident Log #109 confirming 14-min maintenance window. Eligible refund calculated at ₹8,500.",
    },
    {
      title: "4. Response Generation Agent",
      agent: "Response Agent (standard-agent-v1)",
      icon: Sparkles,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      description: "Generates tailored resolution response draft",
      payload: "Drafted Email: 'Dear John, We sincerely apologize for the downtime. As per our SLA policy, we have initiated a credit of ₹8,500 to your account.'",
    },
    {
      title: "5. Risk & Confidence Check",
      agent: "Decision Agent (standard-agent-v1)",
      icon: ShieldAlert,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      description: "Evaluates risk & checks human-in-the-loop policy",
      payload: "Evaluation: AI Confidence 94%. Refund Amount ₹8,500 > ₹5,000 auto-dispatch limit. INTERCEPTING FOR HUMAN APPROVAL.",
    },
  ];

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
      setIsProcessingStep(false);
      setHumanApproved(null);
      setStepLogs(["[00:01] Workflow execution initiated by user trigger."]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNextStep = async () => {
    if (currentStep < 4) {
      setIsProcessingStep(true);
      await new Promise((res) => setTimeout(res, 900));
      const next = currentStep + 1;
      setCurrentStep(next);
      setStepLogs((prev) => [
        ...prev,
        `[Step ${next + 1}] ${demoSteps[next].title}: ${demoSteps[next].description}`,
      ]);
      setIsProcessingStep(false);
    } else if (currentStep === 4 && humanApproved === null) {
      // Waiting for human approval
    }
  };

  const handleApproveHumanDecision = async () => {
    setHumanApproved(true);
    setIsProcessingStep(true);
    if (onApproveGlobal) {
      onApproveGlobal("appr-101");
    }
    setStepLogs((prev) => [
      ...prev,
      "[HUMAN SIGN-OFF] Approved by Supervisor.",
      "[DISPATCH] Customer email sent via SendGrid API.",
      "[TICKET] Zendesk ticket #4821 marked RESOLVED.",
    ]);

    await new Promise((res) => setTimeout(res, 800));
    setIsProcessingStep(false);
    setCurrentStep(6); // Completed state

    // Trigger celebratory confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleOpenDirectApprovalWindow = () => {
    onClose();
    if (onOpenApprovalsWithItem) {
      onOpenApprovalsWithItem({
        id: "appr-101",
        title: "Refund Request Requires Approval",
        category: "Refund",
        customerOrEntity: "John Doe (Enterprise Tier)",
        amount: "₹8,500",
        aiRecommendation: "Approve",
        confidence: 91,
        reasoning: "Customer experienced verified API downtime during maintenance window. Meets tier-1 SLA refund eligibility criteria.",
        riskLevel: "Low",
        status: "Pending",
        workflowId: "wf-support-01",
        workflowName: "Customer Support Ticket Resolution",
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0d0f17] border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <Play className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Live Interactive Demo
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Step {Math.min(currentStep + 1, 6)} of 6
                </span>
              </div>
              <h2 className="text-base font-bold text-white mt-0.5">
                Customer Support Ticket Resolution Workflow
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Progress Node Stepper Bar */}
          <div className="grid grid-cols-6 gap-2">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div key={idx} className="space-y-1">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    currentStep > idx || currentStep === 6
                      ? "bg-emerald-400 shadow-sm shadow-emerald-400/50"
                      : currentStep === idx
                      ? "bg-purple-500 animate-pulse"
                      : "bg-slate-800"
                  }`}
                />
                <span className="text-[9px] font-semibold text-slate-500 block truncate text-center">
                  {idx === 0
                    ? "Trigger"
                    : idx === 1
                    ? "Classify"
                    : idx === 2
                    ? "KB Search"
                    : idx === 3
                    ? "Response"
                    : idx === 4
                    ? "Risk Check"
                    : "Approval"}
                </span>
              </div>
            ))}
          </div>

          {/* Current Step Active Display */}
          {currentStep <= 4 && (
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`p-2 rounded-xl border ${
                      demoSteps[currentStep].color
                    }`}
                  >
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      {demoSteps[currentStep].title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Agent: {demoSteps[currentStep].agent}
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  Processing
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 font-mono text-xs text-emerald-400 leading-relaxed">
                {demoSteps[currentStep].payload}
              </div>
            </div>
          )}

          {/* HUMAN APPROVAL INTERCEPT MODAL (Step 4 completed -> Human in loop) */}
          {currentStep === 4 && (
            <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-900 border-2 border-amber-500/50 space-y-4 shadow-2xl animate-fade-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-6 h-6 text-amber-400" />
                  <div>
                    <h3 className="font-bold text-base text-white">
                      Human Approval Required
                    </h3>
                    <p className="text-xs text-amber-300">
                      AI Safeguard Policy Intercept: Refund exceeds ₹5,000 threshold
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  91% Confidence
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Customer:</span>
                  <span className="font-bold text-white">John Doe (Enterprise)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Requested Refund:</span>
                  <span className="font-extrabold text-amber-300">₹8,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">AI Recommendation:</span>
                  <span className="font-bold text-emerald-400">Approve</span>
                </div>
                <p className="text-slate-300 pt-1">
                  <span className="font-semibold text-slate-400">Reasoning:</span> Verified 14-min downtime incident matches Tier-1 SLA refund policy.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  id="demo-approve-btn"
                  onClick={handleApproveHumanDecision}
                  className="flex-1 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer border border-emerald-400/40"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Approve & Resume Workflow
                </button>

                <button
                  id="demo-open-approval-window-btn"
                  onClick={handleOpenDirectApprovalWindow}
                  className="flex-1 w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-500 hover:from-amber-500 hover:to-orange-500 text-amber-50 font-extrabold text-xs shadow-lg shadow-amber-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer border border-amber-400/40"
                >
                  <UserCheck className="w-4 h-4" />
                  Open in Approval Window →
                </button>
              </div>
            </div>
          )}

          {/* COMPLETED FINAL STATE */}
          {currentStep === 6 && (
            <div className="p-8 text-center rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/40 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-lg shadow-emerald-500/20">
                <Award className="w-8 h-8 animate-bounce" />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                Workflow Successfully Executed!
              </h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Customer support ticket #4821 was classified, audited against knowledge bases, human-approved, and dispatched in under 4.2 seconds!
              </p>

              <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto pt-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Time Saved</span>
                  <span className="font-bold text-emerald-400">18.5 Mins</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">AI Agents</span>
                  <span className="font-bold text-purple-300">4 Active</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-500 block">Status</span>
                  <span className="font-bold text-emerald-400">Closed</span>
                </div>
              </div>
            </div>
          )}

          {/* Real-time Execution Log Ticker */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-400 space-y-1">
            <p className="font-bold text-slate-300 uppercase text-[10px] tracking-wider mb-1">
              Execution Log Stream:
            </p>
            {stepLogs.map((log, idx) => (
              <p key={idx} className="text-emerald-400">
                {log}
              </p>
            ))}
          </div>
        </div>

        {/* Modal Controls Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {currentStep < 4 ? "Click Next to advance step" : currentStep === 4 ? "Action Required" : "Workflow Finished"}
          </span>

          <div className="flex items-center gap-2">
            {currentStep < 4 && (
              <button
                onClick={handleNextStep}
                disabled={isProcessingStep}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-lg shadow-purple-500/30 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer border border-white/20 disabled:opacity-50"
              >
                {isProcessingStep ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    <span>Advance Next Step</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}

            {currentStep === 6 && (
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-all cursor-pointer"
              >
                Close Demo
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
