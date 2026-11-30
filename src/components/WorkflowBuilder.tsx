import React, { useState, useCallback, useMemo } from "react";
import {
  ReactFlow,
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  Node,
  Edge,
  NodeChange,
  EdgeChange,
  Connection,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { CustomWorkflowNode } from "./WorkflowNodes";
import { AgentResultCard } from "./AgentResultCard";
import {
  Plus,
  Play,
  Save,
  Sparkles,
  Bot,
  Zap,
  UserCheck,
  ShieldAlert,
  Bell,
  SlidersHorizontal,
  X,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { WorkflowItem } from "../types";

interface WorkflowBuilderProps {
  workflow?: WorkflowItem;
  onSaveWorkflow: (updated: WorkflowItem) => void;
  allWorkflows: WorkflowItem[];
  onSelectWorkflow: (id: string) => void;
}

export const WorkflowBuilder: React.FC<WorkflowBuilderProps> = ({
  workflow,
  onSaveWorkflow,
  allWorkflows,
  onSelectWorkflow,
}) => {
  const nodeTypes = useMemo(
    () => ({
      triggerNode: CustomWorkflowNode,
      agentNode: CustomWorkflowNode,
      actionNode: CustomWorkflowNode,
      conditionNode: CustomWorkflowNode,
      approvalNode: CustomWorkflowNode,
      notificationNode: CustomWorkflowNode,
    }),
    []
  );

  const initialNodes: Node[] = workflow?.nodes || [
    {
      id: "node-1",
      type: "triggerNode",
      position: { x: 250, y: 50 },
      data: {
        label: "Incoming Customer Ticket",
        type: "trigger",
        purpose: "Triggers on Zendesk or Webhook payload",
        status: "active",
      },
    },
    {
      id: "node-2",
      type: "agentNode",
      position: { x: 250, y: 180 },
      data: {
        label: "Ticket Classification Agent",
        type: "agent",
        purpose: "Classifies ticket intent, priority & customer tier",
        status: "active",
        model: "standard-agent-v1",
      },
    },
    {
      id: "node-3",
      type: "agentNode",
      position: { x: 250, y: 310 },
      data: {
        label: "Knowledge Base Agent",
        type: "agent",
        purpose: "Searches vector docs & SLA guidelines",
        status: "active",
        model: "standard-agent-v1",
      },
    },
    {
      id: "node-4",
      type: "approvalNode",
      position: { x: 250, y: 440 },
      data: {
        label: "Human Approval Check",
        type: "approval",
        purpose: "Requires supervisor sign-off if refund > threshold",
        status: "awaiting",
      },
    },
  ];

  const initialEdges: Edge[] = workflow?.edges || [
    { id: "e1-2", source: "node-1", target: "node-2", animated: true },
    { id: "e2-3", source: "node-2", target: "node-3", animated: true },
    { id: "e3-4", source: "node-3", target: "node-4", animated: true },
  ];

  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [testOutput, setTestOutput] = useState<string | null>(null);
  const [isTestingAgent, setIsTestingAgent] = useState(false);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    []
  );

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  };

  const addNode = (nodeType: string, label: string, purpose: string) => {
    const id = `node-${Date.now()}`;
    const newNode: Node = {
      id,
      type: `${nodeType}Node`,
      position: { x: 250, y: nodes.length * 120 + 50 },
      data: {
        label,
        type: nodeType,
        purpose,
        status: "active",
        model: nodeType === "agent" ? "standard-agent-v1" : undefined,
      },
    };
    setNodes((nds) => [...nds, newNode]);
    if (nodes.length > 0) {
      const lastNode = nodes[nodes.length - 1];
      setEdges((eds) => [
        ...eds,
        { id: `e-${lastNode.id}-${id}`, source: lastNode.id, target: id, animated: true },
      ]);
    }
  };

  // Run Test Execution Animation
  const runSimulation = async () => {
    setIsSimulating(true);
    for (let i = 0; i < nodes.length; i++) {
      const currId = nodes[i].id;
      setNodes((nds) =>
        nds.map((n) =>
          n.id === currId ? { ...n, data: { ...n.data, status: "running" } } : n
        )
      );
      await new Promise((res) => setTimeout(res, 800));
      setNodes((nds) =>
        nds.map((n) =>
          n.id === currId ? { ...n, data: { ...n.data, status: "completed" } } : n
        )
      );
    }
    setIsSimulating(false);
  };

  // Test Node Live with AI Engine
  const [testResultObj, setTestResultObj] = useState<any>(null);

  const handleTestAgentNode = async () => {
    if (!selectedNode) return;
    setIsTestingAgent(true);
    setTestResultObj(null);
    setTestOutput(null);
    try {
      const res = await fetch("/api/agents/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentType: selectedNode.data.label || "Support Agent",
          inputData: { prompt: "Test run from Workflow Builder editor" },
          workflowContext: { workflowName: workflow?.name || "Support Resolution" },
        }),
      });
      const data = await res.json();
      setTestResultObj(data);
    } catch (e: any) {
      setTestOutput("Execution error: " + e.message);
    } finally {
      setIsTestingAgent(false);
    }
  };

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col bg-[#090a0f]">
      {/* Top Builder Control Header */}
      <div className="px-6 py-4 border-b border-slate-800 bg-[#0d0f17] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
            Workflow Builder
          </span>
          <h2 className="text-lg font-bold text-white">
            {workflow ? workflow.name : "Custom Automation Pipeline"}
          </h2>
        </div>

        {/* Template Quick Switcher */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 hidden sm:inline">Templates:</span>
          <select
            onChange={(e) => onSelectWorkflow(e.target.value)}
            value={workflow?.id || ""}
            className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-purple-500"
          >
            {allWorkflows.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>

          {/* Simulate Execution */}
          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
          >
            {isSimulating ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{isSimulating ? "Simulating..." : "Simulate Flow"}</span>
          </button>

          {/* Save Workflow */}
          <button
            onClick={() =>
              onSaveWorkflow({
                ...(workflow || allWorkflows[0]),
                nodes,
                edges,
              })
            }
            className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 shadow-md shadow-purple-600/30 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Pipeline</span>
          </button>
        </div>
      </div>

      {/* Main Flow Editor Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Palette Side Panel */}
        <div className="w-60 bg-[#0d0f17]/95 border-r border-slate-800/80 p-4 space-y-4 overflow-y-auto shrink-0 z-10">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Add Workflow Node
          </p>

          <div className="space-y-2">
            <button
              onClick={() => addNode("trigger", "Webhook Trigger", "Receives external API payload")}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-left text-xs text-slate-200 flex items-center gap-2.5 transition-all group cursor-pointer"
            >
              <div className="p-1.5 rounded bg-cyan-500/10 text-cyan-400">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-200 group-hover:text-cyan-300">
                  Trigger
                </p>
                <p className="text-[10px] text-slate-500">Event starter</p>
              </div>
            </button>

            <button
              onClick={() => addNode("agent", "AI Reasoning Agent", "Performs autonomous reasoning task")}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 text-left text-xs text-slate-200 flex items-center gap-2.5 transition-all group cursor-pointer"
            >
              <div className="p-1.5 rounded bg-purple-500/10 text-purple-400">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-200 group-hover:text-purple-300">
                  AI Agent
                </p>
                <p className="text-[10px] text-slate-500">Smart Reasoning</p>
              </div>
            </button>

            <button
              onClick={() =>
                addNode("approval", "Human Decision Gate", "Requires manual sign-off")
              }
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-fuchsia-500/50 text-left text-xs text-slate-200 flex items-center gap-2.5 transition-all group cursor-pointer"
            >
              <div className="p-1.5 rounded bg-fuchsia-500/10 text-fuchsia-400">
                <UserCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-200 group-hover:text-fuchsia-300">
                  Human Approval
                </p>
                <p className="text-[10px] text-slate-500">Safeguard Gate</p>
              </div>
            </button>

            <button
              onClick={() => addNode("condition", "Logic Branch", "Checks risk thresholds")}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-left text-xs text-slate-200 flex items-center gap-2.5 transition-all group cursor-pointer"
            >
              <div className="p-1.5 rounded bg-amber-500/10 text-amber-400">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-200 group-hover:text-amber-300">
                  Condition Check
                </p>
                <p className="text-[10px] text-slate-500">Rule Evaluator</p>
              </div>
            </button>

            <button
              onClick={() => addNode("action", "Execute Action", "Dispatches API response")}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-left text-xs text-slate-200 flex items-center gap-2.5 transition-all group cursor-pointer"
            >
              <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-400">
                <Play className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-200 group-hover:text-emerald-300">
                  Action
                </p>
                <p className="text-[10px] text-slate-500">System Execution</p>
              </div>
            </button>
          </div>

          <div className="pt-4 border-t border-slate-800/80">
            <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-800/40 text-[11px] text-purple-200 shadow-sm">
              <p className="font-semibold flex items-center gap-1.5 text-purple-300">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Human in the Loop
              </p>
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                Connect a Human Approval node before sensitive actions to mandate supervisor sign-off.
              </p>
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 h-full relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            className="bg-[#07080d]"
          >
            <Background color="#475569" variant={BackgroundVariant.Dots} gap={24} size={1.5} />
            <Controls className="!bg-slate-900/90 !border-slate-800 !text-white !rounded-xl overflow-hidden shadow-xl" />
          </ReactFlow>
        </div>

        {/* Right Inspector Drawer */}
        {selectedNode && (
          <div className="w-80 bg-[#090b12]/95 border-l border-slate-800/80 p-5 overflow-y-auto shrink-0 z-20 space-y-5 backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-purple-400" />
                <h3 className="font-bold text-sm text-white">Node Inspector</h3>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 font-medium block mb-1">
                  Node Label
                </label>
                <input
                  type="text"
                  value={selectedNode.data.label}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedNode((prev) =>
                      prev ? { ...prev, data: { ...prev.data, label: val } } : null
                    );
                    setNodes((nds) =>
                      nds.map((n) =>
                        n.id === selectedNode.id
                          ? { ...n, data: { ...n.data, label: val } }
                          : n
                      )
                    );
                  }}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-slate-400 font-medium block mb-1">
                  Purpose / Responsibility
                </label>
                <textarea
                  rows={3}
                  value={selectedNode.data.purpose || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedNode((prev) =>
                      prev ? { ...prev, data: { ...prev.data, purpose: val } } : null
                    );
                    setNodes((nds) =>
                      nds.map((n) =>
                        n.id === selectedNode.id
                          ? { ...n, data: { ...n.data, purpose: val } }
                          : n
                      )
                    );
                  }}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              {selectedNode.data.type === "agent" && (
                <div>
                  <label className="text-slate-400 font-medium block mb-1">
                    AI Execution Model
                  </label>
                  <select
                    value={selectedNode.data.model || "standard-agent-v1"}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedNode((prev) =>
                        prev ? { ...prev, data: { ...prev.data, model: val } } : null
                      );
                      setNodes((nds) =>
                        nds.map((n) =>
                          n.id === selectedNode.id
                            ? { ...n, data: { ...n.data, model: val } }
                            : n
                        )
                      );
                    }}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-purple-500"
                  >
                    <option value="standard-agent-v1">standard-agent-v1 (Fast Reasoning)</option>
                    <option value="advanced-reasoning-v2">advanced-reasoning-v2 (Complex Logic)</option>
                  </select>
                </div>
              )}

              {/* Test Agent Step Button */}
              <div className="pt-2">
                <button
                  onClick={handleTestAgentNode}
                  disabled={isTestingAgent}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-600/30"
                >
                  {isTestingAgent ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>Test Node Execution</span>
                </button>

                {(isTestingAgent || testResultObj || testOutput) && (
                  <div className="mt-4">
                    <AgentResultCard
                      agentName={selectedNode.data.label || "Support Agent"}
                      isLoading={isTestingAgent}
                      resultData={testResultObj}
                      mode={testResultObj?.mode || "live_gemini"}
                      error={testOutput?.startsWith("Execution error") ? testOutput : null}
                      onRetry={handleTestAgentNode}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
