import {
  mdiPhoneOutline,
  mdiMessageTextOutline,
  mdiCalendarOutline,
  mdiChatOutline,
  mdiDeskLampOn,
  mdiAccountTieOutline,
  mdiRoomServiceOutline,
  mdiCartOutline,
  mdiBedOutline,
  mdiWrenchOutline,
  mdiStarOutline,
  mdiHeartOutline,
  mdiCreditCardOutline,
  mdiCalculator,
  mdiAccountGroupOutline,
  mdiChartLineVariant,
} from "@mdi/js";

export interface RoleTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  defaultChannels: string[];
  defaultSkillCategories: string[];
  locked?: boolean;
  lockedReason?: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  roleIcon: string;
  description: string;
  status: "active" | "paused" | "draft";
  channels: string[];
  autonomy: string;
  activeEngagement: string;
  interactions24h: number;
  resolutionRate: number;
  createdAt: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  tier: "foundation" | "core" | "premium" | "voice";
  skills: Skill[];
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
}

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  steps: string[];
  trigger: string;
}

export const ROLE_TEMPLATES: RoleTemplate[] = [
  // Guest-Facing
  {
    id: "front-desk",
    name: "Front Desk Agent",
    description: "General guest inquiries, check-in support, FAQs",
    icon: mdiDeskLampOn,
    category: "Guest-Facing",
    defaultChannels: ["phone", "sms", "webchat"],
    defaultSkillCategories: ["knowledge", "communication", "operations"],
  },
  {
    id: "reservations",
    name: "Reservations Agent",
    description: "Availability, booking, modification, cancellation",
    icon: mdiCalendarOutline,
    category: "Guest-Facing",
    defaultChannels: ["phone", "email", "webchat"],
    defaultSkillCategories: ["knowledge", "communication", "booking"],
  },
  {
    id: "concierge",
    name: "Concierge Agent",
    description: "Local recommendations, restaurant bookings, transportation",
    icon: mdiAccountTieOutline,
    category: "Guest-Facing",
    defaultChannels: ["sms", "webchat", "whatsapp"],
    defaultSkillCategories: ["knowledge", "communication", "booking"],
  },
  {
    id: "guest-messaging",
    name: "Guest Messaging Agent",
    description: "Real-time text/chat communication with guests",
    icon: mdiMessageTextOutline,
    category: "Guest-Facing",
    defaultChannels: ["sms", "webchat", "whatsapp", "ota"],
    defaultSkillCategories: ["knowledge", "communication", "operations"],
  },
  {
    id: "voice-ai",
    name: "Voice AI Agent",
    description: "Inbound/outbound phone call management",
    icon: mdiPhoneOutline,
    category: "Guest-Facing",
    defaultChannels: ["phone"],
    defaultSkillCategories: ["knowledge", "communication", "booking", "voice"],
  },
  {
    id: "digital-checkin",
    name: "Digital Check-in / Check-out Agent",
    description: "Streamlined arrival and departure experience",
    icon: mdiBedOutline,
    category: "Guest-Facing",
    defaultChannels: ["sms", "email", "webchat"],
    defaultSkillCategories: ["knowledge", "communication", "booking", "pms"],
  },
  // Revenue
  {
    id: "sales-events",
    name: "Sales & Events Agent",
    description: "Group bookings, event inquiries, proposals",
    icon: mdiAccountGroupOutline,
    category: "Revenue",
    defaultChannels: ["email", "phone", "webchat"],
    defaultSkillCategories: ["knowledge", "communication", "booking", "revenue"],
    locked: true,
    lockedReason: "Requires Canary Sales add-on",
  },
  {
    id: "upsells-revenue",
    name: "Upsells & Revenue Agent",
    description: "Room upgrades, add-ons, packages",
    icon: mdiCartOutline,
    category: "Revenue",
    defaultChannels: ["sms", "email", "webchat"],
    defaultSkillCategories: ["knowledge", "communication", "revenue"],
  },
  // Operations
  {
    id: "housekeeping",
    name: "Housekeeping Coordination Agent",
    description: "Room status, guest requests, task assignment",
    icon: mdiRoomServiceOutline,
    category: "Operations",
    defaultChannels: ["internal", "sms"],
    defaultSkillCategories: ["communication", "operations", "pms"],
  },
  {
    id: "maintenance",
    name: "Maintenance & Service Requests Agent",
    description: "Work orders, issue tracking, dispatch",
    icon: mdiWrenchOutline,
    category: "Operations",
    defaultChannels: ["internal", "sms"],
    defaultSkillCategories: ["communication", "operations"],
  },
  // Guest Experience
  {
    id: "feedback-reviews",
    name: "Guest Feedback & Reviews Agent",
    description: "Survey collection, review responses, sentiment tracking",
    icon: mdiStarOutline,
    category: "Guest Experience",
    defaultChannels: ["email", "sms", "ota"],
    defaultSkillCategories: ["knowledge", "communication"],
  },
  {
    id: "loyalty",
    name: "Loyalty & Personalization Agent",
    description: "Loyalty program, guest preferences, personalized offers",
    icon: mdiHeartOutline,
    category: "Guest Experience",
    defaultChannels: ["email", "sms", "webchat"],
    defaultSkillCategories: ["knowledge", "communication", "revenue", "pms"],
    locked: true,
    lockedReason: "Requires Canary Loyalty add-on",
  },
  // Back Office
  {
    id: "finance",
    name: "Finance & Payments Agent",
    description: "Billing, payment processing, refunds",
    icon: mdiCreditCardOutline,
    category: "Back Office",
    defaultChannels: ["email", "internal"],
    defaultSkillCategories: ["communication", "payments"],
    locked: true,
    lockedReason: "Requires Canary Payments add-on",
  },
  {
    id: "controller",
    name: "Controller / Reconciliation Agent",
    description: "Revenue reconciliation, financial reporting",
    icon: mdiCalculator,
    category: "Back Office",
    defaultChannels: ["internal", "email"],
    defaultSkillCategories: ["payments", "pms"],
    locked: true,
    lockedReason: "Requires Canary Finance add-on",
  },
  {
    id: "payroll",
    name: "Payroll & Staff Operations Agent",
    description: "Staff scheduling, payroll support",
    icon: mdiChartLineVariant,
    category: "Back Office",
    defaultChannels: ["internal", "email"],
    defaultSkillCategories: ["communication", "operations"],
    locked: true,
    lockedReason: "Requires Canary Staff Operations add-on",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "knowledge",
    name: "Knowledge & Information",
    description: "Answer from hotel info, FAQs, and AI Answers",
    tier: "foundation",
    skills: [
      { id: "hotel-info", name: "Answer from Hotel Info", description: "Answers using uploaded FAQs, policies, and hotel information", enabled: true },
      { id: "google-maps", name: "Google Maps", description: "Directions, nearby attractions, and local recommendations", enabled: true },
      { id: "website-content", name: "Website Content", description: "Auto-ingested from hotel website", enabled: false },
      { id: "custom-docs", name: "Custom Documents", description: "Uploaded PDFs, menus, spa guides, etc.", enabled: false },
    ],
  },
  {
    id: "communication",
    name: "Guest Communication",
    description: "Send messages, escalate, and respond to reviews",
    tier: "foundation",
    skills: [
      { id: "send-confirmation", name: "Send Confirmation", description: "Send confirmation via email or SMS", enabled: true },
      { id: "handoff", name: "Handoff to Staff", description: "Escalate conversations to staff when AI cannot help", enabled: true },
      { id: "ota-review", name: "Respond to OTA Review", description: "Draft and send responses to OTA reviews", enabled: false },
      { id: "follow-up", name: "Send Follow-up Messages", description: "Automated follow-up after interactions", enabled: false },
      { id: "feedback", name: "Collect Guest Feedback", description: "Send and collect guest satisfaction surveys", enabled: false },
    ],
  },
  {
    id: "booking",
    name: "Booking & Reservations",
    description: "Create, modify, and look up reservations",
    tier: "core",
    skills: [
      { id: "make-reservation", name: "Make a Reservation", description: "Collect dates, party size, search availability, send confirmation", enabled: true },
      { id: "lookup-reservation", name: "Look Up a Reservation", description: "Find booking, read back dates, room type, rate, confirmation #", enabled: true },
      { id: "modify-reservation", name: "Modify / Cancel Reservation", description: "Change dates, room type, or cancel booking", enabled: false },
      { id: "book-activity", name: "Book Restaurant / Spa / Activity", description: "Make ancillary bookings for guests", enabled: false },
    ],
  },
  {
    id: "pms",
    name: "PMS Integration",
    description: "Access and update property management system data",
    tier: "core",
    skills: [
      { id: "guest-profile", name: "Look Up Guest Profile", description: "Retrieve guest profile and preferences from PMS", enabled: false },
      { id: "update-profile", name: "Update Guest Profile", description: "Update guest preferences and notes", enabled: false },
      { id: "room-status", name: "Check Room Status", description: "Check room availability and housekeeping status", enabled: false },
      { id: "housekeeping-status", name: "View/Update Housekeeping Status", description: "Update room cleaning status in PMS", enabled: false },
    ],
  },
  {
    id: "payments",
    name: "Payments & Billing",
    description: "Process payments, send payment links, look up billing",
    tier: "premium",
    skills: [
      { id: "send-bill", name: "Send Bill/Receipt", description: "Send a guest their bill after verifying identity", enabled: false },
      { id: "process-payment", name: "Process Payment or Refund", description: "Charge or refund a guest's payment method", enabled: false },
      { id: "payment-link", name: "Send Payment Link", description: "Generate and send a secure payment link", enabled: false },
      { id: "billing-lookup", name: "Look Up Billing / Folio", description: "Retrieve a guest's billing history", enabled: false },
    ],
  },
  {
    id: "revenue",
    name: "Revenue & Upsells",
    description: "Offer upgrades, packages, and promotional offers",
    tier: "premium",
    skills: [
      { id: "offer-upgrades", name: "Offer Upgrades and Add-Ons", description: "Suggest early check-in, late checkout, room upgrades", enabled: false },
      { id: "promo-offers", name: "Apply Promotional Offers", description: "Apply discounts and promotional pricing", enabled: false },
      { id: "upsell-tracking", name: "Track Upsell Conversion", description: "Monitor and report on upsell performance", enabled: false },
    ],
  },
  {
    id: "operations",
    name: "Service & Operations",
    description: "Handle service requests and internal task management",
    tier: "foundation",
    skills: [
      { id: "service-requests", name: "Handle Service Requests", description: "Take maintenance, housekeeping, or other requests; create tickets", enabled: true },
      { id: "assign-task", name: "Assign Task to Staff", description: "Create and assign tasks to team members", enabled: false },
      { id: "room-facility-status", name: "Update Room / Facility Status", description: "Update status of rooms and facilities", enabled: false },
    ],
  },
  {
    id: "voice",
    name: "Voice & Telephony",
    description: "Handle inbound/outbound calls, transfers, voicemail",
    tier: "voice",
    skills: [
      { id: "inbound-calls", name: "Handle Inbound Calls", description: "Answer and route incoming phone calls", enabled: false },
      { id: "outbound-calls", name: "Make Outbound Calls", description: "Place wake-up calls, confirmations, and follow-ups", enabled: false },
      { id: "call-transfer", name: "Transfer Call", description: "Transfer to department or staff member", enabled: false },
      { id: "voicemail", name: "Voicemail Capture & Routing", description: "Record and route voicemail messages", enabled: false },
    ],
  },
];

