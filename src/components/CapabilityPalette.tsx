"use client";

import { useState } from "react";
import { CanaryInputSearch, colors } from "@canary-ui/components";
import Icon from "@mdi/react";
import {
  mdiBookOpenOutline,
  mdiMessageTextOutline,
  mdiCalendarOutline,
  mdiDatabaseOutline,
  mdiCreditCardOutline,
  mdiTrendingUp,
  mdiWrenchOutline,
  mdiPhoneOutline,
  mdiChevronDown,
  mdiChevronRight,
  mdiDragVertical,
  mdiLockOutline,
} from "@mdi/js";

export interface CapabilityItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: "foundation" | "core" | "premium" | "voice";
  locked?: boolean;
  lockedReason?: string;
}

export interface CapabilityCategory {
  id: string;
  name: string;
  icon: string;
  items: CapabilityItem[];
}

const tierBadge: Record<string, { bg: string; text: string; label: string }> = {
  foundation: { bg: colors.colorLightGreen5, text: colors.colorLightGreen1, label: "Included" },
  core: { bg: colors.colorBlueCanary5, text: colors.colorBlueCanary1, label: "Core" },
  premium: { bg: colors.colorWheat5, text: colors.colorWheat1, label: "Premium" },
  voice: { bg: colors.colorPurple5, text: colors.colorPurple1, label: "Voice" },
};

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    id: "knowledge",
    name: "Knowledge & Information",
    icon: mdiBookOpenOutline,
    items: [
      { id: "hotel-info", name: "Answer from Hotel Info", description: "FAQs, policies, and hotel information", icon: mdiBookOpenOutline, tier: "foundation" },
      { id: "google-maps", name: "Google Maps", description: "Directions and local recommendations", icon: mdiBookOpenOutline, tier: "foundation" },
      { id: "website-content", name: "Website Content", description: "Auto-ingested from hotel website", icon: mdiBookOpenOutline, tier: "foundation" },
      { id: "custom-docs", name: "Custom Documents", description: "Uploaded PDFs, menus, guides", icon: mdiBookOpenOutline, tier: "foundation" },
    ],
  },
  {
    id: "communication",
    name: "Guest Communication",
    icon: mdiMessageTextOutline,
    items: [
      { id: "send-confirmation", name: "Send Confirmation", description: "Send via email or SMS", icon: mdiMessageTextOutline, tier: "foundation" },
      { id: "handoff", name: "Handoff to Staff", description: "Escalate when AI cannot help", icon: mdiMessageTextOutline, tier: "foundation" },
      { id: "ota-review", name: "Respond to OTA Review", description: "Draft and send OTA responses", icon: mdiMessageTextOutline, tier: "foundation" },
      { id: "follow-up", name: "Send Follow-up", description: "Automated follow-up messages", icon: mdiMessageTextOutline, tier: "foundation" },
      { id: "feedback", name: "Collect Feedback", description: "Guest satisfaction surveys", icon: mdiMessageTextOutline, tier: "foundation" },
    ],
  },
  {
    id: "booking",
    name: "Booking & Reservations",
    icon: mdiCalendarOutline,
    items: [
      { id: "make-reservation", name: "Make a Reservation", description: "Search availability, create booking", icon: mdiCalendarOutline, tier: "core" },
      { id: "lookup-reservation", name: "Look Up Reservation", description: "Find and read back booking details", icon: mdiCalendarOutline, tier: "core" },
      { id: "modify-reservation", name: "Modify / Cancel", description: "Change dates, room, or cancel", icon: mdiCalendarOutline, tier: "core" },
      { id: "book-activity", name: "Book Activity", description: "Restaurant, spa, activity bookings", icon: mdiCalendarOutline, tier: "core" },
    ],
  },
  {
    id: "pms",
    name: "PMS Integration",
    icon: mdiDatabaseOutline,
    items: [
      { id: "guest-profile", name: "Guest Profile Lookup", description: "Retrieve guest profile from PMS", icon: mdiDatabaseOutline, tier: "core" },
      { id: "update-profile", name: "Update Guest Profile", description: "Update preferences and notes", icon: mdiDatabaseOutline, tier: "core" },
      { id: "room-status", name: "Room Status", description: "Check availability and status", icon: mdiDatabaseOutline, tier: "core" },
    ],
  },
  {
    id: "payments",
    name: "Payments & Billing",
    icon: mdiCreditCardOutline,
    items: [
      { id: "send-bill", name: "Send Bill / Receipt", description: "Send bill after identity verification", icon: mdiCreditCardOutline, tier: "premium" },
      { id: "process-payment", name: "Process Payment", description: "Charge or refund payment method", icon: mdiCreditCardOutline, tier: "premium", locked: true, lockedReason: "Requires Canary Payments" },
      { id: "payment-link", name: "Send Payment Link", description: "Generate secure payment link", icon: mdiCreditCardOutline, tier: "premium" },
    ],
  },
  {
    id: "revenue",
    name: "Revenue & Upsells",
    icon: mdiTrendingUp,
    items: [
      { id: "offer-upgrades", name: "Offer Upgrades", description: "Room upgrades, early check-in, late checkout", icon: mdiTrendingUp, tier: "premium" },
      { id: "promo-offers", name: "Promotional Offers", description: "Apply discounts and promotions", icon: mdiTrendingUp, tier: "premium", locked: true, lockedReason: "Requires Canary Upsells" },
    ],
  },
  {
    id: "operations",
    name: "Service & Operations",
    icon: mdiWrenchOutline,
    items: [
      { id: "service-requests", name: "Handle Service Requests", description: "Create maintenance/housekeeping tickets", icon: mdiWrenchOutline, tier: "foundation" },
      { id: "assign-task", name: "Assign Task", description: "Create and assign to team members", icon: mdiWrenchOutline, tier: "foundation" },
    ],
  },
  {
    id: "voice",
    name: "Voice & Telephony",
    icon: mdiPhoneOutline,
    items: [
      { id: "inbound-calls", name: "Inbound Calls", description: "Answer incoming phone calls", icon: mdiPhoneOutline, tier: "voice" },
      { id: "outbound-calls", name: "Outbound Calls", description: "Wake-up calls, confirmations", icon: mdiPhoneOutline, tier: "voice", locked: true, lockedReason: "Requires Canary Voice" },
      { id: "call-transfer", name: "Call Transfer", description: "Transfer to department or staff", icon: mdiPhoneOutline, tier: "voice" },
      { id: "voicemail", name: "Voicemail", description: "Capture and route voicemail", icon: mdiPhoneOutline, tier: "voice", locked: true, lockedReason: "Requires Canary Voice" },
    ],
  },
];

