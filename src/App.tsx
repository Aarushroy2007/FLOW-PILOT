import React, { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { DashboardHome } from "./components/DashboardHome";
import { WorkflowBuilder } from "./components/WorkflowBuilder";
import { WorkflowDetail } from "./components/WorkflowDetail";
import { AgentsPage } from "./components/AgentsPage";
import { ApprovalsPage } from "./components/ApprovalsPage";
import { ActivityPage } from "./components/ActivityPage";
import { AnalyticsPage } from "./components/AnalyticsPage";
import { SettingsPage } from "./components/SettingsPage";
import { DemoWorkflowModal } from "./components/DemoWorkflowModal";
import { CustomCursor } from "./components/CustomCursor";
import { AtmosphericBackground } from "./components/AtmosphericBackground";
import {
  NavigationTab,
  WorkflowItem,
  AgentItem,
  ApprovalItem,
  ActivityLogItem,
} from "./types";
import {
  INITIAL_WORKFLOWS,
  INITIAL_AGENTS,
  INITIAL_APPROVALS,
  INITIAL_ACTIVITY_LOGS,
} from "./mockData";
import { Sparkles, CheckCircle2, Download, X } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>("dashboard");
  const [workflows, setWorkflows] = useState<WorkflowItem[]>(INITIAL_WORKFLOWS);
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>("wf-support-01");
  const [agents] = useState<AgentItem[]>(INITIAL_AGENTS);
  const [approvals, setApprovals] = useState<ApprovalItem[]>(INITIAL_APPROVALS);
  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>(INITIAL_ACTIVITY_LOGS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSelectWorkflow = (workflowId: string) => {
    setSelectedWorkflowId(workflowId);
    setActiveTab("workflow-detail");
  };

  const handleSaveWorkflow = (updated: WorkflowItem) => {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === updated.id ? updated : w))
    );
    showToast(`Workflow "${updated.name}" updated successfully!`);
  };

  const handleApproveItem = (id: string) => {
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Approved" } : a))
    );
    setActivityLogs((prev) => [
      {
        id: `act-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        workflowName: "Human Approval System",
        agentName: "Aarush Roy (Human)",
        action: "Decision Approved",
        details: `Approved item ID: ${id}`,
        status: "Completed",
      },
      ...prev,
    ]);
    showToast("Decision Approved! Resuming workflow pipeline.");
  };

  const handleRejectItem = (id: string) => {
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Rejected" } : a))
    );
    setActivityLogs((prev) => [
      {
        id: `act-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        workflowName: "Human Approval System",
        agentName: "Aarush Roy (Human)",
        action: "Decision Rejected",
        details: `Rejected item ID: ${id}`,
        status: "Failed",
      },
      ...prev,
    ]);
    showToast("Decision Rejected. Workflow halted.");
  };

  const handleExportZip = () => {
    showToast("FlowPilot source code package exported successfully!");
  };

  const handleOpenApprovalsWithItem = (newItem?: Partial<ApprovalItem>) => {
    if (newItem) {
      const itemToAdd: ApprovalItem = {
        id: `appr-${Date.now()}`,
        title: newItem.title || "Human Review & Approval Required",
        category: (newItem.category as any) || "Refund",
        customerOrEntity: newItem.customerOrEntity || "Enterprise Customer / Trigger",
        amount: newItem.amount || "₹8,500",
        aiRecommendation: newItem.aiRecommendation || "Approve",
        confidence: newItem.confidence || 92,
        reasoning: newItem.reasoning || "Workflow run reached final step requiring human safety review before dispatch.",
        riskLevel: newItem.riskLevel || "High",
        status: "Pending",
        timestamp: "Just now",
        workflowId: newItem.workflowId || "wf-run-active",
        workflowName: newItem.workflowName || "Automated Workflow Run",
        details: newItem.details || {
          "Intercept Reason": "High Impact Safety Threshold",
          "Agent Confidence": "92%",
        },
      };

      setApprovals((prev) => {
        const exists = prev.some((a) => a.title === itemToAdd.title && a.status === "Pending");
        return exists ? prev : [itemToAdd, ...prev];
      });
    }
    setActiveTab("approvals");
    showToast("Connecting last step of run directly to Approval Control Center...");
  };

  const selectedWorkflow =
    workflows.find((w) => w.id === selectedWorkflowId) || workflows[0];

  const pendingApprovalsCount = approvals.filter((a) => a.status === "Pending").length;

  return (
    <div className="min-h-screen bg-[#030305] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black relative overflow-hidden">
      {/* Interactive Soft Aesthetic Glass Cursor */}
      <CustomCursor />

      {/* Advanced Atmospheric AI Command Center Background */}
      <AtmosphericBackground
        activeTab={activeTab}
        pendingApprovalsCount={pendingApprovalsCount}
        systemState={isDemoModalOpen ? "processing" : "idle"}
      />

      <div className="flex-1 flex z-10 relative">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          pendingApprovalsCount={pendingApprovalsCount}
        />

        {/* Main Workspace View */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <Header
            onRunDemo={() => setIsDemoModalOpen(true)}
            onExportZip={handleExportZip}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          {/* View Router */}
          <main className="flex-1 overflow-y-auto">
            {activeTab === "dashboard" && (
              <DashboardHome
                workflows={workflows}
                onSelectWorkflow={handleSelectWorkflow}
                onOpenBuilder={() => setActiveTab("builder")}
                onOpenApprovals={() => setActiveTab("approvals")}
                onOpenAgents={() => setActiveTab("agents")}
                pendingApprovalsCount={pendingApprovalsCount}
              />
            )}

            {activeTab === "workflows" && (
              <DashboardHome
                workflows={workflows}
                onSelectWorkflow={handleSelectWorkflow}
                onOpenBuilder={() => setActiveTab("builder")}
                onOpenApprovals={() => setActiveTab("approvals")}
                onOpenAgents={() => setActiveTab("agents")}
                pendingApprovalsCount={pendingApprovalsCount}
              />
            )}

            {activeTab === "workflow-detail" && (
              <WorkflowDetail
                workflow={selectedWorkflow}
                onBack={() => setActiveTab("dashboard")}
                onOpenBuilder={() => setActiveTab("builder")}
                onOpenApprovalsWithItem={handleOpenApprovalsWithItem}
              />
            )}

            {activeTab === "builder" && (
              <WorkflowBuilder
                workflow={selectedWorkflow}
                onSaveWorkflow={handleSaveWorkflow}
                allWorkflows={workflows}
                onSelectWorkflow={(id) => {
                  setSelectedWorkflowId(id);
                }}
              />
            )}

            {activeTab === "agents" && (
              <AgentsPage
                agents={agents}
                onOpenApprovalsWithItem={handleOpenApprovalsWithItem}
              />
            )}

            {activeTab === "approvals" && (
              <ApprovalsPage
                approvals={approvals}
                onApprove={handleApproveItem}
                onReject={handleRejectItem}
              />
            )}

            {activeTab === "activity" && <ActivityPage logs={activityLogs} />}

            {activeTab === "analytics" && <AnalyticsPage />}

            {activeTab === "settings" && (
              <SettingsPage onExportZip={handleExportZip} />
            )}
          </main>
        </div>
      </div>

      {/* Demo Workflow Modal */}
      <DemoWorkflowModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        onOpenApprovalsWithItem={handleOpenApprovalsWithItem}
        onApproveGlobal={handleApproveItem}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 glass-card bg-black/80 border-t border-white/20 border-l border-white/10 p-4 rounded-2xl shadow-2xl backdrop-blur-2xl flex items-center gap-3 text-xs text-slate-100 animate-slide-up">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white cursor-pointer ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