export const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    id: "booking-request",
    name: "Booking Request",
    description: "Handle inbound booking inquiries end-to-end",
    trigger: "Guest inquires about booking",
    steps: [
      "Greet guest, collect dates and preferences",
      "Check availability in PMS",
      "Present options and negotiate rate",
      "Send payment link to collect credit card",
      "Create reservation in PMS",
      "Send confirmation with booking details",
    ],
  },
  {
    id: "guest-complaint",
    name: "Guest Complaint",
    description: "Handle complaints with severity-based escalation",
    trigger: "Guest expresses dissatisfaction",
    steps: [
      "Acknowledge and empathize, collect details",
      "Assess severity via sentiment analysis",
      "Offer resolution or escalate to staff",
      "Log resolution and send follow-up",
    ],
  },
  {
    id: "service-request",
    name: "Service Request",
    description: "Process guest service requests with tracking",
    trigger: "Guest requests service (towels, maintenance, etc.)",
    steps: [
      "Confirm request details and room number",
      "Create ticket in operations system",
      "Confirm to guest with estimated time",
      "Monitor and notify on completion or delay",
    ],
  },
  {
    id: "check-in-upsell",
    name: "Check-in Upsell",
    description: "Personalized upsell offers during check-in",
    trigger: "Guest completes digital check-in",
    steps: [
      "Look up reservation and guest history",
      "Check available upgrades and add-ons",
      "Select best offer based on guest profile",
      "Send personalized offer with booking link",
      "Process payment and update reservation if accepted",
    ],
  },
  {
    id: "group-inquiry",
    name: "Group / Event Inquiry",
    description: "Handle group booking and event inquiries",
    trigger: "Inquiry about group booking or event",
    steps: [
      "Collect event details (type, dates, headcount)",
      "Check group availability in PMS",
      "Generate preliminary proposal",
      "Send proposal and notify Sales team",
      "Follow up if no response in 48 hours",
    ],
  },
];

