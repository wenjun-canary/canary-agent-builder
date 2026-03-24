"use client";

import { useState } from "react";
import {
  CanaryButton,
  CanaryCard,
  CanaryTextArea,
  CanarySelect,
  CanarySwitch,
  CanaryChip,
  CanaryInput,
  ButtonType,
  ButtonSize,
  ButtonColor,
  ChipType,
  colors,
} from "@canary-ui/components";
import Icon from "@mdi/react";
import {
  mdiArrowLeft,
  mdiArrowRight,
  mdiCheckOutline,
  mdiPhoneOutline,
  mdiMessageTextOutline,
  mdiEmailOutline,
  mdiChatOutline,
  mdiWhatsapp,
  mdiAccountGroupOutline,
  mdiEarth,
  mdiChevronDown,
  mdiChevronUp,
  mdiLightningBoltOutline,
  mdiShieldCheckOutline,
  mdiAccountEyeOutline,
} from "@mdi/js";
import {
  RoleTemplate,
  SKILL_CATEGORIES,
  WORKFLOW_TEMPLATES,
  AUTONOMY_LEVELS,
  TONE_OPTIONS,
  SkillCategory,
  Skill,
} from "./AgentData";
import RoleSelector from "./RoleSelector";

const STEPS = [
  "Role",
  "Job Description",
  "Skills",
  "Workflows",
  "Personality",
  "Autonomy",
  "Channels",
  "Escalation",
];

const channelOptions = [
  { id: "phone", label: "Phone / Voice", icon: mdiPhoneOutline },
  { id: "sms", label: "SMS / Text", icon: mdiMessageTextOutline },
  { id: "email", label: "Email", icon: mdiEmailOutline },
  { id: "webchat", label: "Web Chat", icon: mdiChatOutline },
  { id: "whatsapp", label: "WhatsApp", icon: mdiWhatsapp },
  { id: "internal", label: "Internal Staff", icon: mdiAccountGroupOutline },
  { id: "ota", label: "OTA Channels", icon: mdiEarth },
];

const autonomyIcons: Record<string, string> = {
  full: mdiLightningBoltOutline,
  guided: mdiShieldCheckOutline,
  supervised: mdiAccountEyeOutline,
};

interface BuilderWizardProps {
  onClose: () => void;
  onComplete: () => void;
}

