# Canary AI Agent Builder — Product Requirements Document

## Overview

The Canary AI Agent Builder empowers hotels to create **virtual employees** — AI-powered team members that handle real operational tasks across every guest and staff touchpoint. Hotel General Managers can "hire" virtual employees the same way they'd hire real staff: define the role, write a job description, assign skills, set behavioral guidelines, and deploy them to work.

No code. No technical expertise. Just describe the employee you need.

---

## Problem Statement

Hotels are understaffed, over-tasked, and losing revenue to unanswered calls, slow response times, and inconsistent guest experiences. **82% of hotel properties** are set to accelerate AI adoption in 2026, yet **only 25% say they are ready** — and **40% say they are not ready at all**.

The current landscape fails hotels in two ways:
- **Generic AI platforms** (Voiceflow, Copilot Studio, etc.) aren't built for hospitality — they require technical staff to configure and lack hotel-specific integrations
- **Pre-built hotel AI solutions** (Lance.live, HiJiffy, etc.) deploy rigid, one-size-fits-all agents that hotels can't customize to their unique brand and operations

Meanwhile, **integration remains the #1 pain point** (38% of hoteliers), with 27% of hotels relying on 7+ disconnected technology platforms. And OTAs are weaponizing AI — Booking.com and Expedia are embedding into ChatGPT and Operator, threatening to further disintermediate hotels from their guests.

Hotel GMs need a way to **build their own AI team members** — ones that understand hospitality, integrate with their existing systems, and can be customized to match their brand and operations.

---

## Target User

**Hotel General Managers** — non-technical operators who think in terms of staff, roles, and guest experience. The entire experience must be visual, intuitive, and free of technical jargon.

---

## Core Concept: Virtual Employees

The central paradigm is **hiring virtual employees**, not "building AI agents." Every interaction in the platform maps to how a GM already thinks about staffing:

| Hotel Thinking | Platform Concept |
|---|---|
| Hire a new employee | Create a virtual employee from a role template |
| Write a job description | Define responsibilities and scope |
| Train them | Assign skills and knowledge |
| Set expectations | Configure personality, tone, and brand voice |
| Assign them to a station | Deploy to channels (phone, text, email, OTA, etc.) |
| Set ground rules | Define escalation rules and guardrails |
| Performance review | Dashboard, metrics, conversation logs |

---

## Existing Foundation

The Agent Builder is **not a greenfield product**. Canary already ships the core building blocks across its Messages, Webchat, and Voice products:

| Existing Capability | Where It Lives Today | Agent Builder Evolution |
|---|---|---|
| **Tools** — toggle-based connectors (Knowledge Base, Handoff, Google Maps, Service Requests, Upsells & Add-ons) | Messages / Webchat config | Become **Skill Categories** that GMs assign to virtual employees |
| **Actions** — task-specific capabilities (Answer from Hotel Info, Make a Reservation, Look Up a Reservation, Send Bill/Receipt, Offer Upgrades, Handle Service Requests) | Voice agent config | Become **individual skills** within categories, extended to all channels |
| **Response Mode** — 3 confidence tiers (Always responding / Based on available info / AI Answers only) | Messages / Webchat config | Becomes **Autonomy Level** — how much latitude the virtual employee has |
| **Tone & Style** — formality dropdown + custom tone-of-voice prompt | Messages / Webchat config | Becomes **Personality & Brand Voice** step in the builder |
| **Avoided Topics** — chip-based topic blocklist that flags to staff | Messages / Webchat config | Becomes part of **Escalation Rules** (topic-based triggers) |
| **Create Action** button — custom action builder | Voice config | Becomes the **custom skill builder**, extended to all channels |

### The Opportunity

Instead of GMs configuring these settings separately per product (Messages, Webchat, Voice), the Agent Builder:
1. **Unifies** — configure a virtual employee once, deploy to any channel
2. **Elevates** — wraps existing capabilities in the intuitive "virtual employee" metaphor
3. **Extends** — adds role templates, composable skills, observability, and the builder wizard on top

This means V1 can ship faster than a greenfield build — much of the backend capability already exists.

---

## V1 Scope

### Focus: Builder Platform + Starter Templates

