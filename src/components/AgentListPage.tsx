"use client";

import {
  CanaryButton,
  CanaryCard,
  CanaryTag,
  ButtonType,
  ButtonSize,
  TagColor,
  TagVariant,
  colors,
} from "@canary-ui/components";
import Icon from "@mdi/react";
import {
  mdiPhoneOutline,
  mdiMessageTextOutline,
  mdiEmailOutline,
  mdiChatOutline,
  mdiWhatsapp,
  mdiAccountGroupOutline,
  mdiEarth,
  mdiAccessPointNetwork,
  mdiHistory,
  mdiCheckCircleOutline,
} from "@mdi/js";
import { Agent } from "./AgentData";

const channelIcons: Record<string, string> = {
  phone: mdiPhoneOutline,
  sms: mdiMessageTextOutline,
  email: mdiEmailOutline,
  webchat: mdiChatOutline,
  whatsapp: mdiWhatsapp,
  internal: mdiAccountGroupOutline,
  ota: mdiEarth,
};

const statusConfig: Record<string, { color: TagColor; label: string }> = {
  active: { color: TagColor.SUCCESS, label: "Active" },
  paused: { color: TagColor.WARNING, label: "Paused" },
  draft: { color: TagColor.DEFAULT, label: "Draft" },
};

interface AgentListPageProps {
  agents: Agent[];
  onCreateClick: () => void;
  onAgentClick: (agent: Agent) => void;
}

export default function AgentListPage({
  agents,
  onCreateClick,
  onAgentClick,
}: AgentListPageProps) {
  if (agents.length === 0) {
    return <EmptyState onCreateClick={onCreateClick} />;
  }

  return (
    <div style={{ overflowY: "auto", height: "calc(100vh - 64px)", margin: "-24px" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          backgroundColor: colors.colorWhite,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 24px",
          borderBottom: `1px solid ${colors.colorBlack6}`,
        }}
      >
        <div style={{ fontSize: "15px", fontWeight: 600, color: colors.colorBlack1 }}>
          AI Agents
        </div>
        <CanaryButton
          type={ButtonType.PRIMARY}
          size={ButtonSize.COMPACT}
          onClick={onCreateClick}
        >
          Create Agent
        </CanaryButton>
      </div>

      <div style={{ padding: "24px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 16,
        }}
      >
        {agents.map((agent) => {
          const status = statusConfig[agent.status];
          return (
            <div
              key={agent.id}
              onClick={() => onAgentClick(agent)}
              style={{
                backgroundColor: colors.colorWhite,
                borderRadius: 8,
                border: `1px solid ${colors.colorBlack6}`,
                padding: 24,
                cursor: "pointer",
                transition: "box-shadow 0.15s",
                display: "flex",
                flexDirection: "column",
                gap: 24,
                minHeight: 240,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Header: Icon + Name + Status */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon path={agent.roleIcon} size={1.1} color={colors.colorBlack1} />
                </div>
                <div
                  style={{
                    fontSize: "24px",
                    fontWeight: 600,
                    color: colors.colorBlack1,
                  }}
                >
                  {agent.name}
                </div>
                <CanaryTag
                  label={status.label.toUpperCase()}
                  color={status.color}
                  variant={TagVariant.OUTLINE}
                />
              </div>

              {/* Role + Description */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: 500,
                    color: colors.colorBlack1,
                    marginBottom: 2,
                  }}
                >
                  {agent.role}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    color: colors.colorBlack3,
                    lineHeight: "22px",
                  }}
                >
                  {agent.description}
                </div>
              </div>

              {/* Status lines */}
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Icon path={mdiAccessPointNetwork} size={0.85} color={colors.colorBlack3} />
                  <span style={{ fontSize: "14px", color: colors.colorBlack3, lineHeight: "22px" }}>
                    {agent.activeEngagement}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Icon path={mdiHistory} size={0.85} color={colors.colorBlack3} />
                  <span style={{ fontSize: "14px", color: colors.colorBlack3, lineHeight: "22px" }}>
                    Engaged with {agent.interactions24h} guests in the last 24 hours.
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Icon path={mdiCheckCircleOutline} size={0.85} color={colors.colorBlack3} />
                  <span style={{ fontSize: "14px", color: colors.colorBlack3, lineHeight: "22px" }}>
                    {agent.resolutionRate}% resolution rate
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}

function EmptyState({ onCreateClick }: { onCreateClick: () => void }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 8,
          backgroundColor: colors.colorBlueDark5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        <Icon
          path={mdiAccountGroupOutline}
          size={2}
          color={colors.colorBlueDark1}
        />
      </div>
      <h2
        style={{
          fontSize: "22px",
          fontWeight: 600,
          color: colors.colorBlack1,
          margin: "0 0 8px",
        }}
      >
        Create your first AI agent
      </h2>
      <p
        style={{
          fontSize: "14px",
          color: colors.colorBlack4,
          maxWidth: 420,
          lineHeight: "22px",
          margin: "0 0 24px",
        }}
      >
        Build AI agents that handle calls, messages, bookings,
        and more — configure capabilities and let them get to work.
      </p>
      <CanaryButton
        type={ButtonType.PRIMARY}
        size={ButtonSize.LARGE}
        onClick={onCreateClick}
      >
        Create Agent
      </CanaryButton>
    </div>
  );
}