export default function BuilderWizard({ onClose, onComplete }: BuilderWizardProps) {
  const [step, setStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<RoleTemplate | null>(null);
  const [agentName, setAgentName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(
    JSON.parse(JSON.stringify(SKILL_CATEGORIES))
  );
  const [selectedWorkflows, setSelectedWorkflows] = useState<string[]>([]);
  const [tone, setTone] = useState("natural");
  const [tonePrompt, setTonePrompt] = useState("");
  const [autonomy, setAutonomy] = useState("guided");
  const [channels, setChannels] = useState<string[]>([]);
  const [avoidedTopics, setAvoidedTopics] = useState<string[]>(["Complaints", "Legal Questions"]);
  const [newTopic, setNewTopic] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["knowledge", "communication"]);

  const handleRoleSelect = (template: RoleTemplate) => {
    setSelectedRole(template);
    setAgentName("");
    setChannels(template.defaultChannels);
    setJobDescription("");
    // Enable default skills for this role
    const updated = JSON.parse(JSON.stringify(SKILL_CATEGORIES)) as SkillCategory[];
    updated.forEach((cat) => {
      if (template.defaultSkillCategories.includes(cat.id)) {
        cat.skills.forEach((s: Skill, i: number) => {
          if (i < 2) s.enabled = true;
        });
      }
    });
    setSkillCategories(updated);
    setExpandedCategories(template.defaultSkillCategories.slice(0, 3));
  };

  const toggleSkill = (catId: string, skillId: string) => {
    setSkillCategories((prev) =>
      prev.map((cat) =>
        cat.id === catId
          ? {
              ...cat,
              skills: cat.skills.map((s) =>
                s.id === skillId ? { ...s, enabled: !s.enabled } : s
              ),
            }
          : cat
      )
    );
  };

  const toggleCategory = (catId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  const toggleWorkflow = (wfId: string) => {
    setSelectedWorkflows((prev) =>
      prev.includes(wfId) ? prev.filter((w) => w !== wfId) : [...prev, wfId]
    );
  };

  const toggleChannel = (chId: string) => {
    setChannels((prev) =>
      prev.includes(chId) ? prev.filter((c) => c !== chId) : [...prev, chId]
    );
  };

  const canNext = () => {
    if (step === 0) return !!selectedRole;
    if (step === 1) return agentName.trim().length > 0;
    return true;
  };

  const tierColors: Record<string, { bg: string; text: string; label: string }> = {
    foundation: { bg: colors.colorLightGreen5, text: colors.colorLightGreen1, label: "Included" },
    core: { bg: colors.colorBlueCanary5, text: colors.colorBlueCanary1, label: "Core" },
    premium: { bg: colors.colorWheat5, text: colors.colorWheat1, label: "Premium" },
    voice: { bg: colors.colorPurple5, text: colors.colorPurple1, label: "Voice" },
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <RoleSelector
            selectedRole={selectedRole?.id ?? null}
            onSelect={handleRoleSelect}
          />
        );

      case 1:
        return (
          <div className="flex flex-col gap-6" style={{ maxWidth: 640 }}>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Name & Job Description
              </h3>
              <p style={{ fontSize: "13px", color: colors.colorBlack4, margin: 0 }}>
                Describe what this agent is responsible for — in your own words
              </p>
            </div>
            <CanaryInput
              label="Agent Name"
              placeholder="e.g., Alex, Front Desk AI"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
            />
            <CanaryTextArea
              label="Job Description"
              placeholder={`e.g., "Handle all inbound phone calls to the front desk. Answer questions about the hotel, transfer to a real person if the caller is upset or asks for a manager. Always offer late checkout when relevant."`}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={5}
              autoExpand
            />
          </div>
        );

      case 2:
        return (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Assign Skills
              </h3>
              <p style={{ fontSize: "13px", color: colors.colorBlack4, margin: 0 }}>
                Toggle the capabilities this agent has access to
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {skillCategories.map((cat) => {
                const isExpanded = expandedCategories.includes(cat.id);
                const enabledCount = cat.skills.filter((s) => s.enabled).length;
                const tier = tierColors[cat.tier];
                return (
                  <CanaryCard key={cat.id} padding="none" hasBorder>
                    <div
                      style={{ padding: "14px 18px", cursor: "pointer" }}
                      onClick={() => toggleCategory(cat.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1 }}>
                                {cat.name}
                              </span>
                              <span
                                style={{
                                  fontSize: "10px",
                                  fontWeight: 600,
                                  padding: "2px 8px",
                                  borderRadius: 4,
                                  backgroundColor: tier.bg,
                                  color: tier.text,
                                }}
                              >
                                {tier.label}
                              </span>
                            </div>
                            <span style={{ fontSize: "12px", color: colors.colorBlack4 }}>
                              {cat.description} · {enabledCount}/{cat.skills.length} enabled
                            </span>
                          </div>
                        </div>
                        <Icon
                          path={isExpanded ? mdiChevronUp : mdiChevronDown}
                          size={0.9}
                          color={colors.colorBlack4}
                        />
                      </div>
                    </div>
                    {isExpanded && (
                      <div style={{ borderTop: `1px solid ${colors.colorBlack7}`, padding: "8px 18px 14px" }}>
                        {cat.skills.map((skill) => (
                          <div
                            key={skill.id}
                            className="flex items-center justify-between"
                            style={{ padding: "10px 0", borderBottom: `1px solid ${colors.colorBlack8}` }}
                          >
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: 500, color: colors.colorBlack1 }}>
                                {skill.name}
                              </div>
                              <div style={{ fontSize: "12px", color: colors.colorBlack4 }}>
                                {skill.description}
                              </div>
                            </div>
                            <CanarySwitch
                              checked={skill.enabled}
                              onChange={() => toggleSkill(cat.id, skill.id)}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </CanaryCard>
                );
              })}
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Workflows
              </h3>
              <p style={{ fontSize: "13px", color: colors.colorBlack4, margin: 0 }}>
                Select multi-step processes this agent should handle end-to-end
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {WORKFLOW_TEMPLATES.map((wf) => {
                const isSelected = selectedWorkflows.includes(wf.id);
                return (
                  <CanaryCard key={wf.id} padding="medium" hasBorder onClick={() => toggleWorkflow(wf.id)}>
                    <div
                      style={{
                        border: isSelected ? `2px solid ${colors.colorBlueDark1}` : "2px solid transparent",
                        borderRadius: 8,
                        margin: -16,
                        padding: 16,
                        backgroundColor: isSelected ? colors.colorBlueDark5 : "transparent",
                        transition: "all 0.15s ease",
                      }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div style={{ flex: 1 }}>
                          <div className="flex items-center gap-2" style={{ marginBottom: 4 }}>
                            <span style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1 }}>
                              {wf.name}
                            </span>
                          </div>
                          <div style={{ fontSize: "12px", color: colors.colorBlack4, marginBottom: 10 }}>
                            Trigger: {wf.trigger}
                          </div>
                          <div className="flex flex-col gap-1">
                            {wf.steps.map((s, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <div
                                  style={{
                                    width: 20,
                                    height: 20,
                                    borderRadius: 8,
                                    backgroundColor: isSelected ? colors.colorBlueDark1 : colors.colorBlack6,
                                    color: isSelected ? colors.colorWhite : colors.colorBlack3,
                                    fontSize: "10px",
                                    fontWeight: 600,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                  }}
                                >
                                  {i + 1}
                                </div>
                                <span style={{ fontSize: "12px", color: colors.colorBlack3 }}>{s}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 4,
                            border: isSelected
                              ? `2px solid ${colors.colorBlueDark1}`
                              : `2px solid ${colors.colorBlack5}`,
                            backgroundColor: isSelected ? colors.colorBlueDark1 : "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: 2,
                          }}
                        >
                          {isSelected && <Icon path={mdiCheckOutline} size={0.6} color={colors.colorWhite} />}
                        </div>
                      </div>
                    </div>
                  </CanaryCard>
                );
              })}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="flex flex-col gap-6" style={{ maxWidth: 640 }}>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Personality & Brand Voice
              </h3>
              <p style={{ fontSize: "13px", color: colors.colorBlack4, margin: 0 }}>
                Customize how this agent communicates with guests
              </p>
            </div>
            <CanarySelect
              label="Formality Level"
              options={TONE_OPTIONS}
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            />
            <CanaryTextArea
              label="Tone of Voice Prompt"
              placeholder={`e.g., "Always address guests by their full name. Do not use titles like Mr., Mrs., Ms., or Dr. Keep responses warm but concise."`}
              value={tonePrompt}
              onChange={(e) => setTonePrompt(e.target.value)}
              rows={4}
              autoExpand
            />
          </div>
        );

      case 5:
        return (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Autonomy Level
              </h3>
              <p style={{ fontSize: "13px", color: colors.colorBlack4, margin: 0 }}>
                How much independence should this agent have?
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {AUTONOMY_LEVELS.map((level) => {
                const isSelected = autonomy === level.id;
                return (
                  <CanaryCard
                    key={level.id}
                    padding="medium"
                    hasBorder
                    onClick={() => setAutonomy(level.id)}
                  >
                    <div
                      style={{
                        border: isSelected ? `2px solid ${colors.colorBlueDark1}` : "2px solid transparent",
                        borderRadius: 8,
                        margin: -16,
                        padding: 16,
                        backgroundColor: isSelected ? colors.colorBlueDark5 : "transparent",
                        transition: "all 0.15s ease",
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 8,
                            backgroundColor: isSelected ? colors.colorBlueDark1 : colors.colorBlack7,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon
                            path={autonomyIcons[level.id]}
                            size={1}
                            color={isSelected ? colors.colorWhite : colors.colorBlack3}
                          />
                        </div>
                        <div>
                          <div style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1 }}>
                            {level.name}
                          </div>
                          <div style={{ fontSize: "12px", color: colors.colorBlack4, lineHeight: "18px" }}>
                            {level.description}
                          </div>
                        </div>
                        <div
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 8,
                            border: isSelected
                              ? `2px solid ${colors.colorBlueDark1}`
                              : `2px solid ${colors.colorBlack5}`,
                            backgroundColor: isSelected ? colors.colorBlueDark1 : "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginLeft: "auto",
                          }}
                        >
                          {isSelected && (
                            <div
                              style={{
                                width: 8,
                                height: 8,
                                borderRadius: 4,
                                backgroundColor: colors.colorWhite,
                              }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </CanaryCard>
                );
              })}
            </div>
          </div>
        );

      case 6:
        return (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Assign Channels
              </h3>
              <p style={{ fontSize: "13px", color: colors.colorBlack4, margin: 0 }}>
                Where should this agent be deployed?
              </p>
            </div>
            <div className="flex flex-col gap-2">
              {channelOptions.map((ch) => {
                const isSelected = channels.includes(ch.id);
                return (
                  <CanaryCard key={ch.id} padding="medium" hasBorder onClick={() => toggleChannel(ch.id)}>
                    <div className="flex items-center justify-between" style={{ margin: "-4px 0" }}>
                      <div className="flex items-center gap-3">
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: 8,
                            backgroundColor: isSelected ? colors.colorBlueDark5 : colors.colorBlack7,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon
                            path={ch.icon}
                            size={0.9}
                            color={isSelected ? colors.colorBlueDark1 : colors.colorBlack4}
                          />
                        </div>
                        <span
                          style={{
                            fontSize: "14px",
                            fontWeight: 500,
                            color: colors.colorBlack1,
                          }}
                        >
                          {ch.label}
                        </span>
                      </div>
                      <CanarySwitch
                        checked={isSelected}
                        onChange={() => toggleChannel(ch.id)}
                      />
                    </div>
                  </CanaryCard>
                );
              })}
            </div>
          </div>
        );

      case 7:
        return (
          <div className="flex flex-col gap-6" style={{ maxWidth: 640 }}>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: colors.colorBlack1, margin: "0 0 4px" }}>
                Escalation Rules
              </h3>
              <p style={{ fontSize: "13px", color: colors.colorBlack4, margin: 0 }}>
                Define when this agent should hand off to a human
              </p>
            </div>
            <CanaryCard padding="medium" hasBorder>
              <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: colors.colorBlack1 }}>Handoff to Staff</div>
                  <div style={{ fontSize: "12px", color: colors.colorBlack4 }}>
                    Escalate conversations to staff when AI cannot help
                  </div>
                </div>
                <CanarySwitch checked={true} onChange={() => {}} />
              </div>
            </CanaryCard>

            <div>
              <label
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  color: colors.colorBlack2,
                  display: "block",
                  marginBottom: 8,
                }}
              >
                Avoided Topics
              </label>
              <p style={{ fontSize: "12px", color: colors.colorBlack4, margin: "0 0 12px" }}>
                Topics the AI should not reply to — messages will be flagged for staff
              </p>
              <div className="flex flex-wrap gap-2" style={{ marginBottom: 12 }}>
                {avoidedTopics.map((topic) => (
                  <CanaryChip
                    key={topic}
                    label={topic}
                    chipType={ChipType.REMOVABLE}
                    onRemove={() => setAvoidedTopics((prev) => prev.filter((t) => t !== topic))}
                  />
                ))}
              </div>
              <div className="flex gap-2">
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

            <CanarySelect
              label="Fallback Behavior"
              options={[
                { label: "Send to voicemail", value: "voicemail" },
                { label: "Promise callback", value: "callback" },
                { label: "Send email follow-up", value: "email" },
              ]}
              value="voicemail"
              onChange={() => {}}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 0 20px",
          borderBottom: `1px solid ${colors.colorBlack7}`,
          marginBottom: 20,
        }}
      >
        <div className="flex items-center gap-3">
          <CanaryButton
            type={ButtonType.ICON_SECONDARY}
            icon={<Icon path={mdiArrowLeft} size={0.9} />}
            onClick={onClose}
          />
          <div>
            <h2 style={{ fontSize: "18px", fontWeight: 600, color: colors.colorBlack1, margin: 0 }}>
              {selectedRole ? `Hiring: ${selectedRole.name}` : "Create Agent"}
            </h2>
            <span style={{ fontSize: "12px", color: colors.colorBlack4 }}>
              Step {step + 1} of {STEPS.length}: {STEPS[step]}
            </span>
          </div>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex gap-1" style={{ marginBottom: 24 }}>
        {STEPS.map((s, i) => (
          <div
            key={s}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              backgroundColor: i <= step ? colors.colorBlueDark1 : colors.colorBlack6,
              transition: "background-color 0.2s ease",
              cursor: i < step ? "pointer" : "default",
            }}
            onClick={() => { if (i < step) setStep(i); }}
          />
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 100 }}>
        {renderStep()}
      </div>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "16px 0 0",
          borderTop: `1px solid ${colors.colorBlack7}`,
          marginTop: "auto",
        }}
      >
        <CanaryButton
          type={ButtonType.OUTLINED}
          size={ButtonSize.NORMAL}
          onClick={() => (step > 0 ? setStep(step - 1) : onClose())}
          icon={<Icon path={mdiArrowLeft} size={0.7} />}
        >
          {step > 0 ? "Back" : "Cancel"}
        </CanaryButton>

        {step < STEPS.length - 1 ? (
          <CanaryButton
            type={ButtonType.PRIMARY}
            size={ButtonSize.NORMAL}
            isDisabled={!canNext()}
            onClick={() => setStep(step + 1)}
            icon={<Icon path={mdiArrowRight} size={0.7} />}
            iconPosition={"right" as any}
          >
            Next
          </CanaryButton>
        ) : (
          <CanaryButton
            type={ButtonType.PRIMARY}
            size={ButtonSize.NORMAL}
            color={ButtonColor.SUCCESS}
            onClick={onComplete}
            icon={<Icon path={mdiCheckOutline} size={0.7} />}
          >
            Deploy Agent
          </CanaryButton>
        )}
      </div>
    </div>
  );
}
