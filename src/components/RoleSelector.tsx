"use client";

import { CanaryCard, colors } from "@canary-ui/components";
import Icon from "@mdi/react";
import { ROLE_TEMPLATES, RoleTemplate } from "./AgentData";

interface RoleSelectorProps {
  selectedRole: string | null;
  onSelect: (template: RoleTemplate) => void;
}

export default function RoleSelector({
  selectedRole,
  onSelect,
}: RoleSelectorProps) {
  const categories = [
    "Guest-Facing",
    "Revenue",
    "Operations",
    "Guest Experience",
    "Back Office",
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: 600,
            color: colors.colorBlack1,
            margin: "0 0 4px",
          }}
        >
          What role do you need to fill?
        </h3>
        <p style={{ fontSize: "13px", color: colors.colorBlack4, margin: 0 }}>
          Choose a role template to get started with pre-configured skills and
          defaults
        </p>
      </div>

      {categories.map((category) => {
        const templates = ROLE_TEMPLATES.filter(
          (t) => t.category === category
        );
        if (templates.length === 0) return null;

        return (
          <div key={category} style={{ marginBottom: 24 }}>
            <h4
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: colors.colorBlack4,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                margin: "0 0 10px",
              }}
            >
              {category}
            </h4>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: "10px",
              }}
            >
              {templates.map((template) => {
                const isSelected = selectedRole === template.id;
                return (
                  <CanaryCard
                    key={template.id}
                    padding="medium"
                    hasBorder
                    onClick={() => onSelect(template)}
                  >
                    <div
                      style={{
                        border: isSelected
                          ? `2px solid ${colors.colorBlueDark1}`
                          : "2px solid transparent",
                        borderRadius: 8,
                        margin: -16,
                        padding: 16,
                        backgroundColor: isSelected
                          ? colors.colorBlueDark5
                          : "transparent",
                        transition: "all 0.15s ease",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 8,
                            backgroundColor: isSelected
                              ? colors.colorBlueDark1
                              : colors.colorBlack7,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon
                            path={template.icon}
                            size={0.85}
                            color={
                              isSelected
                                ? colors.colorWhite
                                : colors.colorBlack3
                            }
                          />
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: "13px",
                              fontWeight: 600,
                              color: colors.colorBlack1,
                            }}
                          >
                            {template.name}
                          </div>
                          <div
                            style={{
                              fontSize: "11px",
                              color: colors.colorBlack4,
                              lineHeight: "16px",
                            }}
                          >
                            {template.description}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CanaryCard>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
