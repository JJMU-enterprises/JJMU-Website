export const SITE = {
  gaMeasurementId: 'G-XJSWN7PD5R',
  name: 'JJMU Advisory Group',
  shortName: 'JJMU ADVISORY GROUP',
  url: 'https://jjmugroup.com',
  email: 'asim@jjmugroup.com',
  principal: 'Asim Siddiqui',
  principalTitle: 'Principal',
  location: 'Houston, TX · Global Advisory',
  defaultTitle: 'JJMU Advisory Group | Enterprise AI Advisory & Architecture',
  defaultDescription:
    'We help enterprise leaders design, govern, and ship production AI systems, turning emerging technology and commercial strategy into measurable business advantage.',
  shareImage: {
    path: '/images/share-card.jpg',
    type: 'image/jpeg',
    width: 1200,
    height: 630,
    alt: 'JJMU Advisory Group: Start with the business decision. Ship systems that survive production.',
  },
  githubUsername: 'asimasiddiqui',
  githubProfileUrl: 'https://github.com/asimasiddiqui',
  enterpriseRepoUrl: 'https://github.com/asimasiddiqui/enterprise-ai-production-kit',
  enterpriseControlPlaneUrl:
    'https://github.com/asimasiddiqui/enterprise-ai-production-kit/tree/main/01-agent-control-plane',
  enterpriseRawBaseUrl:
    'https://raw.githubusercontent.com/asimasiddiqui/enterprise-ai-production-kit/main/01-agent-control-plane',
  voiceRepoUrl: 'https://github.com/asimasiddiqui/voice-agents-production-kit',
  linkedinUrl: 'https://www.linkedin.com/in/asimasiddiqui/',
} as const;

// Shown on /privacy. Values in square brackets still need confirming before the page goes live.
export const PRIVACY = {
  lastUpdated: 'December 25, 2026',
  legalName: '[Legal name of the business]',
  postalAddress: '[Postal address, including country]',
  enquiryRetention: '[how long enquiry emails are kept]',
  analyticsRetention: '[2 or 14 months, as set in Google Analytics]',
} as const;

export const CATEGORIES = [
  'All',
  'Enterprise AI & Governance',
  'Voice & Real-Time Agents',
  'Commercial & Unit Economics',
] as const;

export type PerspectiveCategory = Exclude<(typeof CATEGORIES)[number], 'All'>;

export type ReleaseStatus = 'Live' | 'Upcoming (Biweekly)';

export interface PerspectiveItem {
  id: string;
  slug: string;
  href: string;
  status: ReleaseStatus;
  date: string;
  pubDateRfc822: string;
  category: PerspectiveCategory;
  tag: string;
  title: string;
  seoTitle: string;
  summary: string;
  readTime: string;
  artifacts: string[];
}

