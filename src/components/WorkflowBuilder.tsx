"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
  CanaryButton,
  CanaryInput,
  ButtonType,
  ButtonSize,
  colors,
} from "@canary-ui/components";
import Icon from "@mdi/react";
import {
  mdiArrowLeft,
  mdiPlusOutline,
  mdiCloseOutline,
  mdiLightningBoltOutline,
  mdiSourceBranch,
  mdiTimerOutline,
  mdiAccountOutline,
  mdiAlertOutline,
  mdiPlayOutline,
  mdiCogOutline,
  mdiContentCopy,
  mdiMinus,
  mdiPlus,
  mdiPhoneOutline,
  mdiMessageTextOutline,
  mdiCalendarOutline,
  mdiCreditCardOutline,
  mdiEmailOutline,
} from "@mdi/js";
import { WORKFLOW_TEMPLATES } from "./AgentData";

// ── Types ──

interface WorkflowNode {
  id: string;
  type: "trigger" | "action" | "condition" | "delay" | "handoff" | "notification";
  title: string;
  description: string;
  integration?: { name: string; icon: string; color: string };
  x: number;
  y: number;
}

interface Connection {
  from: string;
  to: string;
}

interface Workflow {
  id: string;
  name: string;
  nodes: WorkflowNode[];
  connections: Connection[];
}

// ── Node type config ──

const NODE_TYPES: { type: string; label: string; icon: string; color: string; bg: string }[] = [
  { type: "trigger", label: "Trigger", icon: mdiLightningBoltOutline, color: "#4A90D9", bg: "#EBF2FC" },
  { type: "action", label: "Action", icon: mdiPlayOutline, color: "#D4A017", bg: "#FDF6E3" },
  { type: "condition", label: "Condition", icon: mdiSourceBranch, color: "#9B59B6", bg: "#F3E8F9" },
  { type: "delay", label: "Delay", icon: mdiTimerOutline, color: "#7C8A96", bg: "#F0F2F4" },
  { type: "handoff", label: "Handoff", icon: mdiAccountOutline, color: "#E74C3C", bg: "#FDECEB" },
  { type: "notification", label: "Notify", icon: mdiAlertOutline, color: "#27AE60", bg: "#E8F8EF" },
];

const INTEGRATIONS = [
  { name: "PMS", icon: mdiCalendarOutline, color: "#4A90D9" },
  { name: "SMS", icon: mdiMessageTextOutline, color: "#27AE60" },
  { name: "Voice", icon: mdiPhoneOutline, color: "#9B59B6" },
  { name: "Payments", icon: mdiCreditCardOutline, color: "#D4A017" },
  { name: "Email", icon: mdiEmailOutline, color: "#E74C3C" },
];

const getNodeType = (type: string) => NODE_TYPES.find((n) => n.type === type) || NODE_TYPES[1];

// ── Build default workflows from templates ──

function buildDefaultWorkflows(): Workflow[] {
  return WORKFLOW_TEMPLATES.slice(0, 3).map((wf, wfIndex) => {
    const nodes: WorkflowNode[] = [
      {
        id: `${wf.id}-trigger`,
        type: "trigger",
        title: wf.name,
        description: wf.trigger,
        integration: INTEGRATIONS[wfIndex % INTEGRATIONS.length],
        x: 300,
        y: 60,
      },
      ...wf.steps.map((step, i) => ({
        id: `${wf.id}-step-${i}`,
        type: "action" as const,
        title: step.length > 40 ? step.slice(0, 40) + "..." : step,
        description: step,
        integration: INTEGRATIONS[(i + 1) % INTEGRATIONS.length],
        x: 300,
        y: 60 + (i + 1) * 180,
      })),
    ];
    const connections: Connection[] = nodes.slice(1).map((n, i) => ({
      from: nodes[i].id,
      to: n.id,
    }));
    return { id: wf.id, name: wf.name, nodes, connections };
  });
}

// ── Component ──

interface WorkflowBuilderProps {
  onClose: () => void;
}

