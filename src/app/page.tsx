"use client";

import { useState } from "react";
import {
  CanaryAppShell,
  SidebarVariant,
  ButtonType,
  ButtonSize,
  ButtonColor,
  IconPosition,
  CanaryButton,
  standardSettingsSidebarSections,
  createSidebarTab,
  addProduct,
  colors,
} from "@canary-ui/components";
import Icon from "@mdi/react";
import {
  mdiArrowLeft,
  mdiRobotOutline,
  mdiCogOutline,
  mdiMessageTextOutline,
  mdiWhatsapp,
  mdiEarth,
  mdiSitemapOutline,
  mdiLightningBoltOutline,
  mdiChevronRight,
  mdiPlayOutline,
} from "@mdi/js";
import AgentListPage from "../components/AgentListPage";
import AgentBuilder from "../components/AgentBuilder";
import WorkflowBuilder from "../components/WorkflowBuilder";
import { SAMPLE_AGENTS, Agent, WORKFLOW_TEMPLATES } from "../components/AgentData";
import { CAPABILITY_CATEGORIES, CapabilityItem } from "../components/CapabilityPalette";

const aiAgentsTab = createSidebarTab(
  "ai-agents",
  "AI Agents",
  <Icon path={mdiRobotOutline} size={1} />
);

const settingsSections = addProduct(
  standardSettingsSidebarSections,
  aiAgentsTab,
  { sectionId: "general-settings-section", insertAfter: "devices" }
);

type View = "list" | "builder" | "detail" | "workflows";

export default function SettingsPage() {
  const [selectedItem, setSelectedItem] = useState("ai-agents");
  const [view, setView] = useState<View>("list");
  const [agents, setAgents] = useState<Agent[]>(SAMPLE_AGENTS);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const handleHire = () => setView("builder");
  const handleCloseBuilder = () => setView("list");
  const handleComplete = () => {
    setView("list");
  };
  const handleAgentClick = (agent: Agent) => {
    setSelectedAgent(agent);
    setView("detail");
  };

  const renderContent = () => {
    if (selectedItem !== "ai-agents") {
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "50vh",
            color: colors.colorBlack4,
            fontSize: "14px",
          }}
        >
          {selectedItem.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())} settings
        </div>
      );
    }

    switch (view) {
      case "builder":
        return (
          <AgentBuilder onClose={handleCloseBuilder} onComplete={handleComplete} />
        );
      case "workflows":
        return (
          <WorkflowBuilder onClose={() => setView("detail")} />
        );
      case "detail":
        return selectedAgent ? (
          <AgentDetail agent={selectedAgent} onBack={() => setView("list")} onViewWorkflows={() => setView("workflows")} />
        ) : null;
      default:
        return (
          <AgentListPage
            agents={agents}
            onCreateClick={handleHire}
            onAgentClick={handleAgentClick}
          />
        );
    }
  };

  return (
    <CanaryAppShell
      sidebarVariant={SidebarVariant.SETTINGS}
      sidebarSections={settingsSections}
      sidebarTitle="Settings"
      sidebarBackButton={
        <CanaryButton
          type={ButtonType.TEXT}
          color={ButtonColor.WHITE}
          icon={<Icon path={mdiArrowLeft} size={1} />}
          iconPosition={IconPosition.LEFT}
          onClick={() => console.log("Back clicked")}
        >
          Back
        </CanaryButton>
      }
      selectedSidebarItemId={selectedItem}
      onSidebarItemClick={(id) => {
        setSelectedItem(id);
        setView("list");
      }}
      propertyName="Statler New York"
      userProfile={{ name: "Theresa Webb", role: "Front Desk" }}
      reservationStatus={{ label: "Reservations", isConnected: true }}
      contentPadding="medium"
      contentBackground={colors.colorBlack8}
    >
      {renderContent()}
    </CanaryAppShell>
  );
}

// Map each sample agent to their capabilities
const AGENT_CAPABILITIES: Record<string, string[]> = {
  "1": ["hotel-info", "google-maps", "handoff", "make-reservation", "lookup-reservation", "inbound-calls", "call-transfer", "service-requests"],
  "2": ["hotel-info", "google-maps", "handoff", "send-confirmation", "follow-up", "service-requests", "offer-upgrades", "feedback"],
  "3": ["hotel-info", "handoff", "make-reservation", "lookup-reservation", "modify-reservation", "send-confirmation", "payment-link", "offer-upgrades"],
  "4": ["hotel-info", "google-maps", "handoff", "make-reservation", "lookup-reservation", "send-confirmation", "service-requests", "offer-upgrades", "feedback", "follow-up"],
};