export const PERSPECTIVES: PerspectiveItem[] = [
  {
    id: 'agent-control-plane',
    slug: 'enterprise-ai-agent-control-plane',
    href: '/perspectives/enterprise-ai-agent-control-plane',
    status: 'Live',
    date: '2026-12-21',
    pubDateRfc822: 'Mon, 21 Dec 2026 14:00:00 GMT',
    category: 'Enterprise AI & Governance',
    tag: 'CANONICAL ESSAY',
    title: 'Everyone Spent 2026 Shipping AI Agents. December Proved Nobody Built the Control Plane.',
    seoTitle: 'AI Agent Control Plane: Stop Shared Service Account Leaks',
    summary:
      'Why IAM and MCP alone leave enterprise AI agent data exposed, three hybrid operational traps, and a 30-day rollout checklist to distributed enforcement.',
    readTime: '11 MIN READ',
    artifacts: ['30-Day Rollout CSV', 'Policy RACI CSV', 'OPA Rego Policy'],
  },
  {
    id: 'voice-agents-hub',
    slug: 'voice-agents',
    href: '/perspectives/voice-agents',
    status: 'Live',
    date: '2026-12-21',
    pubDateRfc822: 'Mon, 21 Dec 2026 14:00:00 GMT',
    category: 'Voice & Real-Time Agents',
    tag: '9-PART SERIES HUB',
    title: 'Building Voice Agents That Survive Production: The Nine Decisions',
    seoTitle: 'Building Voice Agents That Survive Production: The Nine Decisions',
    summary:
      'Voice is the hardest real-time testbed in applied AI. Nine architectural and commercial decisions, the order that keeps them cheap, and the artifacts to defend each one.',
    readTime: '10 MIN READ',
    artifacts: ['9-Question Self-Check', 'Series Reading Map'],
  },
  {
    id: 'voice-unit-economics',
    slug: 'voice-agent-cost-per-minute-unit-economics-model',
    href: '/perspectives/voice-agents#roadmap',
    status: 'Upcoming (Biweekly)',
    date: '2026-12-21',
    pubDateRfc822: 'Mon, 21 Dec 2026 14:00:00 GMT',
    category: 'Commercial & Unit Economics',
    tag: 'SERIES · PART 07',
    title: 'What a Voice Minute Actually Costs: Building the Unit-Economics Model',
    seoTitle: 'What a Voice Minute Actually Costs: Unit-Economics Model',
    summary:
      'A 20% rate cut is worth less than one contract paragraph defining a billable minute. Full six-input cost formula and Python simulation.',
    readTime: '12 MIN READ',
    artifacts: ['Python Simulator', 'Contract Policy Model'],
  },
  {
    id: 'voice-latency-budget',
    slug: 'voice-agent-latency-budget',
    href: '/perspectives/voice-agents#roadmap',
    status: 'Upcoming (Biweekly)',
    date: '2026-12-21',
    pubDateRfc822: 'Mon, 21 Dec 2026 14:00:00 GMT',
    category: 'Voice & Real-Time Agents',
    tag: 'SERIES · PART 01',
    title: 'Latency Architecture: The Budget That Decides Whether Your Agent Feels Human',
    seoTitle: 'Voice Agent Latency Architecture: The Millisecond Budget',
    summary:
      'Splitting a naive watchdog into a liveness timer and completion deadline across seven turn stages measured from caller-side ground truth.',
    readTime: '14 MIN READ',
    artifacts: ['7-Stage Millisecond Budget', 'Split Watchdog Spec'],
  },
  {
    id: 'pilot-to-prod-gate',
    slug: 'voice-agent-pilot-to-production-gate-checklist',
    href: '/perspectives/voice-agents#roadmap',
    status: 'Upcoming (Biweekly)',
    date: '2026-12-21',
    pubDateRfc822: 'Mon, 21 Dec 2026 14:00:00 GMT',
    category: 'Enterprise AI & Governance',
    tag: 'SERIES · PART 04',
    title: 'The Pilot-to-Production Gate Checklist',
    seoTitle: 'Voice Agent Pilot-to-Production Gate Checklist',
    summary:
      'Ten controls required to make an autonomous agent governable, reversible, and accountable before answering live customer traffic.',
    readTime: '18 MIN READ',
    artifacts: ['56-Item Gate', 'Postgres Schema', 'Incident Runbook'],
  },
];

// Only essays with a page of their own belong in llms.txt and the RSS feed.
export const LIVE_PERSPECTIVES = PERSPECTIVES.filter((p) => p.status === 'Live');

export interface RoadmapRow {
  order: string;
  part: string;
  slug: string;
  title: string;
  artifact: string;
  status: ReleaseStatus;
}

