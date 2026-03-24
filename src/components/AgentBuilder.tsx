"use client";

import { useState } from "react";
import { CanaryButton, CanaryCard, ButtonType, ButtonSize, ButtonColor, colors } from "@canary-ui/components";
import Icon from "@mdi/react";
import { mdiArrowLeft, mdiCheckOutline, mdiRocketLaunchOutline, mdiLockOutline } from "@mdi/js";
import CapabilityPalette, { CapabilityItem, CAPABILITY_CATEGORIES } from "./CapabilityPalette";
import AgentCanvas from "./AgentCanvas";
import OnboardingPanel from "./OnboardingPanel";
import WorkflowBuilder from "./WorkflowBuilder";
import { ROLE_TEMPLATES } from "./AgentData";

type BuilderView = "templates" | "canvas" | "onboarding" | "workflows" | "configure-capability";

interface AgentBuilderProps {
  onClose: () => void;
  onComplete: () => void;
}

// Pre-built agent template configs
const TEMPLATE_CAPABILITIES: Record<string, string[]> = {
  "voice-ai": ["hotel-info", "google-maps", "handoff", "make-reservation", "lookup-reservation", "inbound-calls", "call-transfer", "service-requests"],
  "guest-messaging": ["hotel-info", "google-maps", "handoff", "send-confirmation", "follow-up", "service-requests", "offer-upgrades"],
  "reservations": ["hotel-info", "handoff", "make-reservation", "lookup-reservation", "modify-reservation", "send-confirmation", "payment-link", "offer-upgrades"],
  "front-desk": ["hotel-info", "google-maps", "handoff", "send-confirmation", "service-requests", "lookup-reservation"],
  "concierge": ["hotel-info", "google-maps", "handoff", "book-activity", "send-confirmation", "follow-up"],
  "upsells-revenue": ["hotel-info", "offer-upgrades", "promo-offers", "send-confirmation", "payment-link", "guest-profile"],
};