const allCapabilities = CAPABILITY_CATEGORIES.flatMap((cat) => cat.items);

const tierColors: Record<string, { border: string; bg: string }> = {
  foundation: { border: colors.colorLightGreen1, bg: colors.colorLightGreen5 },
  core: { border: colors.colorBlueCanary1, bg: colors.colorBlueCanary5 },
  premium: { border: colors.colorWheat1, bg: colors.colorWheat5 },
  voice: { border: colors.colorPurple1, bg: colors.colorPurple5 },
};

// Personality config per agent
const AGENT_PERSONALITY: Record<string, { tone: string; prompt: string; languages: string[] }> = {
  "1": {
    tone: "Natural — Friendly, brand-neutral tone",
    prompt: "Always greet callers warmly. Use the guest\'s full name when available. Keep responses concise on the phone — avoid long-winded answers.",
    languages: ["English", "Spanish"],
  },
  "2": {
    tone: "Casual — Relaxed, boutique tone",
    prompt: "Use a friendly, approachable tone in text messages. Keep messages short. Use emojis sparingly. Always end with an offer to help further.",
    languages: ["English", "French", "Mandarin"],
  },
  "3": {
    tone: "Formal — Professional, luxury tone",
    prompt: "Maintain a professional and courteous tone in all reservation communications. Address guests by title and last name. Confirm all details before finalizing.",
    languages: ["English"],
  },
  "4": {
    tone: "Natural — Friendly, brand-neutral tone",
    prompt: "Be helpful and conversational. Answer questions quickly and offer to help with bookings. Use the guest's name when available. Keep responses concise for chat format.",
    languages: ["English", "Spanish", "French", "Mandarin", "Japanese"],
  },
};