export const SERIES_ROADMAP: RoadmapRow[] = [
  {
    order: '01',
    part: 'Part 08',
    slug: 'voice-ai-deployment-order',
    title: 'Why Voice AI Programs Stall, and the Deployment Order That Avoids It',
    artifact: 'Intent Triage Matrix & Metrics Sheet',
    status: 'Upcoming (Biweekly)',
  },
  {
    order: '02',
    part: 'Part 07',
    slug: 'voice-agent-cost-per-minute-unit-economics-model',
    title: 'What a Voice Minute Actually Costs: Building the Unit-Economics Model',
    artifact: 'model.py (Python Simulator)',
    status: 'Upcoming (Biweekly)',
  },
  {
    order: '03',
    part: 'Part 06',
    slug: 'voice-ai-compliance-telecom-launch-dependencies',
    title: 'Telecom, Compliance, and Reverse-Scheduled Launch Dependencies',
    artifact: 'T-Minus Plan & Lead-Time Matrix',
    status: 'Upcoming (Biweekly)',
  },
  {
    order: '04',
    part: 'Part 05',
    slug: 'voice-ai-vendor-bake-off',
    title: 'Running a Defensible Voice AI Vendor Bake-Off',
    artifact: 'rubric.csv (19-Criterion Rubric)',
    status: 'Upcoming (Biweekly)',
  },
  {
    order: '05',
    part: 'Part 02',
    slug: 'voice-agent-platform-boundary-custom-llm',
    title: 'The Platform Boundary: Keeping Your Core Logic Portable',
    artifact: 'endpoint_stub.py (FastAPI Stub)',
    status: 'Upcoming (Biweekly)',
  },
  {
    order: '06',
    part: 'Part 09',
    slug: 'voice-agent-framework-fitness-test',
    title: 'Framework or Build: Designing a Deterministic Tool Broker',
    artifact: 'tool_broker.py (Tool Broker)',
    status: 'Upcoming (Biweekly)',
  },
  {
    order: '07',
    part: 'Part 01',
    slug: 'voice-agent-latency-budget',
    title: 'Latency Architecture: The Budget That Decides Whether Your Agent Feels Human',
    artifact: '7-Stage Millisecond Budget',
    status: 'Upcoming (Biweekly)',
  },
  {
    order: '08',
    part: 'Part 03',
    slug: 'voice-agent-behavioral-test-harness',
    title: 'Evaluating a Conversational Agent: Building a Behavioral Test Harness',
    artifact: '20-Scenario YAML Starter Library',
    status: 'Upcoming (Biweekly)',
  },
  {
    order: '09',
    part: 'Part 04',
    slug: 'voice-agent-pilot-to-production-gate-checklist',
    title: 'The Pilot-to-Production Gate Checklist',
    artifact: '56-Item Gate & Postgres Schema',
    status: 'Upcoming (Biweekly)',
  },
];

export const VOICE_SELF_CHECK: string[] = [
  'Can you name your top three call intents by volume from labeled call data rather than from memory, and state the system-of-record event that proves each one was solved?',
  'Do you have a cost per minute built from its separate inputs, and do you know which of them are definitions in your contract rather than engineering choices?',
  'Have you started the number registration, consent, and vendor agreement queues, and do you know which one has the longest lead time?',
  'Did you set your evaluation weights before you saw a single demo, and could you re-run the identical test against a second vendor next week?',
  'Can you say in one sentence who runs the conversation loop, and list what you would have to rebuild in order to leave?',
  'Do you know what your framework does with a tool call (an action the agent triggered, such as a booking) that was already in flight when the caller interrupted?',
  'Do you have a per-stage latency budget in milliseconds, measured in production, with a tail number and not only a median?',
  'Can you assert on what the agent said, what it called, and what it persisted, in a single test that re-runs on every change?',
  'Is there a kill switch, a versioned configuration with an approval step, and a record of a call that a non-engineer can read?',
];

export const CONTACT_TOPICS = [
  'Architecture & Governance Review',
  'Pilot-to-Production Jumpstart',
  'Applied AI Prototyping & Build',
  'Speaking / Press',
] as const;

