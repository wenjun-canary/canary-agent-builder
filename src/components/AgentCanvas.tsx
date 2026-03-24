"use client";

import { CanaryCard, CanarySwitch, colors } from "@canary-ui/components";
import Icon from "@mdi/react";
import {
  mdiClose,
  mdiCogOutline,
  mdiAccountOutline,
  mdiSitemapOutline,
  mdiFileDocumentOutline,
  mdiPlusOutline,
  mdiLinkVariant,
  mdiFilePdfBox,
  mdiFileWordBox,
  mdiWeb,
  mdiCalendarOutline,
  mdiCreditCardOutline,
  mdiPhoneOutline,
  mdiEmailOutline,
  mdiCheckCircleOutline,
} from "@mdi/js";
import { CapabilityItem } from "./CapabilityPalette";

interface AgentCanvasProps {
  agentName: string;
  capabilities: CapabilityItem[];
  onRemove: (id: string) => void;
  onConfigure: (item: CapabilityItem) => void;
  onDrop: (item: CapabilityItem) => void;
  onOpenOnboarding: () => void;
  onOpenWorkflows: () => void;
  dragOver: boolean;
  setDragOver: (v: boolean) => void;
}

const tierColors: Record<string, { bg: string; border: string; text: string }> = {
  foundation: { bg: colors.colorLightGreen5, border: colors.colorLightGreen1, text: colors.colorLightGreen1 },
  core: { bg: colors.colorBlueCanary5, border: colors.colorBlueCanary1, text: colors.colorBlueCanary1 },
  premium: { bg: colors.colorWheat5, border: colors.colorWheat1, text: colors.colorWheat1 },
  voice: { bg: colors.colorPurple5, border: colors.colorPurple1, text: colors.colorPurple1 },
};