V1 prioritizes the **builder/configuration experience** — a unified layer on top of Canary's existing AI capabilities that lets GMs create and manage virtual employees. Ship with 2–3 starter role templates to demonstrate value, then rapidly expand the template library.

### Suggested Starter Templates for V1
- **Voice AI Employee (Call Handling)** — highest pain point; unanswered calls = lost revenue. Builds on existing Voice Actions.
- **Guest Messaging Employee** — natural fit with Canary's existing messaging product. Builds on existing Tools + Response Mode.
- **Reservations Employee** — direct revenue impact. Combines Voice Actions + Messaging Tools.

---

## Role Templates (Full Roadmap)

15 role templates covering the full hotel operations spectrum:

### Guest-Facing Roles
- **Front Desk Employee** — general guest inquiries, check-in support, FAQs
- **Reservations Employee** — availability, booking, modification, cancellation
- **Concierge Employee** — local recommendations, restaurant bookings, transportation
- **Guest Messaging Employee** — real-time text/chat communication with guests
- **Voice AI Employee (Call Handling)** — inbound/outbound phone call management
- **Digital Check-in / Check-out Employee** — streamlined arrival and departure

### Revenue Roles
- **Sales & Events Employee** — group bookings, event inquiries, proposals
- **Upsells & Revenue Employee** — room upgrades, add-ons, packages

### Operations Roles
- **Housekeeping Coordination Employee** — room status, guest requests, task assignment
- **Maintenance & Service Requests Employee** — work orders, issue tracking, dispatch

### Guest Experience Roles
- **Guest Feedback & Reviews Employee** — survey collection, review responses, sentiment tracking
- **Loyalty & Personalization Employee** — loyalty program, guest preferences, personalized offers

### Back Office Roles
- **Finance & Payments Employee** — billing, payment processing, refunds
- **Controller / Reconciliation Employee** — revenue reconciliation, financial reporting
- **Payroll & Staff Operations Employee** — staff scheduling, payroll support

---

## The Builder Experience

The builder follows a **progressive disclosure** UX pattern — revealing complexity in layers rather than all at once (research shows 2-3 layers maximum before user frustration). Each step starts with sensible defaults the GM can accept or customize.

### Step 1: Choose a Role
GM selects from the template library. Each template comes pre-configured with sensible defaults for that role — skills, channels, and behavioral guidelines. The experience feels like browsing job openings and picking the one you need to fill.

### Step 2: Write the Job Description
Plain-language description of what this virtual employee is responsible for. This grounds the AI's behavior and scope. No flowcharts, no decision trees — just describe the role in your own words.

Example:
> "Handle all inbound phone calls to the front desk. Answer questions about the hotel, transfer to a real person if the caller is upset or asks for a manager. Always offer late checkout when relevant."

