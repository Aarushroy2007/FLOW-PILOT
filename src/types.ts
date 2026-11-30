export type NavigationTab =
  | "dashboard"
  | "workflows"
  | "workflow-detail"
  | "builder"
  | "agents"
  | "approvals"
  | "activity"
  | "analytics"
  | "settings";

export type WorkflowStatus = "Running" | "Paused" | "Awaiting Approval" | "Completed" | "Draft";

export interface WorkflowNodeData {
  label: string;
  type: "trigger" | "agent" | "action" | "condition" | "approval" | "notification";
  purpose?: string;
  status?: "active" | "idle" | "running" | "completed" | "awaiting";
  model?: string;
  tasksCompleted?: number;
  iconName?: string;
  config?: Record<string, any>;
}

export interface WorkflowItem {
  id: string;
  name: string;
  description: string;
  category: "Support" | "Finance" | "HR" | "Operations";
  status: WorkflowStatus;
  tasksAutomated: number;
  agentsInvolved: string[];
  lastRun: string;
  successRate: number; // percentage e.g. 98.4
  avgDuration: string;
  nodes: any[];
  edges: any[];
  createdDate: string;
}

export interface AgentItem {
  id: string;
  name: string;
  role: string;
  category: "Customer Support" | "Finance" | "HR" | "Operations" | "Risk & Decision";
  avatar: string;
  description: string;
  status: "Online" | "Busy" | "Idle";
  tasksCompleted: number;
  successRate: number;
  avgExecutionTime: string;
  model: string;
  prompt: string;
  capabilities: string[];
  color: string;
}

export interface ApprovalItem {
  id: string;
  title: string;
  category: "Refund" | "Invoice" | "HR Stipend" | "Expense" | "Security";
  customerOrEntity: string;
  amount?: string;
  aiRecommendation: "Approve" | "Reject" | "Review Required";
  confidence: number; // 0 to 100
  reasoning: string;
  riskLevel: "Low" | "Medium" | "High";
  status: "Pending" | "Approved" | "Rejected";
  timestamp: string;
  workflowId: string;
  workflowName: string;
  details?: Record<string, string>;
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  workflowName: string;
  agentName: string;
  action: string;
  details: string;
  status: "Completed" | "Running" | "Needs Approval" | "Failed";
  durationMs?: number;
}

export interface AnalyticsMetric {
  totalAutomated: number;
  timeSavedHours: number;
  activeWorkflows: number;
  pendingApprovalsCount: number;
  automationGrowthPercent: number;
  humanInterventionRate: number;
}