function AgentDetail({
  agent,
  onBack,
  onViewWorkflows,
}: {
  agent: Agent;
  onBack: () => void;
  onViewWorkflows: () => void;
}) {
  const capIds = AGENT_CAPABILITIES[agent.id] || [];
  const caps = capIds
    .map((id) => allCapabilities.find((c) => c.id === id))
    .filter(Boolean) as CapabilityItem[];
  const personality = AGENT_PERSONALITY[agent.id];
  const agentWorkflows = WORKFLOW_TEMPLATES.slice(0, agent.id === "1" ? 2 : agent.id === "2" ? 3 : 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)", margin: "-24px", overflow: "hidden" }}>
      <div
        style={{
          flexShrink: 0,
          backgroundColor: colors.colorWhite,
          padding: "12px 24px",
          borderBottom: `1px solid ${colors.colorBlack6}`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <CanaryButton
          type={ButtonType.ICON_SECONDARY}
          icon={<Icon path={mdiArrowLeft} size={0.9} />}
          onClick={onBack}
        />
        <div>
          <div style={{ fontSize: "15px", fontWeight: 600, color: colors.colorBlack1 }}>
            {agent.name}
          </div>
          <span style={{ fontSize: "12px", color: colors.colorBlack4 }}>
            {agent.role} · Created {agent.createdAt}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
      {/* Left column — agent details */}
      <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
          marginBottom: 24,
        }}
      >
        {[
          { label: "Status", value: agent.status === "active" ? "Active" : "Paused", color: agent.status === "active" ? colors.colorLightGreen1 : colors.colorWheat1 },
          { label: "Interactions (24h)", value: String(agent.interactions24h), color: colors.colorBlack1 },
          { label: "Resolution Rate", value: `${agent.resolutionRate}%`, color: agent.resolutionRate >= 90 ? colors.colorLightGreen1 : colors.colorBlack1 },
          { label: "Autonomy", value: agent.autonomy, color: colors.colorBlack1 },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              backgroundColor: colors.colorWhite,
              borderRadius: 8,
              padding: "16px 20px",
              border: `1px solid ${colors.colorBlack7}`,
            }}
          >
            <div style={{ fontSize: "11px", color: colors.colorBlack4, marginBottom: 4 }}>
              {stat.label}
            </div>
            <div style={{ fontSize: "22px", fontWeight: 600, color: stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Personality + Channels + Activity */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 24,
        }}
      >
        {/* Personality */}
        {personality && (
          <div
            style={{
              backgroundColor: colors.colorWhite,
              borderRadius: 8,
              padding: 20,
              border: `1px solid ${colors.colorBlack7}`,
              gridColumn: "1 / -1",
            }}
          >
            <h3 style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 14px" }}>
              Personality & Voice
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: colors.colorBlack4, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>
                  Tone
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: colors.colorBlack1,
                    padding: "8px 12px",
                    borderRadius: 8,
                    backgroundColor: colors.colorBlack8,
                    border: `1px solid ${colors.colorBlack7}`,
                  }}
                >
                  {personality.tone}
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: colors.colorBlack4, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>
                  Languages
                </div>
                <div className="flex flex-wrap gap-2">
                  {personality.languages.map((lang) => (
                    <div
                      key={lang}
                      style={{
                        fontSize: "12px",
                        padding: "6px 12px",
                        borderRadius: 4,
                        backgroundColor: colors.colorPurple5,
                        color: colors.colorPurple1,
                        fontWeight: 500,
                      }}
                    >
                      {lang}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <div style={{ fontSize: "11px", fontWeight: 600, color: colors.colorBlack4, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>
                  Voice Prompt
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: colors.colorBlack2,
                    padding: "10px 14px",
                    borderRadius: 8,
                    backgroundColor: colors.colorBlack8,
                    border: `1px solid ${colors.colorBlack7}`,
                    lineHeight: "20px",
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{personality.prompt}&rdquo;
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Channels */}
        <div
          style={{
            backgroundColor: colors.colorWhite,
            borderRadius: 8,
            padding: 20,
            border: `1px solid ${colors.colorBlack7}`,
          }}
        >
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 12px" }}>
            Active Channels
          </h3>
          <div className="flex flex-wrap gap-2">
            {agent.channels.map((ch) => (
              <div
                key={ch}
                style={{
                  fontSize: "12px",
                  padding: "6px 12px",
                  borderRadius: 4,
                  backgroundColor: colors.colorBlueDark5,
                  color: colors.colorBlueDark1,
                  fontWeight: 500,
                }}
              >
                {ch.toUpperCase()}
              </div>
            ))}
          </div>
        </div>

        {/* Activity */}
        <div
          style={{
            backgroundColor: colors.colorWhite,
            borderRadius: 8,
            padding: 20,
            border: `1px solid ${colors.colorBlack7}`,
          }}
        >
          <h3 style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 12px" }}>
            Recent Activity
          </h3>
          {[
            { time: "2 min ago", text: "Handled phone call — reservation inquiry" },
            { time: "8 min ago", text: "Answered FAQ — parking directions" },
            { time: "15 min ago", text: "Escalated — guest complaint about noise" },
          ].map((activity, i) => (
            <div
              key={i}
              style={{
                padding: "8px 0",
                borderBottom: i < 2 ? `1px solid ${colors.colorBlack8}` : "none",
              }}
            >
              <div style={{ fontSize: "12px", color: colors.colorBlack4 }}>{activity.time}</div>
              <div style={{ fontSize: "13px", color: colors.colorBlack2 }}>{activity.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Chat Sessions */}
      <div
        style={{
          backgroundColor: colors.colorWhite,
          borderRadius: 8,
          border: `1px solid ${colors.colorBlack7}`,
          marginBottom: 24,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "14px 20px",
            borderBottom: `1px solid ${colors.colorBlack7}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="flex items-center gap-2">
            <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.colorLightGreen1, animation: "pulse 2s infinite" }} />
            <h3 style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1, margin: 0 }}>
              Live Sessions
            </h3>
            <span style={{ fontSize: "12px", color: colors.colorBlack4 }}>
              3 active
            </span>
          </div>
        </div>

        {[
          {
            guest: "Sarah Chen",
            room: "Room 412",
            channel: "SMS",
            channelIcon: mdiMessageTextOutline,
            duration: "4 min",
            status: "Responding",
            statusColor: colors.colorLightGreen1,
            messages: [
              { from: "guest", text: "Hi, can I get extra towels sent to my room?" },
              { from: "agent", text: "Of course, Sarah! I'll have extra towels sent to Room 412 right away. Is there anything else you need?" },
              { from: "guest", text: "Also, what time does the pool close tonight?" },
            ],
          },
          {
            guest: "Michael Torres",
            room: "Room 718",
            channel: "WhatsApp",
            channelIcon: mdiWhatsapp,
            duration: "12 min",
            status: "Waiting for guest",
            statusColor: colors.colorWheat1,
            messages: [
              { from: "guest", text: "I'd like to extend my stay by one night" },
              { from: "agent", text: "I'd be happy to help you extend your stay, Michael. Let me check availability for tomorrow night... Great news — Room 718 is available. The rate would be $289. Shall I go ahead and extend your reservation?" },
            ],
          },
          {
            guest: "Emma Wilson",
            room: "Room 205",
            channel: "OTA",
            channelIcon: mdiEarth,
            duration: "1 min",
            status: "Responding",
            statusColor: colors.colorLightGreen1,
            messages: [
              { from: "guest", text: "Is early check-in available? Our flight arrives at 10am" },
            ],
          },
        ].map((session, i) => (
          <div
            key={i}
            style={{
              padding: "16px 20px",
              borderBottom: i < 2 ? `1px solid ${colors.colorBlack7}` : "none",
              cursor: "pointer",
              transition: "background-color 0.1s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = colors.colorBlack8; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
          >
            {/* Session header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div className="flex items-center gap-3">
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: colors.colorBlueDark5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: colors.colorBlueDark1,
                  }}
                >
                  {session.guest.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: colors.colorBlack1 }}>
                    {session.guest}
                  </div>
                  <div className="flex items-center gap-2" style={{ fontSize: "11px", color: colors.colorBlack4 }}>
                    <span>{session.room}</span>
                    <span>·</span>
                    <Icon path={session.channelIcon} size={0.45} color={colors.colorBlack4} />
                    <span>{session.channel}</span>
                    <span>·</span>
                    <span>{session.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <div style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: session.statusColor }} />
                <span style={{ fontSize: "11px", color: colors.colorBlack3, fontWeight: 500 }}>
                  {session.status}
                </span>
              </div>
            </div>

            {/* Message preview */}
            <div style={{ paddingLeft: 44, display: "flex", flexDirection: "column", gap: 6 }}>
              {session.messages.map((msg, j) => (
                <div
                  key={j}
                  style={{
                    padding: "8px 12px",
                    borderRadius: msg.from === "agent" ? "8px 8px 8px 2px" : "8px 8px 2px 8px",
                    backgroundColor: msg.from === "agent" ? colors.colorBlueDark5 : colors.colorBlack8,
                    fontSize: "12px",
                    color: msg.from === "agent" ? colors.colorBlueDark1 : colors.colorBlack2,
                    lineHeight: "18px",
                    maxWidth: "85%",
                    alignSelf: msg.from === "agent" ? "flex-start" : "flex-end",
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Workflows */}
      <div
        style={{
          backgroundColor: colors.colorWhite,
          borderRadius: 8,
          border: `1px solid ${colors.colorBlack7}`,
          marginBottom: 24,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "14px 20px",
            borderBottom: `1px solid ${colors.colorBlack7}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="flex items-center gap-2">
            <Icon path={mdiSitemapOutline} size={0.7} color={colors.colorPurple1} />
            <h3 style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1, margin: 0 }}>
              Workflows
            </h3>
            <span style={{ fontSize: "12px", color: colors.colorBlack4 }}>
              {agentWorkflows.length} active
            </span>
          </div>
          <div
            onClick={onViewWorkflows}
            style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}
          >
            <span style={{ fontSize: "12px", color: colors.colorBlueDark1, fontWeight: 500 }}>
              View all
            </span>
            <Icon path={mdiChevronRight} size={0.6} color={colors.colorBlueDark1} />
          </div>
        </div>

        {/* Workflow summary cards */}
        <div style={{ padding: "12px 20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
            {agentWorkflows.slice(0, 2).map((wf) => (
              <div
                key={wf.id}
                style={{
                  padding: "14px 16px",
                  borderRadius: 8,
                  border: `1px solid ${colors.colorBlack6}`,
                  cursor: "pointer",
                  transition: "border-color 0.15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = colors.colorBlueDark1; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = colors.colorBlack6; }}
              >
                <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      padding: "2px 8px",
                      borderRadius: 12,
                      backgroundColor: "#F3E8F9",
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Icon path={mdiLightningBoltOutline} size={0.4} color="#9B59B6" />
                    <span style={{ fontSize: "10px", fontWeight: 600, color: "#9B59B6" }}>Trigger</span>
                  </div>
                  <span style={{ fontSize: "11px", color: colors.colorBlack4 }}>{wf.steps.length} steps</span>
                </div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: colors.colorBlack1, marginBottom: 4 }}>
                  {wf.name}
                </div>
                <div style={{ fontSize: "12px", color: colors.colorBlack4, lineHeight: "18px" }}>
                  {wf.trigger}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Capabilities */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 12px" }}>
          Assigned Capabilities ({caps.length})
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 10,
          }}
        >
          {caps.map((cap) => {
            const tier = tierColors[cap.tier];
            return (
              <div
                key={cap.id}
                style={{
                  backgroundColor: colors.colorWhite,
                  borderRadius: 8,
                  border: `1px solid ${colors.colorBlack6}`,
                  padding: "14px 16px",
                  transition: "box-shadow 0.15s",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: 140,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: tier.border,
                    marginBottom: 10,
                  }}
                />
                <div style={{ fontSize: "13px", fontWeight: 600, color: colors.colorBlack1, marginBottom: 2 }}>
                  {cap.name}
                </div>
                <div style={{ fontSize: "11px", color: colors.colorBlack4, lineHeight: "16px", flex: 1 }}>
                  {cap.description}
                </div>
                <div className="flex items-center justify-between" style={{ marginTop: 12 }}>
                  <div
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      padding: "2px 8px",
                      borderRadius: 4,
                      backgroundColor: tier.bg,
                      color: tier.border,
                    }}
                  >
                    {cap.tier === "foundation" ? "Included" : cap.tier.charAt(0).toUpperCase() + cap.tier.slice(1)}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Icon path={mdiCogOutline} size={0.55} color={colors.colorBlueDark1} />
                    <span style={{ fontSize: "11px", color: colors.colorBlueDark1, fontWeight: 500 }}>
                      Configure
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </div>

      {/* Right column — chat with agent */}
      <div
        style={{
          width: 360,
          borderLeft: `1px solid ${colors.colorBlack6}`,
          display: "flex",
          flexDirection: "column",
          backgroundColor: colors.colorWhite,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: "14px 20px",
            borderBottom: `1px solid ${colors.colorBlack7}`,
            fontSize: "13px",
            fontWeight: 600,
            color: colors.colorBlack2,
          }}
        >
          Chat with {agent.name}
        </div>

        {/* Messages area */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Sample messages */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                alignSelf: "flex-start",
                maxWidth: "85%",
                padding: "10px 14px",
                borderRadius: "14px 14px 14px 4px",
                backgroundColor: colors.colorBlueDark5,
                fontSize: "13px",
                color: colors.colorBlueDark1,
                lineHeight: "19px",
              }}
            >
              Hello! I&apos;m {agent.name}, your {agent.role.replace(" Agent", "")} agent. How can I help you today?
            </div>
            <div
              style={{
                alignSelf: "flex-end",
                maxWidth: "85%",
                padding: "10px 14px",
                borderRadius: "14px 14px 4px 14px",
                backgroundColor: colors.colorBlueDark1,
                fontSize: "13px",
                color: colors.colorWhite,
                lineHeight: "19px",
              }}
            >
              Can you handle a reservation inquiry for me? A guest wants to book a deluxe room for March 28-30.
            </div>
            <div
              style={{
                alignSelf: "flex-start",
                maxWidth: "85%",
                padding: "10px 14px",
                borderRadius: "14px 14px 14px 4px",
                backgroundColor: colors.colorBlueDark5,
                fontSize: "13px",
                color: colors.colorBlueDark1,
                lineHeight: "19px",
              }}
            >
              Of course! I&apos;ll check availability for a deluxe room from March 28-30. Let me look that up in the PMS... We have 3 deluxe rooms available. Shall I proceed with the booking?
            </div>
          </div>
        </div>

        {/* Input area */}
        <div
          style={{
            padding: "12px 16px",
            paddingBottom: 60,
            borderTop: `1px solid ${colors.colorBlack7}`,
            display: "flex",
            gap: 8,
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Message this agent..."
            style={{
              flex: 1,
              border: `1px solid ${colors.colorBlack6}`,
              borderRadius: 4,
              padding: "0 12px",
              fontSize: "13px",
              outline: "none",
              fontFamily: "inherit",
              height: 36,
              boxSizing: "border-box",
              backgroundColor: colors.colorBlack8,
              color: colors.colorBlack1,
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = colors.colorBlueDark1; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = colors.colorBlack6; }}
          />
          <button
            style={{
              height: 36,
              padding: "0 16px",
              borderRadius: 4,
              border: "none",
              backgroundColor: colors.colorBlueDark1,
              color: colors.colorWhite,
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