export const CHECKLIST_MILESTONES = [
  { phase: 'Week 1: Visibility', id: 'CP-01', milestone: 'Inventory all active agent credentials, API keys, and shared service accounts', owner: 'Platform + Security', criterion: '100% of production agents mapped to named human owner and credential ID' },
  { phase: 'Week 1: Visibility', id: 'CP-02', milestone: 'Route unmanaged outbound agent tool/API traffic through an audit-only egress proxy triage wedge', owner: 'Platform', criterion: 'Zero direct agent-to-backend egress bypassing proxy in staging and prod' },
  { phase: 'Week 1: Visibility', id: 'CP-03', milestone: 'Require orchestrators to propagate human identity (sub) and agent ID (act) on every tool call', owner: 'App Teams', criterion: '>= 99% of human-triggered tool calls carry parseable sub and act claims' },
  { phase: 'Week 1: Visibility', id: 'CP-04', milestone: 'Emit structured audit logs (Agent_ID, Human_User_ID, Tool_Name, Target_Resource, Outcome)', owner: 'Platform', criterion: 'Single query traces any downstream API call back to originating user in < 60 seconds' },
  { phase: 'Week 1: Visibility', id: 'CP-05', milestone: 'Measure baseline proxy p99 latency overhead under production traffic', owner: 'Platform', criterion: 'Audit-mode proxy adds <= 15 ms at p99 with zero agent loop timeouts' },
  { phase: 'Week 2: Kill Catch-Alls', id: 'CP-06', milestone: 'Audit Week 1 logs to identify all catch-all tools (open SQL, generic HTTP, wildcard search)', owner: 'Security + App Teams', criterion: 'Written kill list of every broad tool ranked by data sensitivity' },
  { phase: 'Week 2: Kill Catch-Alls', id: 'CP-07', milestone: 'Split high-risk catch-all tools into narrow purpose-built read and write endpoints', owner: 'App Teams', criterion: 'Zero agents invoke unrestricted SQL or generic HTTP proxy tools' },
  { phase: 'Week 2: Kill Catch-Alls', id: 'CP-08', milestone: 'Co-locate tool-level policy files in the same Git repository as tool schemas', owner: 'App Teams + Platform', criterion: 'PR changing any tool argument without matching policy test fails CI' },
  { phase: 'Week 2: Kill Catch-Alls', id: 'CP-09', milestone: 'Publish Security non-negotiable global forbid bundle (cross-tenant reads, raw PII egress, banned tools)', owner: 'Security', criterion: 'Global forbid rules evaluated ahead of app allow rules with zero override path' },
  { phase: 'Week 2: Kill Catch-Alls', id: 'CP-10', milestone: 'Define max revocation window SLA for hydrated relationship context', owner: 'Security + Platform', criterion: 'Signed SLA in writing (for example <= 60 seconds for role revocation)' },
  { phase: 'Weeks 3-4: Enforce', id: 'CP-11', milestone: 'Flip enforcement from audit-only to enforce mode for missing human identity on interactive agents', owner: 'Platform', criterion: 'Synthetic call missing sub or act claim returns HTTP 403 and triggers alert' },
  { phase: 'Weeks 3-4: Enforce', id: 'CP-12', milestone: 'Enforce fail-closed behavior if policy engine or context hydration dependency is unreachable', owner: 'Platform', criterion: 'Simulated OPA/proxy outage blocks tool execution rather than allowing traffic' },
  { phase: 'Weeks 3-4: Enforce', id: 'CP-13', milestone: 'Require step-up human approval token for all tagged write or destructive tool calls', owner: 'App Teams + Security', criterion: 'Unapproved write call rejected 100% of the time at enforcement layer' },
  { phase: 'Weeks 3-4: Enforce', id: 'CP-14', milestone: 'Run indirect prompt-injection red-team test against top 3 production agents', owner: 'Security', criterion: 'Injected cross-role query blocked ahead of backend data store' },
  { phase: 'Weeks 3-4: Enforce', id: 'CP-15', milestone: 'Revoke legacy static API keys replaced by gateway-mediated or OBO token flows', owner: 'Security + Platform', criterion: 'Old credentials return 401 across code, MCP configs, and CI secrets' },
  { phase: 'Weeks 3-4: Enforce', id: 'CP-16', milestone: 'Establish Day-90 roadmap to distribute enforcement (sidecars/domain gateways) and migrate top 5 backend APIs to native RFC 8693 OBO token exchange', owner: 'Platform + App Teams', criterion: 'Signed Day-90 architecture plan moving off central triage proxy to distributed enforcement' },
];