### Step 3: Assign Skills
Skills are **composable building blocks** — the capabilities and knowledge a virtual employee has access to. GMs mix and match skills per employee using a toggle-based interface (building on Canary's existing **Tools** pattern). Each skill is modular, well-documented, and independently testable. GMs can also create custom skills via the **"Create Action"** flow already available in Voice.

**Action Skills** (what they can do) — organized by category:

**Knowledge & Information** *(builds on existing Knowledge Base tool)*
- Answer from Hotel Info — answers using uploaded FAQs, policies, and hotel information
- Google Maps — directions, nearby attractions, and local recommendations
- Website content — auto-ingested from hotel website
- Custom documents — uploaded PDFs, menus, spa guides, etc.

**Guest Communication** *(builds on existing Handoff tool)*
- Send confirmation (email, SMS)
- Handoff to staff — escalate when AI cannot help
- Respond to OTA review
- Send follow-up messages
- Collect guest feedback / survey

**Booking & Reservations** *(builds on existing Voice Actions)*
- Make a Reservation — collect dates, party size, search availability, send confirmation
- Look Up a Reservation — find booking, read back details (dates, room type, rate, confirmation #)
- Modify / cancel reservation
- Book restaurant / spa / activity

**Payments & Billing** *(builds on existing Send Bill/Receipt action)*
- Send Bill/Receipt — send bill after verifying guest identity
- Process payment or refund
- Send payment link
- Look up billing / folio

**Revenue & Upsells** *(builds on existing Upsells & Add-ons tool + Offer Upgrades action)*
- Offer Upgrades and Add-Ons — suggest early check-in, late checkout, room upgrades; send booking link
- Apply promotional offers
- Track upsell conversion

**Service & Operations** *(builds on existing Service Requests tool + Handle Service Requests action)*
- Handle Service Requests — take maintenance, housekeeping, or other requests; create tickets
- Assign task to staff member
- Update room / facility status

**Voice & Telephony**
- Handle inbound calls
- Make outbound calls (wake-up, confirmation)
- Transfer call to department / staff member
- Voicemail capture and routing

> **Note:** Each category maps to a monetization tier (see Monetization section). Knowledge & Information skills are always included free — the more knowledge a hotel adds, the stickier the platform.

**Custom Skills**
GMs can create their own skills using the **"Create Action"** builder (extending the existing Voice capability to all channels). Define:
- Action name and description
- What information to collect from the guest
- What system to connect to
- What confirmation to send

Knowledge skills are powered by **hybrid retrieval** (combining keyword and semantic search) to ensure accurate, hallucination-resistant responses grounded in the hotel's actual data.

### Step 3b: Design Workflows

Skills are individual capabilities. **Workflows** chain skills together into multi-step processes that the virtual employee executes autonomously — turning it from a responder into a worker that completes entire jobs end-to-end.

#### What Is a Workflow?

A workflow defines: **"When X happens, do steps 1 → 2 → 3 → ... until the job is done."**

It's how a GM teaches a virtual employee to handle a complete scenario, not just answer a single question. Each step in a workflow uses one or more skills, with decision logic between steps.

#### Example Workflows

**Booking Request Workflow** (Email / SMS / OTA)
```
Trigger: Guest inquires about booking (via email, text, or OTA message)
  ↓
Step 1: Greet guest, collect dates, party size, room preferences
  ↓
Step 2: Check availability in PMS
  ├─ Available → present options and rates, negotiate if needed
  └─ Not available → suggest alternate dates or room types
  ↓
Step 3: Guest confirms → send payment link to collect credit card
  ↓
Step 4: Payment received → create reservation in PMS
  ↓
Step 5: Send confirmation email/SMS with booking details
  ↓
Step 6: 24 hours before arrival → send pre-check-in link + upsell offers
```

**Guest Complaint Workflow** (Any channel)
```
Trigger: Guest expresses dissatisfaction or complaint
  ↓
Step 1: Acknowledge and empathize, collect details
  ↓
Step 2: Assess severity (sentiment analysis)
  ├─ Low severity → offer resolution (late checkout, amenity credit)
  ├─ Medium severity → offer resolution + notify manager
  └─ High severity → immediate handoff to staff with full context
  ↓
Step 3: If resolved by AI → log resolution, send follow-up message
  ↓
Step 4: Next day → send satisfaction check-in
```

**Group / Event Inquiry Workflow** (Email)
```
Trigger: Inquiry about group booking or event
  ↓
Step 1: Collect event details (type, dates, headcount, budget, F&B needs)
  ↓
Step 2: Check group availability in PMS
  ↓
Step 3: Generate preliminary proposal with rates
  ↓
Step 4: Send proposal to guest + notify Sales team
  ↓
Step 5: Follow up if no response in 48 hours
  ├─ Guest interested → schedule site visit or call, handoff to Sales
  └─ Guest declines → log reason, send future promotion opt-in
```

**Service Request Workflow** (SMS / Voice / Webchat)
```
Trigger: Guest requests service (towels, maintenance, etc.)
  ↓
Step 1: Confirm request details and room number
  ↓
Step 2: Create ticket in operations system (ALICE/Quore/PMS)
  ↓
Step 3: Confirm to guest with estimated time
  ↓
Step 4: Monitor ticket status
  ├─ Completed → send "Your request is done" message
  └─ Delayed → proactively notify guest with updated ETA
```

**Upsell on Check-in Workflow** (Automated)
```
Trigger: Guest completes digital check-in
  ↓
Step 1: Look up reservation + guest history in PMS
  ↓
Step 2: Check available upgrades and add-ons
  ↓
Step 3: Select best offer based on guest profile
  ├─ Returning guest → loyalty-tier upgrade offer
  ├─ Special occasion detected → romance/celebration package
  └─ Default → early check-in, late checkout, or room upgrade
  ↓
Step 4: Send personalized upsell message with booking link
  ↓
Step 5: If accepted → process payment, update reservation in PMS
```

#### Workflow Builder UX

Two modes, matching GM comfort level:

**Natural Language Mode** (primary — for most GMs)
> GM describes the workflow in plain language:
> *"When someone emails about booking a room, help them find availability, negotiate the rate if needed, collect their credit card via payment link, create the reservation, and send a confirmation. Follow up 24 hours before arrival with check-in info."*
>
> The platform interprets this and generates the workflow, showing the GM a visual preview to confirm.

**Visual Flow Mode** (advanced — for GMs who want fine-grained control)
> Drag-and-drop step editor:
> - Add steps from a skill palette
> - Define branching conditions (if/then logic)
> - Set timing between steps (immediate, delayed, scheduled)
> - Preview the full workflow as a visual flowchart

#### Workflow Components

| Component | Description | Example |
|---|---|---|
| **Trigger** | What starts the workflow | "Guest sends email about booking" / "Check-in completed" / "OTA message received" |
| **Steps** | Sequential actions using assigned skills | Check availability → Send payment link → Create reservation |
| **Conditions** | Branching logic between steps | "If room available → proceed" / "If complaint severity > high → handoff" |
| **Wait / Delay** | Pause between steps | "Wait until payment received" / "Follow up in 48 hours" |
| **Loops** | Repeat until condition met | "Negotiate rate — up to 3 rounds, then offer best available or handoff" |
| **Handoff points** | Where human staff takes over | "If guest requests manager" / "If negotiation exceeds discount authority" |
| **Notifications** | Alert staff at any step | "Notify Sales when group inquiry > 50 rooms" |

#### Workflow Guardrails

GMs set boundaries on what workflows can do autonomously:
- **Discount authority** — max % discount the virtual employee can offer before escalating (e.g., "up to 15% off rack rate")
- **Spending limits** — max refund or credit amount without manager approval
- **Negotiation rounds** — how many back-and-forth exchanges before escalating to a human
- **Approval gates** — specific steps that require human approval before proceeding (e.g., "get manager sign-off before confirming group bookings over 20 rooms")

#### Pre-built Workflow Templates

Each role template (Step 1) comes with **pre-configured workflows** that GMs can use as-is or customize:

| Role Template | Included Workflows |
|---|---|
| Voice AI Employee | Inbound call routing, reservation inquiry, service request, wake-up call |
| Guest Messaging Employee | FAQ response, service request, complaint handling, check-in reminder |
| Reservations Employee | Booking request, modification, cancellation, group inquiry, follow-up |
| Front Desk Employee | Walk-in inquiry, complaint escalation, lost & found, local recommendations |
| Upsells & Revenue Employee | Check-in upsell, pre-arrival offer, loyalty upgrade, package promotion |

---

## Integrations & MCP Connectors

Virtual employees are only as powerful as the systems they can access. The platform supports two integration layers: **native integrations** with hotel systems and **MCP (Model Context Protocol) connectors** for extensibility.

### Native Integrations

Pre-built, maintained by Canary. These connect virtual employees directly to the systems hotels already use.

**Property Management Systems (PMS)**
- Oracle Opera / Opera Cloud
- Mews
- Cloudbeds
- Stayntouch
- Maestro
- RoomKey
- *Additional PMS integrations via Canary's existing connectivity*

**Central Reservation Systems (CRS)**
- SynXis (Sabre)
- Pegasus
- Windsurfer

**Channel Managers / OTAs**
- Expedia (messaging + reviews)
- Booking.com (messaging + reviews)
- Hotels.com
- Airbnb
- Google Hotel Ads

**Payment Processors**
- Stripe
- Adyen
- Shift4
- *Via Canary's existing payment infrastructure*

**CRM & Guest Profiles**
- Salesforce Hospitality Cloud
- Revinate
- Cendyn
- Profitroom
- Guest profile data from PMS

**Communication Platforms**
- Twilio (SMS, Voice, WhatsApp)
- SendGrid (Email)
- Hotel phone systems (SIP trunking)

**Operations & Task Management**
- ALICE by Actabl
- Quore
- Flexkeeping
- Optii Solutions

**Revenue Management**
- IDeaS
- Duetto
- Atomize

### MCP Connectors (Extensible)

**Model Context Protocol (MCP)** is an open standard (originated by Anthropic, now under the Agentic AI Foundation / Linux Foundation) that standardizes how AI agents integrate with external tools and data sources. Supporting MCP means:

1. **Any MCP-compatible service** can be connected to a virtual employee without Canary building a custom integration
2. **Third-party developers** can publish MCP servers that hotels plug into their virtual employees
3. **Hotels with engineering teams** can build private MCP connectors for proprietary internal systems

#### How It Works for GMs

In the builder, integrations appear alongside skills:

**Integrations Panel**
- **Connected** — systems already linked to the property (auto-detected from Canary config)
- **Available** — native integrations ready to enable with one click
- **MCP Marketplace** — browse and connect third-party MCP connectors
- **Custom MCP** — connect a private MCP server URL (for hotels with dev teams or IT partners)

Each integration unlocks new skills for virtual employees. For example:
- Connecting **Opera PMS** → unlocks "Look Up Reservation," "Check Room Status," "Update Guest Profile" skills
- Connecting **IDeaS RMS** → unlocks "Dynamic Pricing Recommendation" skill
- Connecting **ALICE** → unlocks "Assign Task to Staff" skill
- Connecting a **custom MCP server** for the hotel's spa booking system → unlocks "Book Spa Appointment" skill

#### MCP Architecture Benefits

| Benefit | Detail |
|---|---|
| **Future-proof** | As the MCP ecosystem grows, new integrations become available automatically without Canary engineering effort |
| **Hotel IT friendly** | Hotels with custom or legacy systems can expose them via MCP without waiting for Canary to build a native integration |
| **Partner ecosystem** | PMS vendors, revenue management providers, and operations tools can publish MCP servers that work with Canary out of the box |
| **Open standard** | MCP is backed by the Agentic AI Foundation (Anthropic, OpenAI, Block, Linux Foundation) — not a proprietary lock-in |

#### Integration Dependencies

Skills automatically show availability based on connected integrations:

| Skill Category | Required Integration | If Not Connected |
|---|---|---|
| Knowledge & Information | None (uses Canary data) | Always available |
| Guest Communication | None (uses Canary messaging) | Always available |
| Booking & Reservations | PMS or CRS | Grayed out: "Connect your PMS to unlock" |
| Payments & Billing | Payment processor | Grayed out: "Connect payment system to unlock" |
| Service & Operations | Operations platform (or PMS) | Basic mode (creates internal ticket); full mode requires ALICE/Quore/etc. |
| Revenue & Upsells | Revenue management (optional) | Basic upsells work; dynamic pricing recommendations require RMS |
| Voice & Telephony | Telephony provider (Twilio/SIP) | Grayed out: "Connect phone system to unlock" |

### Step 4: Set Personality & Brand Voice
Builds on Canary's existing **Tone & Style** configuration, extended for the virtual employee model:
- **Formality level**: Natural (friendly, brand-neutral), Formal (luxury/upscale), Casual (boutique/lifestyle) — or custom
- **Tone of voice prompt**: free-text instructions for how the employee should communicate (e.g., "Always address guests by their full name. Do not use titles like Mr., Mrs., Ms., or Dr.")
- **Languages**: multi-language support for international guests (instant translation is one of the highest-value AI capabilities in hospitality)
- **Voice selection**: for phone employees, choose from 380+ voices across 75+ languages — including gender, accent, speaking style, and emotional tone. Neural TTS delivers human-like intonation and emphasis. 67% of customers want AI voice agents that dynamically adjust tone.
- **Hotel branding**: employee introduces itself with the hotel's name, follows brand guidelines

### Step 5: Set Autonomy Level
Builds on Canary's existing **Response Mode**, reframed as how much independence the virtual employee has:
- **Full autonomy** — responds to all interactions, handles everything within its assigned skills (maps to "Always responding")
- **Guided autonomy** — responds when it has strong context from knowledge base, PMS, or booking data; flags uncertain cases for staff review (maps to "Respond based on all available information")
- **Supervised** — only responds when the answer matches curated AI Answers and property info; everything else goes to staff (maps to "Respond based on AI Answers and Property Info only")

GMs can start supervised and increase autonomy as they build trust — a natural progression that mirrors how you'd manage a new human employee.

### Step 6: Assign Channels
Deploy the virtual employee to one or more channels:
- **Phone / Voice** (inbound and outbound)
- **SMS / Text**
- **Email**
- **Web chat** (embedded on hotel website)
- **WhatsApp / messaging apps**
- **Internal staff channels**
- **OTA channels** (Expedia, Hotels.com, Booking.com, etc.)

### Step 7: Set Escalation Rules
The #1 complaint about hotel AI is "I can't reach a human." Escalation must be seamless, not a dead end. Builds on Canary's existing **Handoff** tool and **Avoided Topics**:

- **Handoff** — seamlessly hand off to a staff member mid-conversation, with full context passed along (conversation history, guest profile, sentiment). Extends existing Handoff toggle.
- **Avoided topics** — topics the virtual employee should never handle, auto-flagged for staff (extends existing chip-based Avoided Topics: Complaints, Late Checkout Disputes, Legal Questions, etc.)
- **Escalation triggers** — additional configurable rules beyond topic (e.g., angry sentiment detected, refund over $X, VIP guest, confidence below threshold). Uses a **tiered approach**: fully automated for routine cases, human review for medium-confidence cases, mandatory escalation for high-stakes situations
- **Fallback behavior** — what happens when no staff is available (voicemail, callback promise, email follow-up)
- **Staff notifications** — alert the right person via Canary dashboard, SMS, or push notification
- **Training loop** — every human intervention becomes a training signal to improve the virtual employee over time

### Step 8: Test Before Deploying
Before going live, GMs can **preview and test** their virtual employee in a sandbox environment:
- Simulate guest conversations across each assigned channel
- Verify skills work correctly (e.g., test a reservation lookup)
- Confirm escalation triggers fire as expected
- Share test links with staff for feedback before launch

This sandbox is critical — research shows visual canvas testing reduces iteration cycles by up to 70%, and agents should never be tested against live guest data.

---

## Observability & Performance

GMs need full visibility into how their virtual employees are performing:

### Dashboard
- Activity overview: calls handled, messages sent, tasks completed
- Real-time status of all virtual employees

### Conversation Logs
- Full transcripts of every interaction
- Searchable and filterable by employee, channel, date, topic

### Performance Metrics
- Resolution rate — % of interactions handled without escalation
- Escalation rate — how often the virtual employee needed human help
- Guest satisfaction — post-interaction ratings
- Response time — average time to first response
- Revenue attributed — upsells, bookings driven by virtual employees

### Alerts
- Real-time notifications when a virtual employee escalates
- Alerts on anomalies (sudden spike in escalations, failed actions)

### A/B Testing
- Test different configurations (tone, skills, instructions) side by side
- Compare performance metrics across variants

---

## Key Differentiators

### 1. Deep Canary Product Integration
Virtual employees plug directly into Canary's existing products — check-in, upsells, messages, payments. No third-party middleware needed. Unlike competitors like Lance.live who must use fragile computer-use technology to navigate hotel systems from the outside, **Canary IS the system** — the deepest possible integration.

### 2. Hotel-Specific Templates & Skills
Purpose-built for hospitality. Every template, skill, and default behavior is designed for how hotels actually operate — not adapted from a generic AI platform. Competitors like Voiceflow or Microsoft Copilot Studio require hotels to build hospitality logic from scratch.

### 3. PMS Integrations Out of the Box
Native connectivity with major property management systems (Oracle Opera, Mews, Cloudbeds, etc.). Virtual employees can read and write to the PMS from day one. This solves what hoteliers rank as their #1 pain point: integration.

### 4. Hospitality-Trained AI
The underlying AI understands hotel terminology, guest expectations, service recovery, and the nuances of hospitality communication. It doesn't sound like a chatbot — it sounds like a trained hotel professional.

### 5. Hotels Own Their AI Workforce
Unlike competitors who deploy pre-built, non-customizable agents (Lance.live, HiJiffy), Canary lets hotels **build and own their virtual employees**. GMs control the job description, skills, personality, and rules. The hotel's institutional knowledge lives in their virtual employee configuration — not locked inside a vendor's black box. This is stickier long-term and builds a moat of proprietary hotel-specific intelligence.

### 6. OTA Channel Defense
As OTAs embed into AI assistants (ChatGPT, Operator), hotels risk further disintermediation. Canary virtual employees deployed on OTA channels (Expedia, Booking.com, Hotels.com) can drive direct booking conversion, respond to OTA reviews, and recapture guest relationships — a capability no competitor currently offers well.

---

## Competitive Landscape

| Dimension | Canary Agent Builder | Lance.live | Generic Platforms (Voiceflow, Copilot Studio) | Hotel Chatbots (HiJiffy, Duve) |
|---|---|---|---|---|
| **Approach** | GMs build their own | Pre-built, deployed by vendor | Build from scratch | Pre-built, limited config |
| **Integration** | Native (IS the platform) | Computer-use (fragile) | API-based (manual) | API-based |
| **Customization** | Full GM control | Limited | High (but requires tech skills) | Low-medium |
| **Hotel-specific** | Deep | Deep | None | Medium |
| **PMS connectivity** | Out of the box | Via computer-use | Manual integration | Some |
| **Channels** | All + OTA | Phone, SMS, Email | Varies | Chat, SMS, some OTA |
| **Target user** | Hotel GMs (no-code) | Hotel ops (vendor-managed) | Developers | Hotel ops |
| **Templates** | 15 role types planned | 2 (Receptionist, Sales) | None (generic) | Fixed bot types |

---

## Monetization: Skills-Based Pricing

The platform monetizes based on **which action skill categories a hotel enables**, not a flat per-agent fee. This aligns price with value — hotels pay more as they unlock higher-value capabilities, and can start small.

### Skill Category Tiers

| Tier | Skill Categories | Value to Hotel | Pricing Signal |
|---|---|---|---|
| **Foundation** (included) | Guest Communication, Operations & Internal | Efficiency — reduces staff burden | Base platform fee |
| **Core** | PMS Integration, Booking & Reservations | Operational — real-time system actions | Mid-tier add-on |
| **Premium** | Payments & Billing, Revenue & Upsells | Revenue-generating — direct ROI | Higher add-on, or % of revenue driven |
| **Voice** | Voice & Telephony | High-value — replaces expensive call handling | Per-minute or capacity-based |

### Pricing Model Options

**Option A: Tiered Bundles**
- **Starter** — Foundation skills only. Low entry price. Prove value.
- **Professional** — Foundation + Core. Full operational capability.
- **Enterprise** — All skill categories. Full virtual workforce.
- **Voice** — add-on priced separately (per minute or per concurrent line) due to telephony infrastructure costs

**Option B: Pay-Per-Skill-Category**
- Base platform fee per property
- Each skill category is an add-on the hotel can toggle on/off
- Hotels build their own package based on what they need
- Aligns with the composable builder UX — "add skills to your employee, pay for what you use"

**Option C: Usage-Based Hybrid**
- Base platform fee + per-interaction pricing
- Tiered by action type: a text message costs less than a phone call, which costs less than a payment transaction
- Revenue-generating actions (upsells, bookings) could use a **revenue share model** — Canary takes a % of incremental revenue driven by virtual employees

### Pricing Principles
1. **Low barrier to start** — Foundation tier should be accessible enough for any hotel to try
2. **Value-aligned scaling** — hotels pay more only as they unlock higher-value capabilities
3. **Revenue share on revenue actions** — when a virtual employee drives an upsell or booking, Canary should participate in the upside
4. **Voice priced separately** — telephony has real infrastructure costs (per-minute TTS/STT, phone numbers, SIP trunking) that don't apply to text-based channels
5. **Knowledge skills are free** — uploading documents, FAQs, and property info should never be gated. The more knowledge a hotel adds, the stickier the platform becomes

---

## Scope Boundaries (V1)

### In Scope
- Builder platform (full creation and configuration UX)
- 2–3 starter role templates
- Skills framework (composable action and knowledge skills)
- Channel deployment (phone, SMS, email, web chat, WhatsApp, internal, OTA)
- Brand voice and personality configuration
- Escalation and handoff system
- Observability dashboard, logs, metrics, alerts, A/B testing
- Testing sandbox for previewing virtual employees before deployment

### Out of Scope (Future)
- Multi-property / portfolio management
- Corporate-level template governance
- Agent-to-agent collaboration (virtual employees coordinating with each other)
- Marketplace for community-created templates and skills

---

## Design Principles

These principles are derived from industry research on what separates successful agent platforms from failures:

### 1. Quality Over Quantity
Ship 2–3 excellent templates before expanding to 15. Research shows that if an agent achieves 85% accuracy per action, a 10-step workflow only succeeds ~20% of the time. Compounding errors kill trust fast in guest-facing hospitality.

### 2. Progressive Disclosure
Never show all complexity at once. The builder reveals options in 2–3 layers: essentials first, then advanced configuration on demand. A GM should be able to deploy a virtual employee using only defaults in under 15 minutes.

### 3. Measure Satisfaction, Not Deflection
"Deflection rate" (how many inquiries AI handled without a human) is a vanity metric. A deflected guest who's angry is a failure. Measure **guest satisfaction** and **resolution quality** alongside efficiency metrics.

### 4. Every Escalation Is a Training Signal
When a virtual employee escalates to a human, that interaction should feed back into improving the AI. Over time, the virtual employee handles more and escalates less — but the GM stays in control of where the boundaries are.

### 5. Transparency Builds Trust
GMs must be able to see exactly what their virtual employees said, why they escalated, and how they performed. The "black box" problem is the #1 barrier to AI trust in hospitality. Full conversation logs and decision reasoning are non-negotiable.

### 6. Hospitality First, AI Second
The product should never feel like "AI software." It should feel like a staffing tool. The virtual employee metaphor isn't marketing — it's the core UX principle that makes this accessible to non-technical GMs.

---

## Success Metrics

### Builder Metrics
- **Adoption**: % of properties that create at least one virtual employee within 30 days
- **Time to first deploy**: how long from account creation to first live virtual employee (target: <30 minutes)
- **Activation**: % of virtual employees that are actively deployed and handling interactions
- **Builder completion rate**: % of GMs who start the builder and successfully deploy (identifies UX friction)

### Performance Metrics
- **Resolution rate**: % of interactions fully resolved without human intervention
- **Guest satisfaction**: post-interaction ratings (NOT deflection rate — a deflected angry guest is a failure)
- **Escalation quality**: % of escalations that were appropriate vs. unnecessary
- **Response time**: average time to first response across channels
- **Revenue attributed**: incremental revenue from upsells, bookings, and direct booking conversion driven by virtual employees

### Business Metrics
- **Operating margin impact**: target 8%+ improvement (in line with industry benchmarks for AI-integrated properties)
- **Call volume reduction**: target 30%+ reduction in front desk calls (benchmarked against Lance.live results)
- **GM satisfaction**: NPS / satisfaction score from hotel GMs using the builder
- **Retention**: % of properties that keep virtual employees active after 90 days

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| **Quality compounding** — errors multiply across multi-step workflows | Guest-facing failures damage hotel brand | Start with simple, high-confidence workflows. Expand complexity only after proving accuracy. Mandatory human review for high-stakes actions (refunds, reservation changes over $X) |
| **GM abandonment** — builder too complex | Low adoption despite demand | Progressive disclosure UX. Default-heavy templates. Target <15 min to first deploy. User testing with real GMs before launch |
| **Hallucination** — virtual employee gives wrong information | Guest frustration, liability | Hybrid RAG with hotel-specific knowledge. Ground all responses in verified data. Flag low-confidence responses for review |
| **Escalation dead ends** — guest can't reach a human | #1 complaint about hotel AI | Always-available fallback path. If no staff online: voicemail, callback promise, email — never a dead end |
| **OTA API fragility** — OTA messaging APIs change without notice | Channel outages | Monitor OTA API health. Graceful degradation. Alert GM when channel is down |
| **Competitor speed** — Lance.live scaling fast ($2.2M ARR in 3 months) | Market share loss | Leverage existing Canary customer base for faster distribution. Focus on customization and ownership as differentiators Lance can't match |
| **Gartner's warning** — 40% of agentic AI deployments canceled by 2027 | Investment risk | Focus on real hotel problems, not AI hype. Measure guest satisfaction, not just automation. Prove ROI within 90 days |