interface CapabilityPaletteProps {
  onDragStart: (item: CapabilityItem) => void;
  canvasItems: string[];
}

export default function CapabilityPalette({ onDragStart, canvasItems }: CapabilityPaletteProps) {
  const [search, setSearch] = useState("");
  const [expandedCats, setExpandedCats] = useState<string[]>(["knowledge", "communication", "booking"]);

  const toggleCat = (id: string) => {
    setExpandedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const filteredCategories = CAPABILITY_CATEGORIES.map((cat) => ({
    ...cat,
    items: cat.items.filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.items.length > 0);

  return (
    <div
      style={{
        width: 280,
        height: "100%",
        borderRight: `1px solid ${colors.colorBlack6}`,
        backgroundColor: colors.colorWhite,
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          padding: "12px 14px",
          borderBottom: `1px solid ${colors.colorBlack6}`,
          fontSize: "13px",
          fontWeight: 600,
          color: colors.colorBlack2,
        }}
      >
        Capabilities
      </div>
      <div style={{ padding: "12px 14px 10px" }}>
        <CanaryInputSearch
          placeholder="Search capabilities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size={"compact" as any}
        />
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 8px 16px" }}>
        {filteredCategories.map((cat) => {
          const isExpanded = expandedCats.includes(cat.id) || search.length > 0;
          return (
            <div key={cat.id} style={{ marginBottom: 0, borderBottom: `1px solid ${colors.colorBlack7}`, paddingBottom: 4 }}>
              <div
                onClick={() => toggleCat(cat.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 6px",
                  cursor: "pointer",
                  borderRadius: 4,
                }}
              >
                <Icon
                  path={isExpanded ? mdiChevronDown : mdiChevronRight}
                  size={0.65}
                  color={colors.colorBlack4}
                />
                <Icon path={cat.icon} size={0.65} color={colors.colorBlack3} />
                <span style={{ fontSize: "12px", fontWeight: 600, color: colors.colorBlack2 }}>
                  {cat.name}
                </span>
              </div>
              {isExpanded && (
                <div style={{ paddingLeft: 4 }}>
                  {cat.items.map((item) => {
                    const isOnCanvas = canvasItems.includes(item.id);
                    const isLocked = !!item.locked;
                    const isDisabled = isOnCanvas || isLocked;
                    const tier = tierBadge[item.tier];
                    return (
                      <div
                        key={item.id}
                        draggable={!isDisabled}
                        onDragStart={(e) => {
                          if (isDisabled) return;
                          e.dataTransfer.setData("capability", JSON.stringify(item));
                          onDragStart(item);
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "8px 10px",
                          borderRadius: 8,
                          cursor: isLocked ? "not-allowed" : (isOnCanvas ? "default" : "grab"),
                          opacity: isDisabled ? 0.5 : 1,
                          backgroundColor: colors.colorWhite,
                          border: `1px solid ${colors.colorBlack7}`,
                          transition: "border-color 0.1s, box-shadow 0.1s",
                          marginBottom: 4,
                        }}
                        onMouseEnter={(e) => {
                          if (!isDisabled) {
                            e.currentTarget.style.borderColor = colors.colorBlack5;
                            e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = colors.colorBlack7;
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        {isLocked ? (
                          <Icon path={mdiLockOutline} size={0.55} color={colors.colorBlack5} />
                        ) : (
                          <Icon path={mdiDragVertical} size={0.55} color={colors.colorBlack5} />
                        )}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div className="flex items-center gap-1">
                            <span style={{ fontSize: "12px", fontWeight: 500, color: isLocked ? colors.colorBlack4 : colors.colorBlack1 }}>
                              {item.name}
                            </span>
                            {item.tier !== "foundation" && (
                              <span
                                style={{
                                  fontSize: "8px",
                                  fontWeight: 700,
                                  padding: "1px 4px",
                                  borderRadius: 4,
                                  backgroundColor: tier.bg,
                                  color: tier.text,
                                  flexShrink: 0,
                                }}
                              >
                                {tier.label}
                              </span>
                            )}
                          </div>
                          <div
                            style={{
                              fontSize: "10px",
                              color: colors.colorBlack5,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {isLocked ? item.lockedReason : item.description}
                          </div>
                        </div>
                        {isOnCanvas && (
                          <span style={{ fontSize: "9px", color: colors.colorLightGreen1, fontWeight: 600 }}>
                            Added
                          </span>
                        )}
                        {isLocked && (
                          <span style={{ fontSize: "9px", color: colors.colorBlueDark1, fontWeight: 600, flexShrink: 0 }}>
                            Upgrade
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