export const CHANNEL_OPTIONS = [
  { id: "phone", label: "Phone / Voice", icon: "mdiPhoneOutline" },
  { id: "sms", label: "SMS / Text", icon: "mdiMessageTextOutline" },
  { id: "email", label: "Email", icon: "mdiEmailOutline" },
  { id: "webchat", label: "Web Chat", icon: "mdiChatOutline" },
  { id: "whatsapp", label: "WhatsApp", icon: "mdiWhatsapp" },
  { id: "internal", label: "Internal Staff", icon: "mdiAccountGroupOutline" },
  { id: "ota", label: "OTA Channels", icon: "mdiEarth" },
];

export const AUTONOMY_LEVELS = [
  {
    id: "full",
    name: "Full Autonomy",
    description: "Responds to all interactions, handles everything within assigned skills",
  },
  {
    id: "guided",
    name: "Guided Autonomy",
    description: "Responds when it has strong context; flags uncertain cases for staff review",
  },
  {
    id: "supervised",
    name: "Supervised",
    description: "Only responds when the answer matches curated AI Answers and property info",
  },
];

export const SAMPLE_AGENTS: Agent[] = [
  {
    id: "1",
    name: "Alex",
    role: "Voice AI Agent",
    roleIcon: mdiPhoneOutline,
    description: "Handle all inbound and outbound phone calls for the front desk, answer guest questions, and route calls.",
    status: "active",
    channels: ["phone"],
    autonomy: "Full Autonomy",
    activeEngagement: "On a call with a guest about late checkout.",
    interactions24h: 127,
    resolutionRate: 89,
    createdAt: "2026-03-15",
  },
  {
    id: "2",
    name: "Javis",
    role: "Guest Messaging Agent",
    roleIcon: mdiMessageTextOutline,
    description: "Handle incoming guest communications via SMS, WhatsApp, OTA, and email channels.",
    status: "active",
    channels: ["sms", "webchat", "whatsapp"],
    autonomy: "Guided Autonomy",
    activeEngagement: "Engaging with 2 guests via SMS.",
    interactions24h: 84,
    resolutionRate: 94,
    createdAt: "2026-03-18",
  },
  {
    id: "3",
    name: "Sam",
    role: "Reservations Agent",
    roleIcon: mdiCalendarOutline,
    description: "Manage reservation inquiries, bookings, modifications, and cancellations across all channels.",
    status: "paused",
    channels: ["email", "phone", "webchat"],
    autonomy: "Supervised",
    activeEngagement: "Paused — no active conversations.",
    interactions24h: 0,
    resolutionRate: 91,
    createdAt: "2026-03-20",
  },
  {
    id: "4",
    name: "Ava",
    role: "Webchat Agent",
    roleIcon: mdiChatOutline,
    description: "Communicate with guests on web chat interfaces across hotel domains. Provide hotel information, handle bookings, and answer questions in real time.",
    status: "active",
    channels: ["webchat"],
    autonomy: "Full Autonomy",
    activeEngagement: "Chatting with 5 guests across 3 hotel domains.",
    interactions24h: 203,
    resolutionRate: 96,
    createdAt: "2026-03-22",
  },
];

export const TONE_OPTIONS = [
  { label: "Natural — Friendly, brand-neutral tone", value: "natural" },
  { label: "Formal — Professional, luxury tone", value: "formal" },
  { label: "Casual — Relaxed, boutique tone", value: "casual" },
  { label: "Luxury — Elevated, white-glove tone", value: "luxury" },
];