export default function WorkflowBuilder({ onClose }: WorkflowBuilderProps) {
  const [workflows, setWorkflows] = useState<Workflow[]>(buildDefaultWorkflows);
  const [selectedWorkflow, setSelectedWorkflow] = useState(workflows[0]?.id || "");
  const [zoom, setZoom] = useState(100);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [draggingNode, setDraggingNode] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [editingNode, setEditingNode] = useState<string | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  // Connection wiring state
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredPort, setHoveredPort] = useState<{ nodeId: string; type: "input" | "output" } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const CARD_W = 320;
  const CARD_H_BASE = 120; // approximate card height without integration
  const CARD_H = 140; // approximate card height with integration

  const currentWorkflow = workflows.find((w) => w.id === selectedWorkflow);

  const updateNode = (nodeId: string, updates: Partial<WorkflowNode>) => {
    setWorkflows((prev) =>
      prev.map((w) =>
        w.id === selectedWorkflow
          ? { ...w, nodes: w.nodes.map((n) => (n.id === nodeId ? { ...n, ...updates } : n)) }
          : w
      )
    );
  };

  const addNode = (type: string, afterNodeId?: string) => {
    if (!currentWorkflow) return;
    const afterNode = afterNodeId
      ? currentWorkflow.nodes.find((n) => n.id === afterNodeId)
      : currentWorkflow.nodes[currentWorkflow.nodes.length - 1];
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type: type as WorkflowNode["type"],
      title: getNodeType(type).label + " Step",
      description: "Configure this step...",
      x: (afterNode?.x ?? 300),
      y: (afterNode?.y ?? 0) + 180,
      integration: INTEGRATIONS[Math.floor(Math.random() * INTEGRATIONS.length)],
    };
    const newConnection: Connection = afterNode ? { from: afterNode.id, to: newNode.id } : { from: "", to: "" };
    setWorkflows((prev) =>
      prev.map((w) =>
        w.id === selectedWorkflow
          ? {
              ...w,
              nodes: [...w.nodes, newNode],
              connections: afterNode ? [...w.connections, newConnection] : w.connections,
            }
          : w
      )
    );
  };

  const removeNode = (nodeId: string) => {
    setWorkflows((prev) =>
      prev.map((w) =>
        w.id === selectedWorkflow
          ? {
              ...w,
              nodes: w.nodes.filter((n) => n.id !== nodeId),
              connections: w.connections.filter((c) => c.from !== nodeId && c.to !== nodeId),
            }
          : w
      )
    );
  };

  const addWorkflow = () => {
    const newWf: Workflow = {
      id: `custom-${Date.now()}`,
      name: "New Workflow",
      nodes: [
        {
          id: `trigger-${Date.now()}`,
          type: "trigger",
          title: "New Trigger",
          description: "Define what starts this workflow...",
          x: 300,
          y: 60,
        },
      ],
      connections: [],
    };
    setWorkflows((prev) => [...prev, newWf]);
    setSelectedWorkflow(newWf.id);
  };

  // ── Connection wiring ──

  const handleOutputClick = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    if (connectingFrom) {
      // Already connecting — cancel
      setConnectingFrom(null);
    } else {
      // Start connecting from this output
      setConnectingFrom(nodeId);
    }
  };

  const handleInputClick = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    if (connectingFrom && connectingFrom !== nodeId) {
      // Complete the connection
      const alreadyExists = currentWorkflow?.connections.some(
        (c) => c.from === connectingFrom && c.to === nodeId
      );
      if (!alreadyExists) {
        setWorkflows((prev) =>
          prev.map((w) =>
            w.id === selectedWorkflow
              ? { ...w, connections: [...w.connections, { from: connectingFrom, to: nodeId }] }
              : w
          )
        );
      }
      setConnectingFrom(null);
    }
  };

  const removeConnection = (from: string, to: string) => {
    setWorkflows((prev) =>
      prev.map((w) =>
        w.id === selectedWorkflow
          ? { ...w, connections: w.connections.filter((c) => !(c.from === from && c.to === to)) }
          : w
      )
    );
  };

  // Port positions must match the CSS positions of the rendered port circles
  // Output port: bottom: -10 of a node div that is ~150px tall (28px badge + ~120px card)
  // Input port: top: 22px of the node div
  const NODE_TOTAL_H = 150;

  const getOutputPos = (node: WorkflowNode) => ({
    x: node.x + CARD_W / 2,
    y: node.y + NODE_TOTAL_H,
  });

  const getInputPos = (node: WorkflowNode) => ({
    x: node.x + CARD_W / 2,
    y: node.y + 22,
  });

  // ── Drag handling ──

  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    const node = currentWorkflow?.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    const scale = zoom / 100;
    setDraggingNode(nodeId);
    setDragOffset({
      x: e.clientX / scale - node.x - pan.x / scale,
      y: e.clientY / scale - node.y - pan.y / scale,
    });
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (connectingFrom) {
      // Cancel connecting on canvas click
      setConnectingFrom(null);
      return;
    }
    if (e.target === canvasRef.current || (e.target as HTMLElement).classList.contains("dot-grid")) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const scale = zoom / 100;
      if (draggingNode && currentWorkflow) {
        const newX = e.clientX / scale - dragOffset.x - pan.x / scale;
        const newY = e.clientY / scale - dragOffset.y - pan.y / scale;
        updateNode(draggingNode, { x: newX, y: newY });
      }
      if (isPanning) {
        setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
      }
      // Track mouse position for connection line preview
      if (connectingFrom && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        setMousePos({
          x: (e.clientX - rect.left - pan.x) / scale,
          y: (e.clientY - rect.top - pan.y) / scale,
        });
      }
    },
    [draggingNode, isPanning, connectingFrom, dragOffset, pan, panStart, zoom, currentWorkflow]
  );

  const handleMouseUp = useCallback(() => {
    setDraggingNode(null);
    setIsPanning(false);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  // ── SVG connector paths ──

  const renderConnections = () => {
    if (!currentWorkflow) return null;

    const makePath = (x1: number, y1: number, x2: number, y2: number) => {
      const midY = (y1 + y2) / 2;
      return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
    };

    return (
      <svg
        width="5000"
        height="5000"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          pointerEvents: "none",
          overflow: "visible",
        }}
      >
        {/* Existing connections */}
        {currentWorkflow.connections.map((conn) => {
          const fromNode = currentWorkflow.nodes.find((n) => n.id === conn.from);
          const toNode = currentWorkflow.nodes.find((n) => n.id === conn.to);
          if (!fromNode || !toNode) return null;

          const p1 = getOutputPos(fromNode);
          const p2 = getInputPos(toNode);
          const path = makePath(p1.x, p1.y, p2.x, p2.y);

          return (
            <g key={`${conn.from}-${conn.to}`}>
              <path d={path} fill="none" stroke="#D0D5DD" strokeWidth={1.5} strokeDasharray="6 4" />
              {/* Clickable hit area for deleting connection */}
              <path
                d={path}
                fill="none"
                stroke="transparent"
                strokeWidth={12}
                style={{ pointerEvents: "stroke", cursor: "pointer" }}
                onClick={() => removeConnection(conn.from, conn.to)}
              />
            </g>
          );
        })}

        {/* Temporary connection line while wiring */}
        {connectingFrom && (() => {
          const fromNode = currentWorkflow.nodes.find((n) => n.id === connectingFrom);
          if (!fromNode) return null;
          const p1 = getOutputPos(fromNode);
          const path = makePath(p1.x, p1.y, mousePos.x, mousePos.y);
          return (
            <path
              d={path}
              fill="none"
              stroke="#4A90D9"
              strokeWidth={2}
              strokeDasharray="6 4"
              opacity={0.6}
            />
          );
        })()}
      </svg>
    );
  };

  // ── Connection port circles (rendered on each node) ──

  const renderPorts = (node: WorkflowNode) => {
    const isConnecting = !!connectingFrom;
    const isSource = connectingFrom === node.id;
    const canReceive = isConnecting && !isSource;
    const isOutputHovered = hoveredPort?.nodeId === node.id && hoveredPort?.type === "output";
    const isInputHovered = hoveredPort?.nodeId === node.id && hoveredPort?.type === "input";

    return (
      <>
        {/* Input port (top center) — not on trigger nodes */}
        {node.type !== "trigger" && (
          <div
            onMouseDown={(e) => { e.stopPropagation(); handleInputClick(e, node.id); }}
            onMouseEnter={() => setHoveredPort({ nodeId: node.id, type: "input" })}
            onMouseLeave={() => setHoveredPort(null)}
            style={{
              position: "absolute",
              top: 22,
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 20,
              height: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: canReceive ? "pointer" : "default",
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: canReceive || isInputHovered ? 14 : 10,
                height: canReceive || isInputHovered ? 14 : 10,
                borderRadius: "50%",
                backgroundColor: canReceive
                  ? (isInputHovered ? "#4A90D9" : "#fff")
                  : "#fff",
                border: `2px solid ${canReceive ? "#4A90D9" : "#D0D5DD"}`,
                transition: "all 0.15s ease",
                boxShadow: isInputHovered && canReceive ? "0 0 0 4px #4A90D940" : "none",
              }}
            />
          </div>
        )}

        {/* Output port (bottom center) */}
        <div
          onMouseDown={(e) => { e.stopPropagation(); handleOutputClick(e, node.id); }}
          onMouseEnter={() => setHoveredPort({ nodeId: node.id, type: "output" })}
          onMouseLeave={() => setHoveredPort(null)}
          style={{
            position: "absolute",
            bottom: -10,
            left: "50%",
            transform: "translateX(-50%)",
            width: 20,
            height: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 20,
          }}
        >
          <div
            style={{
              width: isSource || isOutputHovered ? 14 : 10,
              height: isSource || isOutputHovered ? 14 : 10,
              borderRadius: "50%",
              backgroundColor: isSource
                ? "#4A90D9"
                : (isOutputHovered ? "#4A90D920" : "#fff"),
              border: `2px solid ${isSource || isOutputHovered ? "#4A90D9" : "#D0D5DD"}`,
              transition: "all 0.15s ease",
              boxShadow: isSource ? "0 0 0 4px #4A90D940" : "none",
            }}
          />
        </div>
      </>
    );
  };

  // ── Render node card ──

  const renderNode = (node: WorkflowNode) => {
    const nt = getNodeType(node.type);
    const isHovered = hoveredNode === node.id;
    const isEditing = editingNode === node.id;

    return (
      <div
        key={node.id}
        style={{
          position: "absolute",
          left: node.x,
          top: node.y,
          width: 320,
          zIndex: draggingNode === node.id ? 100 : 1,
          cursor: connectingFrom ? "default" : (draggingNode === node.id ? "grabbing" : "grab"),
        }}
        onMouseDown={(e) => { if (!connectingFrom) handleNodeMouseDown(e, node.id); }}
        onMouseEnter={() => setHoveredNode(node.id)}
        onMouseLeave={() => setHoveredNode(null)}
      >
        {/* Connection ports */}
        {renderPorts(node)}

        {/* Type badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "3px 10px",
            borderRadius: 12,
            backgroundColor: nt.bg,
            marginBottom: 6,
            marginLeft: 4,
          }}
        >
          <Icon path={nt.icon} size={0.45} color={nt.color} />
          <span style={{ fontSize: "11px", fontWeight: 600, color: nt.color }}>{nt.label}</span>
        </div>

        {/* Card */}
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: 8,
            boxShadow: isHovered
              ? "0 4px 20px rgba(0,0,0,0.1), 0 0 0 2px #4A90D920"
              : "0 1px 8px rgba(0,0,0,0.06)",
            overflow: "hidden",
            transition: "box-shadow 0.15s ease",
            position: "relative",
          }}
        >
          {/* Hover action buttons */}
          {isHovered && (
            <div
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                display: "flex",
                gap: 4,
                zIndex: 10,
              }}
            >
              {[
                { icon: mdiPlusOutline, action: () => addNode("action", node.id) },
                { icon: mdiCogOutline, action: () => setEditingNode(isEditing ? null : node.id) },
                { icon: mdiContentCopy, action: () => {} },
                ...(node.type !== "trigger"
                  ? [{ icon: mdiCloseOutline, action: () => removeNode(node.id) }]
                  : []),
              ].map((btn, i) => (
                <div
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    btn.action();
                  }}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 4,
                    backgroundColor: "#F5F6F8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "background-color 0.1s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#E8EAED";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#F5F6F8";
                  }}
                >
                  <Icon path={btn.icon} size={0.5} color="#667085" />
                </div>
              ))}
            </div>
          )}

          {/* Body */}
          <div style={{ padding: "16px 18px" }}>
            <div
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "#1D2939",
                marginBottom: 6,
                paddingRight: isHovered ? 100 : 0,
              }}
            >
              {node.title}
            </div>
            {isEditing ? (
              <div onClick={(e) => e.stopPropagation()}>
                <CanaryInput
                  value={node.description}
                  onChange={(e) => updateNode(node.id, { description: e.target.value })}
                  placeholder="Describe this step..."
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setEditingNode(null);
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  fontSize: "13px",
                  color: "#667085",
                  lineHeight: "19px",
                }}
              >
                {node.description}
              </div>
            )}
          </div>

          {/* Integration badge */}
          {node.integration && (
            <div
              style={{
                padding: "8px 18px 12px",
                borderTop: "1px solid #F2F4F7",
              }}
            >
              <div className="flex items-center gap-2">
                <Icon path={node.integration.icon} size={0.5} color={node.integration.color} />
                <span style={{ fontSize: "12px", fontWeight: 500, color: "#667085" }}>
                  {node.integration.name}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)", margin: "-24px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          borderBottom: "1px solid #E8EAED",
          backgroundColor: "#fff",
          zIndex: 20,
        }}
      >
        <div className="flex items-center gap-3">
          <CanaryButton
            type={ButtonType.ICON_SECONDARY}
            icon={<Icon path={mdiArrowLeft} size={0.8} />}
            onClick={onClose}
          />
          <div>
            <div style={{ fontSize: "16px", fontWeight: 600, color: "#1D2939" }}>
              Workflow Builder
            </div>
            <div style={{ fontSize: "12px", color: "#98A2B3" }}>
              Design multi-step processes your agent executes autonomously
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Workflow list sidebar */}
        <div
          style={{
            width: 220,
            borderRight: "1px solid #E8EAED",
            padding: "12px 8px",
            overflowY: "auto",
            flexShrink: 0,
            backgroundColor: "#FAFBFC",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "#98A2B3",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              padding: "4px 12px",
              marginBottom: 4,
            }}
          >
            Workflows
          </div>
          {workflows.map((wf) => (
            <div
              key={wf.id}
              onClick={() => setSelectedWorkflow(wf.id)}
              style={{
                padding: "10px 12px",
                borderRadius: 8,
                cursor: "pointer",
                backgroundColor: selectedWorkflow === wf.id ? "#EBF2FC" : "transparent",
                marginBottom: 2,
                transition: "background-color 0.1s",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: selectedWorkflow === wf.id ? 600 : 400,
                  color: selectedWorkflow === wf.id ? "#4A90D9" : "#475467",
                }}
              >
                {wf.name}
              </div>
              <div style={{ fontSize: "10px", color: "#98A2B3" }}>
                {wf.nodes.length} steps
              </div>
            </div>
          ))}
          <div style={{ padding: "8px 4px" }}>
            <CanaryButton
              type={ButtonType.TEXT}
              size={ButtonSize.COMPACT}
              onClick={addWorkflow}
              icon={<Icon path={mdiPlusOutline} size={0.6} />}
              isExpanded
            >
              Add Workflow
            </CanaryButton>
          </div>

          {/* Node types palette */}
          <div
            style={{
              marginTop: 16,
              borderTop: "1px solid #E8EAED",
              paddingTop: 12,
            }}
          >
            <div
              style={{
                fontSize: "11px",
                fontWeight: 600,
                color: "#98A2B3",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                padding: "0 12px",
                marginBottom: 8,
              }}
            >
              Add Step
            </div>
            {NODE_TYPES.filter((nt) => nt.type !== "trigger").map((nt) => (
              <div
                key={nt.type}
                onClick={() => addNode(nt.type)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 12px",
                  borderRadius: 8,
                  cursor: "pointer",
                  marginBottom: 2,
                  transition: "background-color 0.1s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#F2F4F7";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 4,
                    backgroundColor: nt.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon path={nt.icon} size={0.5} color={nt.color} />
                </div>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "#475467" }}>
                  {nt.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div
          ref={canvasRef}
          style={{
            flex: 1,
            position: "relative",
            overflow: "hidden",
            cursor: connectingFrom ? "crosshair" : (isPanning ? "grabbing" : "default"),
            userSelect: "none",
          }}
          onMouseDown={handleCanvasMouseDown}
        >
          {/* Dot grid background */}
          <div
            className="dot-grid"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `radial-gradient(circle, #D0D5DD 1px, transparent 1px)`,
              backgroundSize: `${20 * (zoom / 100)}px ${20 * (zoom / 100)}px`,
              backgroundPosition: `${pan.x}px ${pan.y}px`,
            }}
          />

          {/* Transformed content layer */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              transformOrigin: "0 0",
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})`,
            }}
          >
            {currentWorkflow && (
              <>
                {renderConnections()}
                {currentWorkflow.nodes.map(renderNode)}
              </>
            )}
          </div>

          {/* Connecting mode indicator */}
          {connectingFrom && (
            <div
              style={{
                position: "absolute",
                top: 16,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: "#4A90D9",
                color: "#fff",
                borderRadius: 8,
                padding: "8px 16px",
                boxShadow: "0 2px 12px rgba(74,144,217,0.3)",
                zIndex: 10,
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#fff", animation: "pulse 1.5s infinite" }} />
              Click an input port to connect — or click canvas to cancel
            </div>
          )}

          {/* Zoom controls */}
          <div
            style={{
              position: "absolute",
              bottom: 20,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "#fff",
              borderRadius: 8,
              padding: "6px 12px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              zIndex: 10,
            }}
          >
            <div
              onClick={() => setZoom((z) => Math.max(25, z - 10))}
              style={{ cursor: "pointer", padding: 4 }}
            >
              <Icon path={mdiMinus} size={0.65} color="#667085" />
            </div>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#475467",
                minWidth: 40,
                textAlign: "center",
              }}
            >
              {zoom}%
            </span>
            <div
              onClick={() => setZoom((z) => Math.min(200, z + 10))}
              style={{ cursor: "pointer", padding: 4 }}
            >
              <Icon path={mdiPlus} size={0.65} color="#667085" />
            </div>
          </div>
        </div>

        {/* AI Chat Sidebar */}
        <div
          style={{
            width: 320,
            borderLeft: "1px solid #E8EAED",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#fff",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              padding: "12px 16px",
              borderBottom: "1px solid #E8EAED",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: 4,
                backgroundColor: "#EBF2FC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon path={mdiLightningBoltOutline} size={0.5} color="#4A90D9" />
            </div>
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#1D2939" }}>
              AI Workflow Assistant
            </span>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                padding: "10px 14px",
                borderRadius: "14px 14px 14px 4px",
                backgroundColor: "#F2F4F7",
                fontSize: "13px",
                color: "#1D2939",
                lineHeight: "19px",
              }}
            >
              I can help you build workflows. Try describing what you want:
            </div>
            <div
              style={{
                padding: "10px 14px",
                borderRadius: "14px 14px 14px 4px",
                backgroundColor: "#F2F4F7",
                fontSize: "13px",
                color: "#667085",
                lineHeight: "19px",
              }}
            >
              <div style={{ fontWeight: 500, color: "#1D2939", marginBottom: 6 }}>Examples:</div>
              <div style={{ marginBottom: 4 }}>&bull; &quot;When a guest emails about booking, negotiate the rate, collect payment, and create the reservation&quot;</div>
              <div style={{ marginBottom: 4 }}>&bull; &quot;Add a condition after step 2 to check if the guest is a VIP&quot;</div>
              <div>&bull; &quot;Add a handoff step if the complaint severity is high&quot;</div>
            </div>

            <div
              style={{
                alignSelf: "flex-end",
                maxWidth: "85%",
                padding: "10px 14px",
                borderRadius: "14px 14px 4px 14px",
                backgroundColor: "#4A90D9",
                fontSize: "13px",
                color: "#fff",
                lineHeight: "19px",
              }}
            >
              After checking availability, add a condition: if no rooms available, suggest alternate dates. Otherwise continue to payment.
            </div>
            <div
              style={{
                padding: "10px 14px",
                borderRadius: "14px 14px 14px 4px",
                backgroundColor: "#F2F4F7",
                fontSize: "13px",
                color: "#1D2939",
                lineHeight: "19px",
              }}
            >
              Done! I added a <strong>Condition</strong> node after &quot;Check availability in PMS&quot; with two branches:
              <div style={{ marginTop: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#27AE60" }} />
                  <span>Available → Continue to &quot;Send payment link&quot;</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#E74C3C" }} />
                  <span>Not available → &quot;Suggest alternate dates&quot; (new action)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Input */}
          <div
            style={{
              padding: "12px 16px",
              paddingBottom: 60,
              borderTop: "1px solid #E8EAED",
              display: "flex",
              gap: 8,
              alignItems: "center",
            }}
          >
            <input
              type="text"
              placeholder="Describe what to build..."
              style={{
                flex: 1,
                border: "1px solid #E8EAED",
                borderRadius: 8,
                padding: "0 12px",
                fontSize: "13px",
                outline: "none",
                fontFamily: "inherit",
                height: 36,
                boxSizing: "border-box",
                backgroundColor: "#F9FAFB",
                color: "#1D2939",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "#4A90D9"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "#E8EAED"; }}
            />
            <button
              style={{
                height: 36,
                padding: "0 14px",
                borderRadius: 8,
                border: "none",
                backgroundColor: "#4A90D9",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