export const RACI_MATRIX = [
  { layer: 'Policy distribution and enforcement runtime (sidecars / domain gateways)', platform: 'Owner (deploy, scale, SLA)', app: 'Consumer', security: 'Informed / Auditor', gate: 'Synthetic latency and fail-closed health checks' },
  { layer: 'Identity propagation (sub + act JWT claims)', platform: 'Owner (SDK and gateway validation)', app: 'Must pass user context', security: 'Approver (token lifetime and alg)', gate: 'Reject calls missing valid sub or act claim' },
  { layer: 'Tool schema definitions and narrow endpoints', platform: 'Standards reviewer', app: 'Owner (author and version)', security: 'Reviewer for write/high-risk tools', gate: 'Schema diff triggers mandatory policy test run' },
  { layer: 'Tool-level allow rules (Rego / Cedar / OpenFGA)', platform: 'Provides templates and CI harness', app: 'Owner (co-located with tool code)', security: 'Spot auditor', gate: 'Unit test coverage >= 100% of declared tools' },
  { layer: 'Global forbid invariants (PII, cross-tenant, catch-alls)', platform: 'Enforces bundle priority in runtime', app: 'Cannot override', security: 'Owner (author and version)', gate: 'Hard-fail CI if forbid bundle is bypassed' },
  { layer: 'Context hydration cache and revocation bus', platform: 'Owner (TTL and invalidation SLA)', app: 'Publishes entity change events', security: 'Sets max revocation window SLA', gate: 'Alert on revocation lag > SLA threshold' },
  { layer: 'Write and destructive action step-up approval', platform: 'Provides approval webhook flow', app: 'Tags mutating tools in manifest', security: 'Defines high-risk action taxonomy', gate: 'Block unapproved writes at enforcement layer' },
  { layer: 'Shadow-agent discovery and egress inventory', platform: 'Enforces network egress routing', app: 'Registers new agents in catalog', security: 'Monitors unattributed egress logs', gate: 'Weekly reconciliation of active vs. registered IDs' },
];

export const PRIMARY_SOURCES = [
  { claim: 'AWS IAM for Agents, AWS Greenlight, AWS Context announcements', org: 'Amazon Web Services (re:Invent 2026)', url: 'https://aws.amazon.com/events/reinvent/', checked: '2026-12-17' },
  { claim: 'Amazon Bedrock Gateway governance and budget controls', org: 'AWS Machine Learning Blog', url: 'https://aws.amazon.com/blogs/machine-learning/reinvent-2026-recap-control-ai-costs-and-govern-agent-fleets-with-amazon-bedrock-agentcore-and-strands/', checked: '2026-12-17' },
  { claim: 'Workload Authorization Grant (WAG) Internet-Draft (draft-02)', org: 'IETF Datatracker', url: 'https://datatracker.ietf.org/doc/draft-carleton-workload-authz-grant/', checked: '2026-12-17' },
  { claim: 'OAuth 2.0 Token Exchange (sub and act delegation claims)', org: 'IETF RFC 8693', url: 'https://datatracker.ietf.org/doc/html/rfc8693', checked: '2026-12-17' },
  { claim: 'MCP Authorization Specification (OAuth 2.1, RFC 8707 audience binding)', org: 'Model Context Protocol Official Spec', url: 'https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization', checked: '2026-12-17' },
  { claim: 'Survey of 700 security leaders (81% incidents, 66% shadow agents, 37% MCP governance, 53% data leaks, 54% unexpected tool chaining)', org: 'Harness State of AI Agent Security 2026', url: 'https://www.harness.io/resources/state-of-ai-agent-security-2026', checked: '2026-12-17' },
  { claim: 'OWASP Top 10 for Agentic Applications 2026 (ASI01 Goal Hijack, ASI03 Identity & Privilege Abuse)', org: 'OWASP Gen AI Security Project', url: 'https://genai.owasp.org/top-10-for-agentic-applications-2026/', checked: '2026-12-17' },
  { claim: 'Open Policy Agent (OPA) Rego architecture and decoupled policy evaluation', org: 'Cloud Native Computing Foundation / OPA Docs', url: 'https://openpolicyagent.org/docs', checked: '2026-12-17' },
];