export default function AgentCanvas({
  agentName,
  capabilities,
  onRemove,
  onConfigure,
  onDrop,
  onOpenOnboarding,
  onOpenWorkflows,
  dragOver,
  setDragOver,
}: AgentCanvasProps) {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    try {
      const data = e.dataTransfer.getData("capability");
      if (data) {
        const item: CapabilityItem = JSON.parse(data);
        onDrop(item);
      }
    } catch {}
  };

  // Group capabilities by category prefix
  const grouped: Record<string, CapabilityItem[]> = {};
  capabilities.forEach((cap) => {
    const catId = getCategoryForCapability(cap.id);
    if (!grouped[catId]) grouped[catId] = [];
    grouped[catId].push(cap);
  });

  return (
    <div
      style={{
        flex: 1,
        height: "100%",
        overflowY: "auto",
        padding: 24,
        backgroundColor: dragOver ? colors.colorBlueDark5 : colors.colorBlack8,
        transition: "background-color 0.2s",
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Agent Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: "18px", fontWeight: 600, color: colors.colorBlack1 }}>
          {agentName || "New Agent"}
        </div>
        <div style={{ fontSize: "12px", color: colors.colorBlack4, marginTop: 2 }}>
          Drag capabilities from the left panel to add them to this agent
        </div>
      </div>

      {/* Core Configuration Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        <CanaryCard padding="medium" hasBorder onClick={onOpenOnboarding}>
          <div className="flex items-center gap-3" style={{ cursor: "pointer" }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                backgroundColor: colors.colorBlueDark5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon path={mdiAccountOutline} size={0.95} color={colors.colorBlueDark1} />
            </div>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 600, color: colors.colorBlack1 }}>
                Roles & Responsibilities
              </div>
              <div style={{ fontSize: "11px", color: colors.colorBlack4 }}>
                Responsibilities, guidelines, boundaries
              </div>
            </div>
            <Icon path={mdiCogOutline} size={0.7} color={colors.colorBlack5} style={{ marginLeft: "auto" }} />
          </div>
        </CanaryCard>

        <CanaryCard padding="medium" hasBorder onClick={onOpenWorkflows}>
          <div className="flex items-center gap-3" style={{ cursor: "pointer" }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                backgroundColor: colors.colorPurple5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon path={mdiSitemapOutline} size={0.95} color={colors.colorPurple1} />
            </div>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 600, color: colors.colorBlack1 }}>
                Workflows
              </div>
              <div style={{ fontSize: "11px", color: colors.colorBlack4 }}>
                Multi-step process automation
              </div>
            </div>
            <Icon path={mdiCogOutline} size={0.7} color={colors.colorBlack5} style={{ marginLeft: "auto" }} />
          </div>
        </CanaryCard>
      </div>

      {/* Documents & Connectors */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {/* Documents */}
        <div
          style={{
            backgroundColor: colors.colorWhite,
            borderRadius: 8,
            border: `1px solid ${colors.colorBlack6}`,
            padding: 16,
          }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
            <div className="flex items-center gap-2">
              <Icon path={mdiFileDocumentOutline} size={0.7} color={colors.colorBlack3} />
              <span style={{ fontSize: "13px", fontWeight: 600, color: colors.colorBlack1 }}>Documents</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                cursor: "pointer",
                padding: "4px 8px",
                borderRadius: 4,
                backgroundColor: colors.colorBlueDark5,
              }}
            >
              <Icon path={mdiPlusOutline} size={0.5} color={colors.colorBlueDark1} />
              <span style={{ fontSize: "11px", fontWeight: 600, color: colors.colorBlueDark1 }}>Upload</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {[
              { name: "Hotel Policies.pdf", icon: mdiFilePdfBox, color: "#E74C3C", size: "245 KB" },
              { name: "Restaurant Menu.pdf", icon: mdiFilePdfBox, color: "#E74C3C", size: "1.2 MB" },
              { name: "Guest FAQ.docx", icon: mdiFileWordBox, color: "#4A90D9", size: "89 KB" },
              { name: "canarytechnologies.com", icon: mdiWeb, color: "#27AE60", size: "Auto-synced" },
            ].map((doc) => (
              <div
                key={doc.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 10px",
                  borderRadius: 4,
                  backgroundColor: colors.colorBlack8,
                  border: `1px solid ${colors.colorBlack7}`,
                }}
              >
                <Icon path={doc.icon} size={0.65} color={doc.color} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "12px", fontWeight: 500, color: colors.colorBlack1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {doc.name}
                  </div>
                </div>
                <span style={{ fontSize: "10px", color: colors.colorBlack5, flexShrink: 0 }}>{doc.size}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 8,
              padding: "10px",
              borderRadius: 4,
              border: `1px dashed ${colors.colorBlack6}`,
              textAlign: "center",
              cursor: "pointer",
              fontSize: "11px",
              color: colors.colorBlack5,
            }}
          >
            Drop files here or click Upload
          </div>
        </div>

        {/* Connectors */}
        <div
          style={{
            backgroundColor: colors.colorWhite,
            borderRadius: 8,
            border: `1px solid ${colors.colorBlack6}`,
            padding: 16,
          }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
            <div className="flex items-center gap-2">
              <Icon path={mdiLinkVariant} size={0.7} color={colors.colorBlack3} />
              <span style={{ fontSize: "13px", fontWeight: 600, color: colors.colorBlack1 }}>Connectors</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                cursor: "pointer",
                padding: "4px 8px",
                borderRadius: 4,
                backgroundColor: colors.colorBlueDark5,
              }}
            >
              <Icon path={mdiPlusOutline} size={0.5} color={colors.colorBlueDark1} />
              <span style={{ fontSize: "11px", fontWeight: 600, color: colors.colorBlueDark1 }}>Add</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {[
              { name: "Oracle Opera PMS", icon: mdiCalendarOutline, color: "#4A90D9", status: "Connected" },
              { name: "Stripe Payments", icon: mdiCreditCardOutline, color: "#9B59B6", status: "Connected" },
              { name: "Twilio Voice", icon: mdiPhoneOutline, color: "#27AE60", status: "Connected" },
              { name: "SendGrid Email", icon: mdiEmailOutline, color: "#E74C3C", status: "Not connected" },
            ].map((conn) => (
              <div
                key={conn.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 10px",
                  borderRadius: 4,
                  backgroundColor: colors.colorBlack8,
                  border: `1px solid ${colors.colorBlack7}`,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 4,
                    backgroundColor: colors.colorWhite,
                    border: `1px solid ${colors.colorBlack6}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon path={conn.icon} size={0.6} color={conn.color} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "12px", fontWeight: 500, color: colors.colorBlack1 }}>
                    {conn.name}
                  </div>
                </div>
                {conn.status === "Connected" ? (
                  <div className="flex items-center gap-1">
                    <Icon path={mdiCheckCircleOutline} size={0.45} color={colors.colorLightGreen1} />
                    <span style={{ fontSize: "10px", color: colors.colorLightGreen1, fontWeight: 500 }}>{conn.status}</span>
                  </div>
                ) : (
                  <span
                    style={{
                      fontSize: "10px",
                      color: colors.colorBlueDark1,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Connect
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Capability Cards Grid */}
      {capabilities.length > 0 ? (
        <div>
          <div style={{ fontSize: "12px", fontWeight: 600, color: colors.colorBlack4, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10 }}>
            Assigned Capabilities ({capabilities.length})
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 10,
            }}
          >
            {capabilities.map((cap) => {
              const tier = tierColors[cap.tier];
              return (
                <div
                  key={cap.id}
                  style={{
                    backgroundColor: colors.colorWhite,
                    borderRadius: 8,
                    border: `1px solid ${colors.colorBlack6}`,
                    padding: "14px 16px",
                    position: "relative",
                    transition: "box-shadow 0.15s",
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
                  {/* Remove button */}
                  <div
                    onClick={(e) => { e.stopPropagation(); onRemove(cap.id); }}
                    style={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      cursor: "pointer",
                      opacity: 0.4,
                      transition: "opacity 0.15s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.opacity = "1"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.opacity = "0.4"; }}
                  >
                    <Icon path={mdiClose} size={0.65} color={colors.colorBlack3} />
                  </div>

                  {/* Tier indicator */}
                  <div
                    style={{
                      width: 32,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: tier.border,
                      marginBottom: 10,
                    }}
                  />

                  <div style={{ fontSize: "13px", fontWeight: 600, color: colors.colorBlack1, marginBottom: 2, paddingRight: 20 }}>
                    {cap.name}
                  </div>
                  <div style={{ fontSize: "11px", color: colors.colorBlack4, lineHeight: "16px", flex: 1 }}>
                    {cap.description}
                  </div>

                  <div className="flex items-center justify-between" style={{ marginTop: 12 }}>
                    <CanarySwitch checked={true} onChange={() => {}} />
                    <div
                      onClick={() => onConfigure(cap)}
                      style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
                    >
                      <Icon path={mdiCogOutline} size={0.55} color={colors.colorBlueDark1} />
                      <span style={{ fontSize: "11px", color: colors.colorBlueDark1, fontWeight: 500 }}>
                        Configure
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Drop zone placeholder */}
            <div
              style={{
                borderRadius: 8,
                border: `2px dashed ${dragOver ? colors.colorBlueDark1 : colors.colorBlack6}`,
                padding: "14px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 120,
                backgroundColor: dragOver ? colors.colorBlueDark5 : "transparent",
                transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: "12px", color: colors.colorBlack5, textAlign: "center" }}>
                Drag capability here
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            borderRadius: 8,
            border: `2px dashed ${dragOver ? colors.colorBlueDark1 : colors.colorBlack6}`,
            padding: "60px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: dragOver ? colors.colorBlueDark5 : "transparent",
            transition: "all 0.2s",
          }}
        >
          <div style={{ fontSize: "14px", fontWeight: 500, color: colors.colorBlack4, marginBottom: 4 }}>
            No capabilities assigned yet
          </div>
          <div style={{ fontSize: "12px", color: colors.colorBlack5, textAlign: "center" }}>
            Drag capabilities from the left panel to get started,<br />
            or start with a pre-built agent
          </div>
        </div>
      )}
    </div>
  );
}

function getCategoryForCapability(id: string): string {
  const map: Record<string, string> = {
    "hotel-info": "knowledge", "google-maps": "knowledge", "website-content": "knowledge", "custom-docs": "knowledge",
    "send-confirmation": "communication", "handoff": "communication", "ota-review": "communication", "follow-up": "communication", "feedback": "communication",
    "make-reservation": "booking", "lookup-reservation": "booking", "modify-reservation": "booking", "book-activity": "booking",
    "guest-profile": "pms", "update-profile": "pms", "room-status": "pms",
    "send-bill": "payments", "process-payment": "payments", "payment-link": "payments",
    "offer-upgrades": "revenue", "promo-offers": "revenue",
    "service-requests": "operations", "assign-task": "operations",
    "inbound-calls": "voice", "outbound-calls": "voice", "call-transfer": "voice", "voicemail": "voice",
  };
  return map[id] || "other";
}
