"use client";

import { useState } from "react";
import {
  CanaryButton,
  CanaryInput,
  CanaryTextArea,
  CanarySelect,
  CanaryChip,
  ButtonType,
  ButtonSize,
  ChipType,
  colors,
} from "@canary-ui/components";
import Icon from "@mdi/react";
import {
  mdiArrowLeft,
  mdiPlusOutline,
  mdiCloseOutline,
  mdiCheckboxMarkedOutline,
  mdiShieldAlertOutline,
  mdiSchoolOutline,
  mdiClipboardTextOutline,
} from "@mdi/js";

interface OnboardingPanelProps {
  agentName: string;
  onAgentNameChange: (name: string) => void;
  onClose: () => void;
}

interface Responsibility {
  id: string;
  text: string;
}

interface Guideline {
  id: string;
  text: string;
}

interface Boundary {
  id: string;
  text: string;
  type: "allowed" | "not-allowed";
}

export default function OnboardingPanel({ agentName, onAgentNameChange, onClose }: OnboardingPanelProps) {
  const [activeSection, setActiveSection] = useState<string>("responsibilities");
  const [responsibilities, setResponsibilities] = useState<Responsibility[]>([
    { id: "1", text: "Answer inbound phone calls from guests" },
    { id: "2", text: "Handle reservation inquiries and bookings" },
    { id: "3", text: "Provide hotel information, directions, and amenities" },
  ]);
  const [newResp, setNewResp] = useState("");

  const [guidelines, setGuidelines] = useState<Guideline[]>([
    { id: "1", text: "Always greet guests by their full name when available" },
    { id: "2", text: "Keep responses warm, concise, and professional" },
    { id: "3", text: "Offer late checkout proactively when relevant" },
  ]);
  const [newGuideline, setNewGuideline] = useState("");

  const [boundaries, setBoundaries] = useState<Boundary[]>([
    { id: "1", text: "Offer discounts up to 15% off rack rate", type: "allowed" },
    { id: "2", text: "Process refunds under $200", type: "allowed" },
    { id: "3", text: "Discuss competitor hotel pricing", type: "not-allowed" },
    { id: "4", text: "Make promises about room-specific assignments", type: "not-allowed" },
    { id: "5", text: "Process refunds over $200 without manager approval", type: "not-allowed" },
  ]);
  const [newBoundary, setNewBoundary] = useState("");
  const [newBoundaryType, setNewBoundaryType] = useState<"allowed" | "not-allowed">("allowed");

  const [tone, setTone] = useState("natural");
  const [tonePrompt, setTonePrompt] = useState('Always address guests by their full name (first and last name together). Do not use titles like Mr., Mrs., Ms., or Dr.');
  const [avoidedTopics, setAvoidedTopics] = useState(["Complaints", "Late Checkout Disputes", "Legal Questions"]);
  const [newTopic, setNewTopic] = useState("");
  const [autonomy, setAutonomy] = useState("guided");

  const sections = [
    { id: "responsibilities", label: "Responsibilities", icon: mdiClipboardTextOutline },
    { id: "guidelines", label: "Guidelines & Tone", icon: mdiCheckboxMarkedOutline },
    { id: "boundaries", label: "Allowed / Not Allowed", icon: mdiShieldAlertOutline },
    { id: "training", label: "Training & Autonomy", icon: mdiSchoolOutline },
  ];

  const addResp = () => {
    if (newResp.trim()) {
      setResponsibilities((prev) => [...prev, { id: Date.now().toString(), text: newResp.trim() }]);
      setNewResp("");
    }
  };

  const addGuideline = () => {
    if (newGuideline.trim()) {
      setGuidelines((prev) => [...prev, { id: Date.now().toString(), text: newGuideline.trim() }]);
      setNewGuideline("");
    }
  };

  const addBoundary = () => {
    if (newBoundary.trim()) {
      setBoundaries((prev) => [...prev, { id: Date.now().toString(), text: newBoundary.trim(), type: newBoundaryType }]);
      setNewBoundary("");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)", margin: "-24px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "16px 20px",
          borderBottom: `1px solid ${colors.colorBlack7}`,
        }}
      >
        <CanaryButton
          type={ButtonType.ICON_SECONDARY}
          icon={<Icon path={mdiArrowLeft} size={0.8} />}
          onClick={onClose}
        />
        <div>
          <div style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1 }}>
            Roles & Responsibilities
          </div>
          <div style={{ fontSize: "12px", color: colors.colorBlack4 }}>
            Define what this agent does and how it behaves
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Section Nav */}
        <div
          style={{
            width: 200,
            borderRight: `1px solid ${colors.colorBlack7}`,
            padding: "16px 8px",
            flexShrink: 0,
          }}
        >
          <CanaryInput
            label="Agent Name"
            value={agentName}
            onChange={(e) => onAgentNameChange(e.target.value)}
            placeholder="e.g., Alex"
            size={"compact" as any}
            className="mb-4"
          />

          <div style={{ marginTop: 16 }}>
            {sections.map((sec) => (
              <div
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 12px",
                  borderRadius: 8,
                  cursor: "pointer",
                  backgroundColor: activeSection === sec.id ? colors.colorBlueDark5 : "transparent",
                  color: activeSection === sec.id ? colors.colorBlueDark1 : colors.colorBlack3,
                  fontWeight: activeSection === sec.id ? 600 : 400,
                  fontSize: "13px",
                  marginBottom: 2,
                  transition: "all 0.15s",
                }}
              >
                <Icon
                  path={sec.icon}
                  size={0.7}
                  color={activeSection === sec.id ? colors.colorBlueDark1 : colors.colorBlack4}
                />
                {sec.label}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
          {activeSection === "responsibilities" && (
            <div>
              <h3 style={{ fontSize: "15px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Responsibilities
              </h3>
              <p style={{ fontSize: "12px", color: colors.colorBlack4, margin: "0 0 16px" }}>
                What tasks is this agent accountable for?
              </p>

              <div className="flex flex-col gap-2" style={{ marginBottom: 16 }}>
                {responsibilities.map((r, i) => (
                  <div
                    key={r.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 14px",
                      borderRadius: 8,
                      backgroundColor: colors.colorBlack8,
                      border: `1px solid ${colors.colorBlack7}`,
                    }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 4,
                        backgroundColor: colors.colorBlueDark5,
                        color: colors.colorBlueDark1,
                        fontSize: "11px",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ fontSize: "13px", color: colors.colorBlack1, flex: 1 }}>{r.text}</span>
                    <div
                      onClick={() => setResponsibilities((prev) => prev.filter((x) => x.id !== r.id))}
                      style={{ cursor: "pointer", flexShrink: 0 }}
                    >
                      <Icon path={mdiCloseOutline} size={0.6} color={colors.colorBlack5} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <div style={{ flex: 1 }}>
                  <CanaryInput
                    placeholder="Add a responsibility..."
                    value={newResp}
                    onChange={(e) => setNewResp(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") addResp(); }}
                  />
                </div>
                <CanaryButton type={ButtonType.OUTLINED} size={ButtonSize.NORMAL} onClick={addResp} icon={<Icon path={mdiPlusOutline} size={0.7} />}>
                  Add
                </CanaryButton>
              </div>
            </div>
          )}

          {activeSection === "guidelines" && (
            <div>
              <h3 style={{ fontSize: "15px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Guidelines & Tone
              </h3>
              <p style={{ fontSize: "12px", color: colors.colorBlack4, margin: "0 0 16px" }}>
                How should this agent communicate and behave?
              </p>

              <div className="flex flex-col gap-4" style={{ maxWidth: 540 }}>
                <CanarySelect
                  label="Formality Level"
                  options={[
                    { label: "Natural — Friendly, brand-neutral tone", value: "natural" },
                    { label: "Formal — Professional, luxury tone", value: "formal" },
                    { label: "Casual — Relaxed, boutique tone", value: "casual" },
                    { label: "Luxury — Elevated, white-glove tone", value: "luxury" },
                  ]}
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                />

                <CanaryTextArea
                  label="Tone of Voice Prompt"
                  value={tonePrompt}
                  onChange={(e) => setTonePrompt(e.target.value)}
                  rows={3}
                  autoExpand
                  helperText="Specific instructions for how the agent should speak"
                />

                <div>
                  <label style={{ fontSize: "13px", fontWeight: 500, color: colors.colorBlack2, display: "block", marginBottom: 8 }}>
                    Behavioral Guidelines
                  </label>
                  <div className="flex flex-col gap-2" style={{ marginBottom: 12 }}>
                    {guidelines.map((g) => (
                      <div
                        key={g.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "8px 12px",
                          borderRadius: 8,
                          backgroundColor: colors.colorBlack8,
                          border: `1px solid ${colors.colorBlack7}`,
                        }}
                      >
                        <Icon path={mdiCheckboxMarkedOutline} size={0.6} color={colors.colorLightGreen1} />
                        <span style={{ fontSize: "12px", color: colors.colorBlack1, flex: 1 }}>{g.text}</span>
                        <div onClick={() => setGuidelines((prev) => prev.filter((x) => x.id !== g.id))} style={{ cursor: "pointer" }}>
                          <Icon path={mdiCloseOutline} size={0.55} color={colors.colorBlack5} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <div style={{ flex: 1 }}>
                      <CanaryInput
                        placeholder="Add a guideline..."
                        value={newGuideline}
                        onChange={(e) => setNewGuideline(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") addGuideline(); }}
                      />
                    </div>
                    <CanaryButton type={ButtonType.OUTLINED} size={ButtonSize.NORMAL} onClick={addGuideline} icon={<Icon path={mdiPlusOutline} size={0.7} />}>
                      Add
                    </CanaryButton>
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: "13px", fontWeight: 500, color: colors.colorBlack2, display: "block", marginBottom: 8 }}>
                    Avoided Topics
                  </label>
                  <p style={{ fontSize: "11px", color: colors.colorBlack4, margin: "0 0 10px" }}>
                    Topics the AI should not reply to — messages will be flagged for staff
                  </p>
                  <div className="flex flex-wrap gap-2" style={{ marginBottom: 10 }}>
                    {avoidedTopics.map((t) => (
                      <CanaryChip
                        key={t}
                        label={t}
                        chipType={ChipType.REMOVABLE}
                        onRemove={() => setAvoidedTopics((prev) => prev.filter((x) => x !== t))}
                      />
                    ))}
                  </div>
                  <CanaryInput
                    placeholder="Type a topic and press Enter"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && newTopic.trim()) {
                        setAvoidedTopics((prev) => [...prev, newTopic.trim()]);
                        setNewTopic("");
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === "boundaries" && (
            <div>
              <h3 style={{ fontSize: "15px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Allowed / Not Allowed
              </h3>
              <p style={{ fontSize: "12px", color: colors.colorBlack4, margin: "0 0 16px" }}>
                Explicit boundaries for what this agent can and cannot do
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {/* Allowed */}
                <div>
                  <div className="flex items-center gap-2" style={{ marginBottom: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.colorLightGreen1 }} />
                    <span style={{ fontSize: "12px", fontWeight: 600, color: colors.colorLightGreen1, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      Allowed
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {boundaries.filter((b) => b.type === "allowed").map((b) => (
                      <div
                        key={b.id}
                        style={{
                          padding: "10px 12px",
                          borderRadius: 8,
                          backgroundColor: colors.colorLightGreen5,
                          border: `1px solid ${colors.colorLightGreen1}20`,
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span style={{ fontSize: "12px", color: colors.colorBlack1, flex: 1 }}>{b.text}</span>
                        <div onClick={() => setBoundaries((prev) => prev.filter((x) => x.id !== b.id))} style={{ cursor: "pointer" }}>
                          <Icon path={mdiCloseOutline} size={0.55} color={colors.colorBlack5} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Not Allowed */}
                <div>
                  <div className="flex items-center gap-2" style={{ marginBottom: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.colorRed1 }} />
                    <span style={{ fontSize: "12px", fontWeight: 600, color: colors.colorRed1, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      Not Allowed
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {boundaries.filter((b) => b.type === "not-allowed").map((b) => (
                      <div
                        key={b.id}
                        style={{
                          padding: "10px 12px",
                          borderRadius: 8,
                          backgroundColor: colors.colorRed5,
                          border: `1px solid ${colors.colorRed1}20`,
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span style={{ fontSize: "12px", color: colors.colorBlack1, flex: 1 }}>{b.text}</span>
                        <div onClick={() => setBoundaries((prev) => prev.filter((x) => x.id !== b.id))} style={{ cursor: "pointer" }}>
                          <Icon path={mdiCloseOutline} size={0.55} color={colors.colorBlack5} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <div className="flex gap-2">
                  <CanarySelect
                    options={[
                      { label: "Allowed", value: "allowed" },
                      { label: "Not Allowed", value: "not-allowed" },
                    ]}
                    value={newBoundaryType}
                    onChange={(e) => setNewBoundaryType(e.target.value as "allowed" | "not-allowed")}
                  />
                  <div style={{ flex: 1 }}>
                    <CanaryInput
                      placeholder="Add a boundary rule..."
                      value={newBoundary}
                      onChange={(e) => setNewBoundary(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") addBoundary(); }}
                    />
                  </div>
                  <CanaryButton type={ButtonType.OUTLINED} size={ButtonSize.NORMAL} onClick={addBoundary} icon={<Icon path={mdiPlusOutline} size={0.7} />}>
                    Add
                  </CanaryButton>
                </div>
              </div>
            </div>
          )}

          {activeSection === "training" && (
            <div>
              <h3 style={{ fontSize: "15px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Training & Autonomy
              </h3>
              <p style={{ fontSize: "12px", color: colors.colorBlack4, margin: "0 0 16px" }}>
                How much independence should this agent have?
              </p>

              <div className="flex flex-col gap-3" style={{ maxWidth: 480 }}>
                {[
                  { id: "full", name: "Full Autonomy", desc: "Handles everything within assigned capabilities. Responds to all interactions.", color: colors.colorLightGreen1, bg: colors.colorLightGreen5 },
                  { id: "guided", name: "Guided Autonomy", desc: "Responds when confident; flags uncertain cases for staff review.", color: colors.colorBlueCanary1, bg: colors.colorBlueCanary5 },
                  { id: "supervised", name: "Supervised", desc: "Only responds using curated AI Answers and property info. Everything else goes to staff.", color: colors.colorWheat1, bg: colors.colorWheat5 },
                ].map((level) => {
                  const isSelected = autonomy === level.id;
                  return (
                    <div
                      key={level.id}
                      onClick={() => setAutonomy(level.id)}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 8,
                        border: isSelected ? `2px solid ${level.color}` : `1px solid ${colors.colorBlack6}`,
                        backgroundColor: isSelected ? level.bg : colors.colorWhite,
                        cursor: "pointer",
                        transition: "all 0.15s",
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1 }}>{level.name}</div>
                          <div style={{ fontSize: "12px", color: colors.colorBlack4 }}>{level.desc}</div>
                        </div>
                        <div
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: 8,
                            border: `2px solid ${isSelected ? level.color : colors.colorBlack5}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {isSelected && (
                            <div style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: level.color }} />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