export function getTagBadgeClasses(category: PerspectiveCategory): string {
  if (category === 'Enterprise AI & Governance') {
    return 'bg-primary-container text-on-primary-container';
  }
  if (category === 'Commercial & Unit Economics') {
    return 'bg-secondary-container text-on-secondary-container';
  }
  return 'bg-tint text-ink';
}

export function buildLlmsTxt(): string {
  const perspectiveLines = LIVE_PERSPECTIVES.map(
    (p) => `- ${SITE.url}/perspectives/${p.slug}\n  Title: ${p.title}\n  Summary: ${p.summary}`
  ).join('\n');

  return `# ${SITE.name} (jjmugroup.com)
> Enterprise AI advisory and systems architecture firm led by Principal ${SITE.principal}.
> ${SITE.defaultDescription}

## Principal
- Name: ${SITE.principal}, ${SITE.principalTitle}
- Location: ${SITE.location}
- Contact: ${SITE.email}
- GitHub: ${SITE.githubProfileUrl}
- Background: 20+ years across solutions architecture, sales engineering, product development, and customer success. Former worldwide architecture and integration leader at IBM, global solution architecture leader at GridGain, builder of a milestone-gated enterprise jumpstart program for agentic AI at Functionize, and hands-on builder/operator of production conversational voice agents.
- Operating thesis: Probabilistic intelligence requires deterministic governance.

## Practice Pillars
1. AI in the enterprise: Agentic architecture and control planes, pilot-to-production delivery, AI governance and operating models.
2. AI research and products that work: Applied AI prototyping and build, behavioral evaluation and test harnesses, vendor bake-offs and build-vs-buy.
3. Customer and sales strategy: Commercial positioning and ROI models, evaluation-to-adoption programs, executive narrative and GTM architecture.

## Engagement Models
- Architecture & Governance Review: Focused technical and commercial audit of active AI pilots, agent control planes, vendor contracts, and unit economics.
- Pilot-to-Production Jumpstart: Milestone-gated engagement installing evaluation harnesses, policy enforcement, and release controls before launch.
- Applied AI Prototyping & Build: Hands-on design and engineering for production agentic workflows, voice interfaces, and API integrations.

## Canonical Perspectives
${perspectiveLines}

## Open-Source Engineering Artifacts (MIT License)
- ${SITE.enterpriseRepoUrl} (v0.1.0): 30-day rollout checklist CSV, policy ownership RACI CSV, starter Envoy/OPA Rego guardrails, pytest CI suite.
- voice-agents-production-kit (coming soon, not yet published): FastAPI platform boundary stub, 19-criterion bake-off rubric CSV, 6-input unit-economics Python simulator, deterministic tool broker.

## Machine-Readable Feeds
- Index: ${SITE.url}/llms.txt
- RSS 2.0: ${SITE.url}/perspectives/rss.xml
`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildRssXml(): string {
  const items = LIVE_PERSPECTIVES.map(
    (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${SITE.url}/perspectives/${p.slug}</link>
      <guid isPermaLink="true">${SITE.url}/perspectives/${p.slug}</guid>
      <pubDate>${p.pubDateRfc822}</pubDate>
      <category>${escapeXml(p.category)}</category>
      <description>${escapeXml(p.summary)}</description>
    </item>`
  ).join('\n\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)} | Perspectives</title>
    <link>${SITE.url}/perspectives</link>
    <description>Vendor-neutral architecture essays on enterprise AI governance, real-time voice agents, and unit economics.</description>
    <language>en-us</language>
    <atom:link href="${SITE.url}/perspectives/rss.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>Mon, 21 Dec 2026 14:00:00 GMT</lastBuildDate>

${items}
  </channel>
</rss>
`;
}