export default function AgentBuilder({ onClose, onComplete }: AgentBuilderProps) {
  const [view, setView] = useState<BuilderView>("templates");
  const [agentName, setAgentName] = useState("");
  const [capabilities, setCapabilities] = useState<CapabilityItem[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [configuringCap, setConfiguringCap] = useState<CapabilityItem | null>(null);

  const allCapabilities = CAPABILITY_CATEGORIES.flatMap((cat) => cat.items);
  const canvasItemIds = capabilities.map((c) => c.id);

  const handleSelectTemplate = (templateId: string) => {
    const template = ROLE_TEMPLATES.find((t) => t.id === templateId);
    if (!template) return;

    const capIds = TEMPLATE_CAPABILITIES[templateId] || [];
    const caps = capIds
      .map((id) => allCapabilities.find((c) => c.id === id))
      .filter(Boolean) as CapabilityItem[];

    setAgentName(template.name.replace(" Agent", ""));
    setCapabilities(caps);
    setView("canvas");
  };

  const handleStartBlank = () => {
    setAgentName("");
    setCapabilities([]);
    setView("canvas");
  };

  const handleDrop = (item: CapabilityItem) => {
    if (!canvasItemIds.includes(item.id)) {
      setCapabilities((prev) => [...prev, item]);
    }
  };

  const handleRemove = (id: string) => {
    setCapabilities((prev) => prev.filter((c) => c.id !== id));
  };

  const handleConfigure = (item: CapabilityItem) => {
    setConfiguringCap(item);
    setView("configure-capability");
  };

  if (view === "templates") {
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
            gap: 12,
            padding: "12px 24px",
            borderBottom: `1px solid ${colors.colorBlack6}`,
          }}
        >
          <CanaryButton
            type={ButtonType.ICON_SECONDARY}
            icon={<Icon path={mdiArrowLeft} size={0.8} />}
            onClick={onClose}
          />
          <div style={{ fontSize: "15px", fontWeight: 600, color: colors.colorBlack1 }}>
            Create Agent
          </div>
        </div>

        <div style={{ padding: 24 }}>
        {/* Start from scratch */}
        <CanaryCard padding="medium" hasBorder onClick={handleStartBlank}>
          <div className="flex items-center gap-3" style={{ cursor: "pointer" }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 8,
                backgroundColor: colors.colorBlack7,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon path={mdiRocketLaunchOutline} size={1} color={colors.colorBlack3} />
            </div>
            <div>
              <div style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1 }}>Start from Scratch</div>
              <div style={{ fontSize: "12px", color: colors.colorBlack4 }}>
                Empty canvas — drag and drop capabilities to build your agent
              </div>
            </div>
          </div>
        </CanaryCard>

        <div style={{ fontSize: "12px", fontWeight: 600, color: colors.colorBlack4, textTransform: "uppercase", letterSpacing: "0.5px", margin: "24px 0 12px" }}>
          Pre-built Agents
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
          {ROLE_TEMPLATES.map((template) => {
            const capCount = TEMPLATE_CAPABILITIES[template.id]?.length || 0;
            const isLocked = !!template.locked;
            return (
              <CanaryCard
                key={template.id}
                padding="medium"
                hasBorder
                onClick={() => !isLocked && handleSelectTemplate(template.id)}
              >
                <div style={{ cursor: isLocked ? "not-allowed" : "pointer", opacity: isLocked ? 0.6 : 1, position: "relative" }}>
                  <div className="flex items-center gap-3" style={{ marginBottom: 8 }}>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 8,
                        backgroundColor: isLocked ? colors.colorBlack7 : colors.colorBlueDark5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {isLocked ? (
                        <Icon path={mdiLockOutline} size={0.85} color={colors.colorBlack4} />
                      ) : (
                        <Icon path={template.icon} size={0.85} color={colors.colorBlueDark1} />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: isLocked ? colors.colorBlack4 : colors.colorBlack1 }}>
                        {template.name}
                      </div>
                      <div style={{ fontSize: "11px", color: colors.colorBlack5 }}>
                        {template.description}
                      </div>
                    </div>
                  </div>
                  {isLocked ? (
                    <div className="flex items-center justify-between">
                      <div style={{ fontSize: "11px", color: colors.colorBlack5 }}>
                        {template.lockedReason}
                      </div>
                      <span style={{ fontSize: "11px", color: colors.colorBlueDark1, fontWeight: 600 }}>
                        Upgrade
                      </span>
                    </div>
                  ) : (
                    <div style={{ fontSize: "11px", color: colors.colorBlack4 }}>
                      <span style={{ color: colors.colorBlueDark1, fontWeight: 600 }}>{capCount}</span> capabilities pre-configured · {template.defaultChannels.length} channels
                    </div>
                  )}
                </div>
              </CanaryCard>
            );
          })}
        </div>
        </div>
      </div>
    );
  }

  if (view === "onboarding") {
    return (
      <OnboardingPanel
        agentName={agentName}
        onAgentNameChange={setAgentName}
        onClose={() => setView("canvas")}
      />
    );
  }

  if (view === "workflows") {
    return <WorkflowBuilder onClose={() => setView("canvas")} />;
  }

  if (view === "configure-capability" && configuringCap) {
    return (
      <div style={{ padding: 24 }}>
        <div className="flex items-center gap-3" style={{ marginBottom: 24 }}>
          <CanaryButton
            type={ButtonType.ICON_SECONDARY}
            icon={<Icon path={mdiArrowLeft} size={0.8} />}
            onClick={() => setView("canvas")}
          />
          <div>
            <div style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1 }}>
              Configure: {configuringCap.name}
            </div>
            <div style={{ fontSize: "12px", color: colors.colorBlack4 }}>
              {configuringCap.description}
            </div>
          </div>
        </div>
        <CanaryCard padding="large" hasBorder>
          <div style={{ fontSize: "13px", color: colors.colorBlack3, textAlign: "center", padding: "40px 0" }}>
            Capability-specific configuration will be available here.<br />
            Each capability has its own settings based on its type.
          </div>
        </CanaryCard>
      </div>
    );
  }

  // Canvas view
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)", margin: "-24px" }}>
      {/* Top bar — full width */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          borderBottom: `1px solid ${colors.colorBlack6}`,
          backgroundColor: colors.colorWhite,
          flexShrink: 0,
        }}
      >
        <div className="flex items-center gap-3">
          <CanaryButton
            type={ButtonType.ICON_SECONDARY}
            icon={<Icon path={mdiArrowLeft} size={0.8} />}
            onClick={onClose}
          />
          <div style={{ fontSize: "15px", fontWeight: 600, color: colors.colorBlack1 }}>
            {agentName || "New Agent"}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CanaryButton type={ButtonType.OUTLINED} size={ButtonSize.COMPACT} onClick={onClose}>
            Save Draft
          </CanaryButton>
          <CanaryButton
            type={ButtonType.PRIMARY}
            size={ButtonSize.COMPACT}
            color={ButtonColor.SUCCESS}
            onClick={onComplete}
          >
            Deploy
          </CanaryButton>
        </div>
      </div>

      {/* Palette + Canvas side by side below header */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <CapabilityPalette
          onDragStart={() => {}}
          canvasItems={canvasItemIds}
        />
        <AgentCanvas
          agentName={agentName}
          capabilities={capabilities}
          onRemove={handleRemove}
          onConfigure={handleConfigure}
          onDrop={handleDrop}
          onOpenOnboarding={() => setView("onboarding")}
          onOpenWorkflows={() => setView("workflows")}
          dragOver={dragOver}
          setDragOver={setDragOver}
        />
      </div>
    </div>
  );
}
