import { useEffect, useRef, useState } from 'react';
import {
  FaArrowLeft,
  FaArrowRight,
  FaBell,
  FaBook,
  FaBoxes,
  FaBuilding,
  FaChartBar,
  FaCheckCircle,
  FaCode,
  FaCommentDots,
  FaCreditCard,
  FaCubes,
  FaExchangeAlt,
  FaHandPointer,
  FaHeadset,
  FaKey,
  FaLayerGroup,
  FaMicrophone,
  FaMoon,
  FaNetworkWired,
  FaPlug,
  FaProjectDiagram,
  FaRobot,
  FaRocket,
  FaServer,
  FaShieldAlt,
  FaShoppingBag,
  FaSitemap,
  FaStar,
  FaTimes,
  FaUserTie,
  FaWpforms,
} from 'react-icons/fa';
import { useTheme } from '../ThemeContext';
import ShippedFeatureVisual from './ShippedFeatureVisual';

const EXPERIENCE_DATA = {
  hightech: {
    id: 'hightech',
    companyName: 'HighTech Info System',
    periodLabel: '2024 – Present',
    roleTitle: 'Frontend Engineer',
    roleSummary:
      'Leading frontend architecture across the BroadChat AI ecosystem — spanning the ops control plane, full-page chat client, and embeddable SDK — alongside AI Agent4, an independent recruiting ATS.',
    stack: ['React', 'Next.js', 'TypeScript', 'WebSocket', 'Redux', 'Tailwind CSS'],
    timelineTag: '2024 – Present · 4 Production Apps',
    panelTitle: 'System Architecture Explorer',
    panelSubtitle: 'HighTech Info System · Switch tabs or click an app node to inspect deliverables',
    projectCountLabel: '4 Apps Shipped',
    projectsBuiltLabel: '4 Production Apps',
    accent: 'primary',
    groups: [
      {
        tabLabel: 'BroadChat AI Platform',
        tabBadge: '3 Connected Apps',
        label: 'CONNECTED ECOSYSTEM · BROADCHAT AI PLATFORM',
        badge: '3 Synced Frontends',
        connectorLabel: 'channelToken · Live WebSocket',
        projectIds: ['brn-admin', 'chatbot-channel', 'chatbot-widget'],
      },
      {
        tabLabel: 'AI Agent4 Frontend',
        tabBadge: 'Standalone Product',
        label: 'INDEPENDENT PRODUCT · RECRUITING SUITE',
        badge: 'Standalone App',
        projectIds: ['ai-agent4'],
      },
    ],
    projects: {
      'brn-admin': {
        id: 'brn-admin',
        title: 'BRN Admin Panel',
        shortSubtitle: 'Control Plane & Ops Studio',
        code: 'BRN_Admin_Panel_UI · Multi-Tenant Control Plane',
        status: 'Core Control Plane',
        statusTone: 'primary',
        icon: FaServer,
        description:
          'Architected the central operations console powering AI agent orchestration, visual workflow building, knowledge-base indexing, MCP marketplace integrations, live operator handoff, developer API tooling, and metered billing.',
        architectureNote: 'Shared Admin ⇄ Channel / Widget Loop',
        stack: ['Next.js', 'TypeScript', 'Redux Toolkit', 'WebSocket', 'Tailwind CSS'],
        capabilities: [
          {
            title: 'Visual Workflow Studio',
            desc: 'Node-based conversation stages with HITL/KB tool wiring, version history, one-click publish, and safe rollback.',
          },
          {
            title: 'MCP Integrations Hub',
            desc: 'Per-agent MCP server provisioning supporting OAuth 2.0, Bearer, and JWT flows with interactive schema discovery.',
          },
          {
            title: 'Knowledge Base Pipeline',
            desc: 'File ingestion, URL web crawling, live training progress, retry recovery, and per-agent source assignment.',
          },
          {
            title: 'Developer Portal & Billing',
            desc: 'Scoped API keys, webhook delivery diagnostics, PAYG vs custom enterprise plans, invoices, and token usage metering.',
          },
        ],
      },
      'chatbot-channel': {
        id: 'chatbot-channel',
        title: 'Chatbot Channel',
        shortSubtitle: 'Full-Page Web Client',
        code: 'BRN_Chatbot_Channel_UI · Conversational Web App',
        status: 'Connected Loop',
        statusTone: 'primary',
        icon: FaCommentDots,
        description:
          'Engineered the dedicated full-page conversational web app driven by channelToken authentication — featuring low-latency WebSocket streaming, rich interactive cards, voice mode, adaptive themes, and live human-agent handoffs.',
        architectureNote: 'WebSocket Stream + Channel API',
        stack: ['React', 'Next.js', 'WebSocket', 'Streaming SSE', 'Tailwind CSS'],
        capabilities: [
          {
            title: 'Real-Time Token Streaming',
            desc: 'Chunked WebSocket LLM playback with syntax-aware markdown rendering, typing indicators, and reconnect resilience.',
          },
          {
            title: 'Interactive Rich Payloads',
            desc: 'Dynamic carousels, structured tables, list pickers, citation drawers, and schema-driven RJSF elicitation forms.',
          },
          {
            title: 'Voice & Speech Pipeline',
            desc: 'Browser speech-to-text capture paired with streaming text-to-speech playback and responsive audio controls.',
          },
          {
            title: 'Live Agent / HITL Escalation',
            desc: 'Seamless AI-to-human handoff with persistent session transcripts and light, dark, and system theme syncing.',
          },
        ],
      },
      'chatbot-widget': {
        id: 'chatbot-widget',
        title: 'Chatbot Widget',
        shortSubtitle: 'Embeddable SDK',
        code: 'BRN_Chatbot_Widget_UI · Isolated Web Widget',
        status: 'Connected Loop',
        statusTone: 'primary',
        icon: FaCubes,
        description:
          'Built a lightweight embeddable chat launcher and isolated widget bundle configured dynamically from BRN Admin — delivering full streaming, voice, rich cards, and custom brand theming across third-party host websites.',
        architectureNote: 'Admin channelToken + Isolated Embed Bundle',
        stack: ['React', 'TypeScript', 'PostMessage API', 'WebSocket', 'Shadow DOM'],
        capabilities: [
          {
            title: 'Zero-Collision Embed',
            desc: 'Scoped styling and compact loader bundle engineered to run cleanly across any third-party customer site.',
          },
          {
            title: 'Cross-Origin SDK Bridge',
            desc: 'Typed PostMessage communication passing host page context, visitor identity, and programmatic open/close triggers.',
          },
          {
            title: 'Dynamic Admin Branding',
            desc: 'Live-synced brand palettes, custom launcher icons, greeting bubbles, and responsive mobile-to-desktop drawers.',
          },
          {
            title: 'Full Protocol Parity',
            desc: 'Identical WebSocket stream, interactive UI cards, voice interaction, and HITL handoffs as the full-page Channel.',
          },
        ],
      },
      'ai-agent4': {
        id: 'ai-agent4',
        title: 'AI Agent4 Frontend',
        shortSubtitle: 'Recruiting & ATS Suite',
        code: 'AI_AGENT4_UI · Independent ATS Platform',
        status: 'Standalone App',
        statusTone: 'secondary',
        icon: FaUserTie,
        description:
          'Delivered the frontend for an independent AI-assisted recruiting and Applicant Tracking System — equipping hiring teams with visual candidate pipelines, automated fit scoring, multi-tenant RBAC, and interview scorecards.',
        architectureNote: 'Independent Multi-Tenant ATS Stack',
        stack: ['Next.js', 'TypeScript', 'React Query', 'Tailwind CSS', 'REST API'],
        capabilities: [
          {
            title: 'Kanban Hiring Pipelines',
            desc: 'Multi-stage applicant tracking boards and filterable candidate tables with bulk stage transitions and tagging.',
          },
          {
            title: 'AI Screening & Fit Scores',
            desc: 'Structured resume parsing, skill-match breakdowns, and explainable shortlist rankings for rapid candidate review.',
          },
          {
            title: 'Multi-Tenant Auth & IAM',
            desc: 'Company workspace isolation, OTP-verified authentication, granular RBAC roles, and scoped API keys.',
          },
          {
            title: 'Interview & Feedback Hub',
            desc: 'Coordinated panel scheduling, structured evaluation rubrics, and centralized hiring team decision notes.',
          },
        ],
      },
    },
  },
  patilkaki: {
    id: 'patilkaki',
    companyName: 'Patilkaki Software Company',
    periodLabel: 'Internship',
    roleTitle: 'Frontend Developer Intern',
    roleSummary:
      'Engineered responsive D2C storefronts and internal order-management dashboards in React and Tailwind CSS, connecting clean modular UI components to RESTful APIs.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'REST API'],
    timelineTag: 'Internship · 2 Client Apps',
    panelTitle: 'Internship Deliverables',
    panelSubtitle: 'Patilkaki Software Company · Select a project tab to inspect implemented features',
    projectCountLabel: '2 Apps Built',
    projectsBuiltLabel: '2 Shipped Projects',
    accent: 'secondary',
    groups: [
      {
        label: 'INTERNSHIP DELIVERABLES',
        badge: '2 Production Modules',
        projectIds: ['pk-storefront', 'pk-inventory'],
      },
    ],
    projects: {
      'pk-storefront': {
        id: 'pk-storefront',
        title: 'Patilkaki Storefront UI',
        shortSubtitle: 'D2C E-Commerce Web App',
        code: 'PK_Storefront_UI · Consumer Web Experience',
        status: 'Shipped',
        statusTone: 'secondary',
        icon: FaShoppingBag,
        description:
          'Built a responsive direct-to-consumer storefront featuring fast category filtering, interactive product detail galleries, a persistent slide-over cart drawer, and a validated checkout journey.',
        architectureNote: 'Responsive React SPA + REST APIs',
        stack: ['React', 'JavaScript', 'Tailwind CSS', 'REST API'],
        capabilities: [
          {
            title: 'Catalog & Search Grid',
            desc: 'Mobile-first product cards with category tabs, price sorting, and instant debounced keyword filtering.',
          },
          {
            title: 'Live Cart State Drawer',
            desc: 'Persistent slide-over bag supporting instant quantity controls, promo validation, and dynamic subtotal updates.',
          },
          {
            title: 'Validated Checkout Flow',
            desc: 'Multi-step delivery address forms, slot selection, inline validation, and clear order confirmation views.',
          },
          {
            title: 'Modular UI Kit',
            desc: 'Reusable Tailwind CSS buttons, responsive modals, image carousels, and clean accessible form primitives.',
          },
        ],
      },
      'pk-inventory': {
        id: 'pk-inventory',
        title: 'Merchant Order & Inventory Portal',
        shortSubtitle: 'Operations & Stock Dashboard',
        code: 'PK_Merchant_Ops · Internal Operations Console',
        status: 'Shipped',
        statusTone: 'secondary',
        icon: FaBoxes,
        description:
          'Developed the internal operations portal empowering store teams to monitor live customer orders, update fulfillment pipelines, adjust SKU inventory counts, and track daily KPIs.',
        architectureNote: 'Role-Based Ops Dashboard + REST APIs',
        stack: ['React', 'JavaScript', 'Tailwind CSS', 'REST API'],
        capabilities: [
          {
            title: 'Order Fulfillment Queue',
            desc: 'Filterable live order queue with status badges, invoice summary previews, and one-click dispatch actions.',
          },
          {
            title: 'SKU Inventory Controls',
            desc: 'Inline stock quantity adjustments paired with automated low-stock alerts to prevent fulfillment bottlenecks.',
          },
          {
            title: 'Resilient REST Integration',
            desc: 'Clean async data fetching with skeleton loaders, descriptive error states, and smooth retry handlers.',
          },
          {
            title: 'Daily Operations Metrics',
            desc: 'At-a-glance KPI cards surfacing daily order volume, pending dispatches, and top-performing products.',
          },
        ],
      },
    },
  },
};

const DOMAIN_TABS = [
  { id: 'all', label: 'All Modules' },
  { id: 'ai', label: 'Agent4 & AI' },
  { id: 'channel', label: 'Channel & Widget' },
  { id: 'platform', label: 'Admin & Billing' },
  { id: 'developer', label: 'Developer & IAM' },
];

const TAG_THEMES = {
  purple: {
    icon: 'bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-300',
    kicker: 'text-purple-700 dark:text-purple-300',
    pill: 'border-purple-200 bg-purple-50/90 text-purple-700 dark:border-purple-500/30 dark:bg-purple-500/15 dark:text-purple-200',
  },
  sky: {
    icon: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300',
    kicker: 'text-sky-700 dark:text-sky-300',
    pill: 'border-sky-200 bg-sky-50/90 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200',
  },
  emerald: {
    icon: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
    kicker: 'text-emerald-700 dark:text-emerald-300',
    pill: 'border-emerald-200 bg-emerald-50/90 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200',
  },
  amber: {
    icon: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
    kicker: 'text-amber-700 dark:text-amber-300',
    pill: 'border-amber-200 bg-amber-50/90 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200',
  },
  rose: {
    icon: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300',
    kicker: 'text-rose-700 dark:text-rose-300',
    pill: 'border-rose-200 bg-rose-50/90 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200',
  },
  indigo: {
    icon: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300',
    kicker: 'text-indigo-700 dark:text-indigo-300',
    pill: 'border-indigo-200 bg-indigo-50/90 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-200',
  },
  teal: {
    icon: 'bg-teal-50 text-teal-600 dark:bg-teal-500/15 dark:text-teal-300',
    kicker: 'text-teal-700 dark:text-teal-300',
    pill: 'border-teal-200 bg-teal-50/90 text-teal-700 dark:border-teal-500/30 dark:bg-teal-500/15 dark:text-teal-200',
  },
};

const FEATURES = [
  {
    id: 'mcp-integrations',
    title: 'MCP Integrations',
    tag: 'AGENT4',
    tone: 'purple',
    domains: ['ai'],
    icon: FaNetworkWired,
    desc: 'Per-agent MCP servers, OAuth / Bearer / JWT auth, marketplace, and interactive tool discovery.',
    chips: ['OAuth / JWT', 'Tools Wizard'],
    appScope: 'BRN Admin Panel · AI Agent4',
    highlights: [
      'Configured per-agent Model Context Protocol servers with OAuth, Bearer token, and custom JWT credentials.',
      'Built browsable MCP Marketplace discovery flows with one-click tool schema attachment.',
      'Added interactive connection health checks and live tool argument previews.',
    ],
  },
  {
    id: 'mcp-notifications',
    title: 'MCP Notifications',
    tag: 'CHANNEL',
    tone: 'sky',
    domains: ['ai', 'channel'],
    icon: FaBell,
    desc: 'Event templates, multi-channel WhatsApp, email, and in-app delivery with HITL routing.',
    chips: ['WhatsApp', 'Email'],
    appScope: 'BRN Admin Panel · Channel Client',
    highlights: [
      'Authored customizable notification rules triggered across agent completions and HITL escalations.',
      'Unified multi-channel template editing for WhatsApp, transactional email, and real-time in-app alerts.',
      'Implemented live delivery telemetry and operator routing preferences.',
    ],
  },
  {
    id: 'developer-portal',
    title: 'Developer Portal',
    tag: 'PORTAL',
    tone: 'emerald',
    domains: ['developer'],
    icon: FaKey,
    desc: 'Scoped API keys, usage metering, webhook logs, and interactive REST & workflow tools.',
    chips: ['API Keys', 'Webhooks'],
    appScope: 'BRN Admin Panel · Developer Workspace',
    highlights: [
      'Built scoped API key generation with role-based permissions, key masking, and instant revocation.',
      'Added interactive REST & workflow endpoint reference with request payload verification.',
      'Implemented real-time webhook retry inspection and usage metering charts.',
    ],
  },
  {
    id: 'billing-plans',
    title: 'Billing & Plans',
    tag: 'ADMIN',
    tone: 'amber',
    domains: ['platform'],
    icon: FaCreditCard,
    desc: 'Pay-as-you-go vs custom enterprise tiers, add-ons, downloadable invoices, and payment flows.',
    chips: ['PAYG', 'Invoices'],
    appScope: 'BRN Admin Panel · Finance & Metering',
    highlights: [
      'Engineered plan comparison and switching flows across PAYG subscriptions and custom enterprise tiers.',
      'Integrated credit balance add-on checkout, payment method management, and downloadable invoice history.',
      'Visualized billing-cycle seat, message, and compute usage limits clearly.',
    ],
  },
  {
    id: 'theme-system',
    title: 'Theme System',
    tag: 'WIDGET + APP',
    tone: 'rose',
    domains: ['channel', 'platform'],
    icon: FaMoon,
    desc: 'App-wide light/dark modes plus dynamic channel theming and host-isolated widget branding.',
    chips: ['Light / Dark', 'Branding'],
    appScope: 'Chatbot Channel · Chatbot Widget',
    highlights: [
      'Delivered synchronized system, light, and dark color palettes across Admin, Channel, and embeddable Widget.',
      'Built dynamic white-label brand color, launcher badge, and typography presets via channelToken.',
      'Isolated widget CSS tokens from third-party host stylesheets.',
    ],
  },
  {
    id: 'streaming-replies',
    title: 'Streaming Replies',
    tag: 'REAL-TIME',
    tone: 'indigo',
    domains: ['ai', 'channel'],
    icon: FaCommentDots,
    desc: 'Low-latency chunked WebSocket streaming with smooth typewriter rendering and rich markdown.',
    chips: ['WebSockets', 'Markdown'],
    appScope: 'Chatbot Channel · Chatbot Widget',
    highlights: [
      'Implemented WebSocket chunk buffering with smooth typewriter cadence and auto-scroll pinning.',
      'Rendered structured Markdown code blocks, lists, links, and inline tables cleanly during live streaming.',
      'Handled connection interruption recovery and message state reconciliation.',
    ],
  },
  {
    id: 'knowledge-base',
    title: 'Knowledge Base',
    tag: 'AGENT4',
    tone: 'teal',
    domains: ['ai', 'platform'],
    icon: FaBook,
    desc: 'Document upload, URL crawling, instant train-now progress indicators, and agent mapping.',
    chips: ['Crawl', 'Train-Now'],
    appScope: 'BRN Admin Panel · AI Agent4',
    highlights: [
      'Built drag-and-drop file ingestion paired with automated website sitemap and URL crawling queues.',
      'Added real-time Train-Now indexing progress bars, per-source status badges, and retry handlers.',
      'Enabled multi-agent knowledge source assignment directly from the KB library.',
    ],
  },
  {
    id: 'live-agent-hitl',
    title: 'Live Agent / HITL',
    tag: 'HITL',
    tone: 'purple',
    domains: ['channel', 'platform'],
    icon: FaHeadset,
    desc: 'Smooth AI-to-human escalation offers, live operator inbox, conversation transfers, and handoffs.',
    chips: ['Handoff', 'Operator Inbox'],
    appScope: 'BRN Admin Panel · Channel Client',
    highlights: [
      'Designed operator inbox workspaces with live queue filtering, unread alerts, and conversation claim actions.',
      'Implemented seamless AI-to-human handoff banners with complete full-thread context preservation.',
      'Added inter-agent transfer and session resolution summaries.',
    ],
  },
  {
    id: 'agent-onboarding',
    title: 'Agent Onboarding',
    tag: 'AGENT4',
    tone: 'indigo',
    domains: ['ai'],
    icon: FaRobot,
    desc: 'Guided multi-step agent creation, system prompts, KB attachment, and channel activation.',
    chips: ['Multi-Step', 'Activation'],
    appScope: 'BRN Admin Panel · AI Agent4',
    highlights: [
      'Created a multi-step wizard covering persona prompts, guardrails, model selection, and tool binding.',
      'Combined knowledge base linking and channel provisioning into one cohesive launch checklist.',
      'Added instant preview chat verification before publishing agents live.',
    ],
  },
  {
    id: 'workflow-studio',
    title: 'Workflow Studio',
    tag: 'STUDIO',
    tone: 'purple',
    domains: ['ai'],
    icon: FaSitemap,
    desc: 'Visual stage builder with HITL/KB/LLM nodes, draft versioning, publish, and one-click rollback.',
    chips: ['Visual Canvas', 'Rollback'],
    appScope: 'BRN Admin Panel',
    highlights: [
      'Built interactive stage-flow canvases connecting LLM prompts, Knowledge Base lookups, and HITL nodes.',
      'Implemented immutable revision snapshots with visual diff summaries and one-click rollback.',
      'Separated draft editing from live production deployment validation.',
    ],
  },
  {
    id: 'rich-payloads',
    title: 'Rich Payloads',
    tag: 'CHANNEL',
    tone: 'sky',
    domains: ['channel'],
    icon: FaLayerGroup,
    desc: 'Interactive carousels, action cards, data tables, and list pickers across Channel and Widget.',
    chips: ['Carousel', 'Cards'],
    appScope: 'Chatbot Channel · Chatbot Widget',
    highlights: [
      'Rendered responsive product/action carousels, interactive decision buttons, and quick-reply chips in chat.',
      'Supported structured comparison tables and searchable list pickers inside both full-page and widget drawers.',
      'Unified payload schemas between Channel and embeddable Widget bundles.',
    ],
  },
  {
    id: 'voice-interaction',
    title: 'Voice Interaction',
    tag: 'VOICE',
    tone: 'sky',
    domains: ['ai', 'channel'],
    icon: FaMicrophone,
    desc: 'Microphone speech-to-text capture paired with streaming text-to-speech AI voice responses.',
    chips: ['STT Input', 'Voice Mode'],
    appScope: 'Chatbot Channel · Chatbot Widget',
    highlights: [
      'Built real-time microphone capture controls with live audio level visualizers and auto-stop VAD cues.',
      'Integrated streaming text-to-speech playback synchronized with chat transcript cards.',
      'Handled browser permission fallbacks cleanly across mobile and desktop browsers.',
    ],
  },
  {
    id: 'elicitation-forms',
    title: 'Elicitation Forms',
    tag: 'SCHEMA UI',
    tone: 'indigo',
    domains: ['developer', 'ai'],
    icon: FaWpforms,
    desc: 'Dynamic JSON Schema (RJSF) forms and live test sandboxes for structured tool arguments.',
    chips: ['RJSF', 'JSON Schema'],
    appScope: 'Chatbot Channel · Developer Portal',
    highlights: [
      'Integrated React JSON Schema Form rendering directly inside conversational threads for structured inputs.',
      'Provided validation messages, pre-filled defaults, and typed submission back into MCP tool calls.',
      'Added interactive schema playground inspection for developers.',
    ],
  },
  {
    id: 'channels-embed',
    title: 'Channels & Embed',
    tag: 'CHANNEL',
    tone: 'emerald',
    domains: ['channel'],
    icon: FaPlug,
    desc: 'Channel provisioning, custom appearance presets, copy-ready embed scripts, and tokens.',
    chips: ['Embed Script', 'Token'],
    appScope: 'BRN Admin Panel · Chatbot Widget',
    highlights: [
      'Built channel provisioning dashboards generating isolated channelTokens and embed `<script>` snippets.',
      'Added live launcher preview, domain allowlisting, and custom greeting configuration.',
      'Synchronized Admin branding changes immediately with deployed embeddable widgets.',
    ],
  },
  {
    id: 'auth-iam',
    title: 'Auth & IAM',
    tag: 'SECURITY',
    tone: 'rose',
    domains: ['developer', 'platform'],
    icon: FaShieldAlt,
    desc: 'Multi-company workspaces, granular RBAC roles, OTP verification, and sandbox permission gates.',
    chips: ['RBAC', 'OTP'],
    appScope: 'BRN Admin Panel · AI Agent4',
    highlights: [
      'Implemented multi-tenant workspace switching, team invitations, and granular RBAC capability matrices.',
      'Built OTP verification modals, session refresh interceptors, and route-level permission guards.',
      'Added audit visibility for sensitive workspace role changes.',
    ],
  },
  {
    id: 'cost-analytics',
    title: 'Cost & Analytics',
    tag: 'ADMIN',
    tone: 'amber',
    domains: ['platform'],
    icon: FaChartBar,
    desc: 'Session telemetry, device breakdowns, user feedback metrics, credit/token cost, and ROI logs.',
    chips: ['Token Cost', 'ROI Logs'],
    appScope: 'BRN Admin Panel',
    highlights: [
      'Built executive telemetry dashboards tracking conversation volume, resolution rates, and CSAT scores.',
      'Surfaced per-agent token consumption, credit cost trends, and device/channel breakdowns.',
      'Added filterable export logs for billing reconciliation and ROI reviews.',
    ],
  },
];

export default function Experience() {
  const [activeCompanyId, setActiveCompanyId] = useState('hightech');
  const [activeProjectId, setActiveProjectId] = useState('brn-admin');
  const [activeDomain, setActiveDomain] = useState('all');
  const [selectedFeature, setSelectedFeature] = useState(null);
  const featureCarouselRef = useRef(null);
  const { dark } = useTheme();

  useEffect(() => {
    if (!selectedFeature) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedFeature(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedFeature]);

  useEffect(() => {
    if (featureCarouselRef.current) {
      featureCarouselRef.current.scrollLeft = 0;
    }
  }, [activeDomain]);

  useEffect(() => {
    const el = featureCarouselRef.current;
    if (!el || selectedFeature) return undefined;
    let rafId;
    let paused = false;
    let lastTime = performance.now();

    const onTouchStart = () => { paused = true; };
    const onTouchEnd = () => { paused = false; lastTime = performance.now(); };
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });

    const step = (now) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      if (!paused && window.innerWidth < 768) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
          const next = el.scrollLeft + (dt / 16.67) * 1.1;
          el.scrollLeft = next >= maxScroll - 1 ? 0 : next;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeDomain, selectedFeature]);

  const company = EXPERIENCE_DATA[activeCompanyId];
  const orderedIds = company.groups.flatMap((g) => g.projectIds);
  const currentIndex = orderedIds.indexOf(activeProjectId);
  const activeProject = company.projects[activeProjectId] || company.projects[orderedIds[0]];
  const ActiveIcon = activeProject.icon;
  const isSecondaryProject = activeProject.statusTone === 'secondary';

  const topTabs =
    company.groups.length > 1
      ? company.groups.map((g) => ({
        key: g.label,
        label: g.tabLabel || company.projects[g.projectIds[0]].title,
        badge: g.tabBadge || null,
        projectIds: g.projectIds,
        group: g,
      }))
      : company.groups[0].projectIds.map((pid) => ({
        key: pid,
        label: company.projects[pid].title,
        badge: null,
        projectIds: [pid],
        group: null,
      }));

  const activeTab = topTabs.find((t) => t.projectIds.includes(activeProject.id)) || topTabs[0];

  const handleSelectCompany = (companyId) => {
    if (activeCompanyId === companyId) return;
    const nextCompany = EXPERIENCE_DATA[companyId];
    setActiveCompanyId(companyId);
    setActiveProjectId(nextCompany.groups[0].projectIds[0]);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setActiveProjectId(orderedIds[currentIndex - 1]);
  };

  const handleNext = () => {
    if (currentIndex < orderedIds.length - 1) setActiveProjectId(orderedIds[currentIndex + 1]);
  };

  const sectionBg = dark ? 'bg-[#031427] text-[#D3E4FE]' : 'bg-[#F8F9FF] text-[#0B1C30]';
  const surfaceLowest = dark ? 'bg-[#000F21] border-white/10' : 'bg-white border-slate-200/90';
  const surfaceLow = dark ? 'bg-[#0B1C30] border-white/10' : 'bg-[#F1F5FF] border-slate-200/80';
  const heading = dark ? 'text-[#D3E4FE]' : 'text-[#0B1C30]';
  const subtext = dark ? 'text-[#C4C5D7]' : 'text-[#434655]';

  const filteredFeatures =
    activeDomain === 'all' ? FEATURES : FEATURES.filter((f) => f.domains.includes(activeDomain));

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={`py-20 transition-colors duration-300 ${sectionBg}`}
    >
      <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        {/* 1. TOP SECTION: WORK EXPERIENCE TIMELINE */}
        <div className="flex flex-col gap-7">
          <header className="text-center max-w-2xl mx-auto flex flex-col items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${dark
                ? 'border-[#B7C4FF]/25 bg-[#162447] text-[#B7C4FF]'
                : 'border-[#C4C5D7] bg-[#EFEFFF] text-[#0037B0]'
                }`}
            >
              Career &amp; Product Architecture
            </span>
            <h2
              id="experience-heading"
              className={`text-3xl sm:text-[40px] sm:leading-[48px] font-bold tracking-[-0.5px] ${heading}`}
            >
              Work <span className="text-[#1D4ED8] dark:text-[#B7C4FF]">Experience</span>
            </h2>
            <p className={`text-sm sm:text-[15px] leading-relaxed ${subtext}`}>
              Select a role below to explore the multi-app system architectures, technical stack, and production capabilities I delivered.
            </p>
          </header>

          {/* Timeline Container */}
          <div className="relative flex flex-col gap-7 py-2">
            {/* Gradient Vertical Spine (Desktop) */}
            <div
              className="hidden md:block absolute left-1/2 top-2 bottom-2 w-0.5 -translate-x-1/2 rounded-full"
              style={{
                background: dark
                  ? 'linear-gradient(to bottom, #60A5FA, #6366F1, #34D399)'
                  : 'linear-gradient(to bottom, #1D4ED8, #6366F1, #006C4A)',
              }}
              aria-hidden="true"
            />

            {/* Row 1: HighTech Info System (Right side on desktop) */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">
              <div className="hidden md:flex justify-end pr-8">
                <div
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border shadow-xs ${surfaceLowest}`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                  <span className={`text-xs font-semibold tabular-nums ${subtext}`}>
                    {EXPERIENCE_DATA.hightech.timelineTag}
                  </span>
                </div>
              </div>

              {/* Center Timeline Marker */}
              <div
                className={`hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border-2 items-center justify-center z-10 shadow-md transition-colors ${activeCompanyId === 'hightech'
                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#B7C4FF] dark:bg-[#B7C4FF] dark:text-[#002682]'
                  : `${surfaceLowest} border-[#1D4ED8] text-[#1D4ED8] dark:border-[#B7C4FF] dark:text-[#B7C4FF]`
                  }`}
              >
                <FaBuilding className="text-base" aria-hidden="true" />
              </div>

              <div className="md:pl-8">
                <button
                  type="button"
                  onClick={() => handleSelectCompany('hightech')}
                  aria-pressed={activeCompanyId === 'hightech'}
                  className={`group w-full text-left rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0037B0] flex flex-col gap-3.5 cursor-pointer ${activeCompanyId === 'hightech'
                    ? dark
                      ? 'bg-[#000F21] border-2 border-[#B7C4FF] shadow-[0_14px_34px_rgba(96,165,250,0.14)]'
                      : 'bg-white border-2 border-[#1D4ED8] shadow-[0_14px_34px_rgba(29,78,216,0.10)]'
                    : `${surfaceLowest} border shadow-sm hover:border-[#1D4ED8] hover:bg-[#EFF4FF]/60 dark:hover:bg-[#0B1C30]`
                    }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tabular-nums ${dark ? 'bg-[#162447] text-[#DCE1FF]' : 'bg-[#EFEFFF] text-[#002682]'
                        }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {EXPERIENCE_DATA.hightech.periodLabel}
                    </span>
                    <span className="text-xs font-bold tracking-wide text-[#1D4ED8] dark:text-[#B7C4FF]">
                      {EXPERIENCE_DATA.hightech.companyName}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3 className={`text-xl font-bold leading-snug tracking-tight ${heading}`}>
                      {EXPERIENCE_DATA.hightech.roleTitle}
                    </h3>
                    <p className={`text-sm leading-relaxed ${subtext}`}>
                      {EXPERIENCE_DATA.hightech.roleSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    {EXPERIENCE_DATA.hightech.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${dark
                          ? 'bg-[#031427] border-[#434655] text-[#C4C5D7]'
                          : 'bg-[#F8F9FF] border-[#C4C5D7] text-[#434655]'
                          }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#C4C5D7]/80 dark:border-[#434655] flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold ${subtext}`}>
                      {EXPERIENCE_DATA.hightech.projectsBuiltLabel}
                    </span>
                    {activeCompanyId === 'hightech' ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFEFFF] px-3 py-1 text-xs font-bold text-[#1D4ED8] dark:bg-[#162447] dark:text-[#B7C4FF]">
                        <FaCheckCircle className="text-xs" aria-hidden="true" />
                        <span>Selected</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] px-3 py-1 text-xs font-bold text-white transition-transform group-hover:scale-105">
                        <FaHandPointer className="text-[11px] animate-bounce" aria-hidden="true" />
                        <span>Click to Explore</span>
                      </span>
                    )}
                  </div>
                </button>
              </div>
            </div>

            {/* Row 2: Patilkaki Software Company (Left side on desktop) */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">
              <div className="md:pr-8 order-2 md:order-1">
                <button
                  type="button"
                  onClick={() => handleSelectCompany('patilkaki')}
                  aria-pressed={activeCompanyId === 'patilkaki'}
                  className={`group w-full text-left rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006C4A] flex flex-col gap-3.5 cursor-pointer ${activeCompanyId === 'patilkaki'
                    ? dark
                      ? 'bg-[#000F21] border-2 border-[#68DBA9] shadow-[0_14px_34px_rgba(104,219,169,0.14)]'
                      : 'bg-white border-2 border-[#006C4A] shadow-[0_14px_34px_rgba(0,108,74,0.10)]'
                    : `${surfaceLowest} border shadow-sm hover:border-[#006C4A] hover:bg-[#E6FBF1]/40 dark:hover:bg-[#0B1C30]`
                    }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${dark ? 'bg-[#0A2E20] text-[#85F8C4]' : 'bg-[#E6FBF1] text-[#005137]'
                        }`}
                    >
                      {EXPERIENCE_DATA.patilkaki.periodLabel}
                    </span>
                    <span className="text-xs font-bold tracking-wide text-[#006C4A] dark:text-[#68DBA9]">
                      {EXPERIENCE_DATA.patilkaki.companyName}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3 className={`text-xl font-bold leading-snug tracking-tight ${heading}`}>
                      {EXPERIENCE_DATA.patilkaki.roleTitle}
                    </h3>
                    <p className={`text-sm leading-relaxed ${subtext}`}>
                      {EXPERIENCE_DATA.patilkaki.roleSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    {EXPERIENCE_DATA.patilkaki.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${dark
                          ? 'bg-[#031427] border-[#434655] text-[#C4C5D7]'
                          : 'bg-[#F8F9FF] border-[#C4C5D7] text-[#434655]'
                          }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#C4C5D7]/80 dark:border-[#434655] flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold ${subtext}`}>
                      {EXPERIENCE_DATA.patilkaki.projectsBuiltLabel}
                    </span>
                    {activeCompanyId === 'patilkaki' ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6FBF1] px-3 py-1 text-xs font-bold text-[#005137] dark:bg-[#0A2E20] dark:text-[#85F8C4]">
                        <FaCheckCircle className="text-xs" aria-hidden="true" />
                        <span>Selected</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006C4A] px-3 py-1 text-xs font-bold text-white transition-transform group-hover:scale-105 dark:bg-[#68DBA9] dark:text-[#002114]">
                        <FaHandPointer className="text-[11px] animate-bounce" aria-hidden="true" />
                        <span>Click to Explore</span>
                      </span>
                    )}
                  </div>
                </button>
              </div>

              {/* Center Timeline Marker */}
              <div
                className={`hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border-2 items-center justify-center z-10 shadow-md transition-colors ${activeCompanyId === 'patilkaki'
                  ? 'border-[#006C4A] bg-[#006C4A] text-white dark:border-[#68DBA9] dark:bg-[#68DBA9] dark:text-[#002114]'
                  : `${surfaceLowest} border-[#006C4A] text-[#006C4A] dark:border-[#68DBA9] dark:text-[#68DBA9]`
                  }`}
              >
                <FaCode className="text-base" aria-hidden="true" />
              </div>

              <div className="hidden md:flex justify-start pl-8 order-1 md:order-2">
                <div
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border shadow-xs ${surfaceLowest}`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#006C4A] dark:bg-[#68DBA9]" aria-hidden="true" />
                  <span className={`text-xs font-semibold ${subtext}`}>
                    {EXPERIENCE_DATA.patilkaki.timelineTag}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. BOTTOM WORKSPACE: WORLD-CLASS TABBED ARCHITECTURE & BENTO INSPECTOR */}
        <section
          id="project-explorer"
          aria-label="Company projects and detailed breakdown"
          className={`relative w-full overflow-hidden rounded-3xl border shadow-[0_24px_60px_-15px_rgba(11,28,48,0.09)] dark:shadow-none ${dark ? 'border-white/10 bg-[#05182F]/95' : 'border-slate-200/90 bg-white'}`}
        >
          {/* Top Signature Accent Strip */}
          <div
            className={`h-1 w-full bg-gradient-to-r transition-all duration-300 ${isSecondaryProject
              ? 'from-[#006C4A] via-[#10B981] to-[#34D399]'
              : 'from-[#1D4ED8] via-[#6366F1] to-[#38BDF8]'
              }`}
            aria-hidden="true"
          />

          <div className="p-6 sm:p-8 flex flex-col gap-6">
            {/* TOP BAR: COMPANY TITLE + PROJECT TABS */}
            <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/10">
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className={`text-xl font-bold tracking-tight ${heading}`}>{company.panelTitle}</h3>
                  <span
                    role="status"
                    className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-bold tabular-nums shrink-0 ${company.accent === 'secondary'
                      ? dark
                        ? 'bg-[#0A2E20] text-[#85F8C4]'
                        : 'bg-[#E6FBF1] text-[#005137]'
                      : dark
                        ? 'bg-[#162447] text-[#DCE1FF]'
                        : 'bg-[#EFEFFF] text-[#002682]'
                      }`}
                  >
                    {company.projectCountLabel}
                  </span>
                </div>
                <p className={`text-xs sm:text-[13px] ${subtext}`}>{company.panelSubtitle}</p>
              </div>

              {/* Project Tabs (Segmented Control) */}
              <div
                role="tablist"
                aria-label="Company projects"
                className={`inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border ${surfaceLow}`}
              >
                {topTabs.map((tab) => {
                  const isTabActive = tab.key === activeTab.key;
                  const isSecondaryTab = company.accent === 'secondary' || tab.badge === 'Standalone Product';
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isTabActive}
                      onClick={() => {
                        if (!tab.projectIds.includes(activeProject.id)) {
                          setActiveProjectId(tab.projectIds[0]);
                        }
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${isTabActive
                        ? isSecondaryTab
                          ? dark
                            ? 'bg-[#000F21] text-[#68DBA9] border border-[#68DBA9]/30 shadow-sm'
                            : 'bg-white text-[#006C4A] border border-emerald-600/20 shadow-sm'
                          : dark
                            ? 'bg-[#000F21] text-[#B7C4FF] border border-[#B7C4FF]/30 shadow-sm'
                            : 'bg-white text-[#1D4ED8] border border-blue-600/20 shadow-sm'
                        : `${subtext} hover:text-[#0B1C30] hover:bg-white/80 dark:hover:text-[#D3E4FE] dark:hover:bg-[#000F21]/70`
                        }`}
                    >
                      <span>{tab.label}</span>
                      {tab.badge && (
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${isTabActive
                            ? isSecondaryTab
                              ? dark
                                ? 'bg-[#0A2E20] text-[#85F8C4]'
                                : 'bg-[#E6FBF1] text-[#005137]'
                              : dark
                                ? 'bg-[#162447] text-[#DCE1FF]'
                                : 'bg-[#EFEFFF] text-[#002682]'
                            : dark
                              ? 'bg-[#102034] text-[#C4C5D7]'
                              : 'bg-[#E5EEFF] text-[#434655]'
                            }`}
                        >
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </header>

            {/* CONNECTED PARTS SUB-BAR (Visible when active tab has multiple connected parts) */}
            {activeTab.projectIds.length > 1 && activeTab.group && (
              <div className={`border rounded-2xl p-3.5 flex flex-col gap-3 ${surfaceLow}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className={`text-[11px] font-bold uppercase tracking-[0.08em] ${subtext}`}>
                      {activeTab.group.label}
                    </span>
                    {activeTab.group.connectorLabel && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-mono ${surfaceLowest} ${subtext}`}
                      >
                        <FaExchangeAlt className="text-[10px] text-[#1D4ED8] dark:text-[#B7C4FF] shrink-0" aria-hidden="true" />
                        <span>{activeTab.group.connectorLabel}</span>
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-bold text-[#1D4ED8] dark:text-[#B7C4FF]">
                    {activeTab.group.badge}
                  </span>
                </div>

                <div role="tablist" aria-label="Project parts" className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {activeTab.projectIds.map((pid, idx) => {
                    const proj = company.projects[pid];
                    const ProjIcon = proj.icon;
                    const isActive = proj.id === activeProject.id;
                    const isSec = proj.statusTone === 'secondary';

                    const iconBg = isActive
                      ? isSec
                        ? 'bg-[#006C4A] text-white'
                        : 'bg-[#1D4ED8] text-white'
                      : isSec
                        ? dark
                          ? 'bg-[#0A2E20] text-[#85F8C4]'
                          : 'bg-[#E6FBF1] text-[#005137]'
                        : dark
                          ? 'bg-[#162447] text-[#DCE1FF]'
                          : 'bg-[#EFEFFF] text-[#002682]';

                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveProjectId(proj.id)}
                        className={`w-full text-left rounded-xl px-4 py-3 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0037B0] flex items-center justify-between gap-2 cursor-pointer ${isActive
                          ? isSec
                            ? dark
                              ? 'border-2 border-[#68DBA9] bg-[#000F21] shadow-sm'
                              : 'border-2 border-[#006C4A] bg-white shadow-sm'
                            : dark
                              ? 'border-2 border-[#B7C4FF] bg-[#000F21] shadow-sm'
                              : 'border-2 border-[#1D4ED8] bg-white shadow-sm'
                          : `${surfaceLowest} border hover:border-[#1D4ED8]/50 hover:bg-white dark:hover:bg-[#0B1C30]`
                          }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={`w-9 h-9 rounded-lg ${iconBg} inline-flex items-center justify-center shrink-0`}>
                            <ProjIcon className="text-sm" aria-hidden="true" />
                          </span>
                          <div className="flex flex-col min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-[10px] font-bold text-[#1D4ED8] dark:text-[#B7C4FF]">
                                0{idx + 1}
                              </span>
                              <span className={`text-sm font-bold truncate ${heading}`}>{proj.title}</span>
                            </div>
                            <span className={`text-xs truncate ${subtext}`}>{proj.shortSubtitle}</span>
                          </div>
                        </div>
                        <FaArrowRight
                          className={`text-xs shrink-0 transition-transform ${isActive ? 'text-[#1D4ED8] dark:text-[#B7C4FF] translate-x-0.5' : subtext}`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SELECTED PROJECT FULL DETAILS */}
            <article className="flex flex-col gap-6">
              {/* Airy Ambient Hero Header (No heavy enclosing border box) */}
              <header
                className={`relative overflow-hidden rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 ${isSecondaryProject
                  ? dark
                    ? 'bg-gradient-to-br from-[#0A2E20]/55 via-[#0B1C30]/80 to-[#05182F]'
                    : 'bg-gradient-to-br from-[#E6FBF1]/85 via-[#F4FDF9] to-[#F8FAFC]'
                  : dark
                    ? 'bg-gradient-to-br from-[#162447]/65 via-[#0B1C30]/80 to-[#05182F]'
                    : 'bg-gradient-to-br from-[#EEF2FF]/90 via-[#F5F7FF] to-[#F8FAFC]'
                  }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-lg ${isSecondaryProject
                      ? 'bg-gradient-to-br from-[#006C4A] to-[#10B981] shadow-emerald-600/25'
                      : 'bg-gradient-to-br from-[#0037B0] to-[#3B82F6] shadow-blue-600/25'
                      }`}
                  >
                    <ActiveIcon className="text-2xl" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className={`font-mono text-xs font-medium ${subtext}`}>{activeProject.code}</span>
                    <h4 className={`text-2xl sm:text-[26px] leading-tight font-bold tracking-tight ${heading}`}>
                      {activeProject.title}
                    </h4>
                  </div>
                </div>

                <span
                  role="status"
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 shadow-xs ${isSecondaryProject
                    ? dark
                      ? 'bg-[#0A2E20] text-[#85F8C4] border border-[#68DBA9]/25'
                      : 'bg-white text-[#005137] border border-emerald-200'
                    : dark
                      ? 'bg-[#162447] text-[#DCE1FF] border border-[#B7C4FF]/25'
                      : 'bg-white text-[#002682] border border-blue-200'
                    }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${isSecondaryProject ? 'bg-emerald-500' : 'bg-[#1D4ED8] dark:bg-[#B7C4FF]'}`}
                    aria-hidden="true"
                  />
                  {activeProject.status}
                </span>
              </header>

              {/* Project Summary */}
              <p className={`text-[15px] sm:text-base leading-relaxed max-w-4xl ${subtext}`}>
                {activeProject.description}
              </p>

              {/* Key Capabilities Shipped — Bento Cards with Watermark Numerals */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-bold uppercase tracking-[0.1em] ${subtext}`}>
                    Key Capabilities Shipped
                  </span>
                  <span className={`text-[11px] font-mono ${subtext}`}>4 Core Modules</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                  {activeProject.capabilities.map((cap, idx) => (
                    <div
                      key={cap.title}
                      className={`group relative overflow-hidden rounded-2xl border p-5 flex flex-col gap-2.5 h-full transition-all duration-200 hover:-translate-y-1 ${isSecondaryProject
                        ? dark
                          ? 'bg-[#031427]/90 border-white/10 hover:border-[#68DBA9]/50 hover:shadow-[0_14px_30px_-10px_rgba(104,219,169,0.18)]'
                          : 'bg-[#F8FAFC] border-slate-200/80 hover:bg-white hover:border-[#006C4A]/40 hover:shadow-[0_14px_30px_-10px_rgba(0,108,74,0.14)]'
                        : dark
                          ? 'bg-[#031427]/90 border-white/10 hover:border-[#B7C4FF]/50 hover:shadow-[0_14px_30px_-10px_rgba(96,165,250,0.18)]'
                          : 'bg-[#F8FAFC] border-slate-200/80 hover:bg-white hover:border-[#1D4ED8]/40 hover:shadow-[0_14px_30px_-10px_rgba(29,78,216,0.14)]'
                        }`}
                    >
                      {/* Watermark index */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none select-none absolute right-3.5 top-2 font-mono text-[32px] font-black leading-none opacity-[0.06] transition-opacity group-hover:opacity-[0.13] ${isSecondaryProject ? 'text-[#006C4A] dark:text-[#68DBA9]' : 'text-[#1D4ED8] dark:text-[#B7C4FF]'
                          }`}
                      >
                        0{idx + 1}
                      </span>

                      <span
                        className={`w-fit font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${isSecondaryProject
                          ? dark
                            ? 'bg-[#0A2E20] text-[#85F8C4]'
                            : 'bg-[#E6FBF1] text-[#005137]'
                          : dark
                            ? 'bg-[#162447] text-[#B7C4FF]'
                            : 'bg-[#EFEFFF] text-[#1D4ED8]'
                          }`}
                      >
                        0{idx + 1}
                      </span>

                      <h5 className={`text-[15px] font-bold leading-snug ${heading}`}>{cap.title}</h5>
                      <p className={`text-xs leading-relaxed ${subtext}`}>{cap.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Unified Stack & Architecture Bento Bar */}
              <div
                className={`rounded-2xl border px-4 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${dark ? 'bg-[#0B1C30]/60 border-white/10' : 'bg-[#F8FAFC] border-slate-200/80'
                  }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[11px] font-bold uppercase tracking-[0.08em] mr-1 ${subtext}`}>
                    Stack
                  </span>
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`text-xs font-semibold px-3 py-1 rounded-full border ${dark
                        ? 'bg-[#05182F] border-white/10 text-[#D3E4FE]'
                        : 'bg-white border-slate-200/90 text-[#0B1C30] shadow-2xs'
                        }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <FaProjectDiagram
                    className={`text-sm shrink-0 ${isSecondaryProject ? 'text-[#006C4A] dark:text-[#68DBA9]' : 'text-[#1D4ED8] dark:text-[#B7C4FF]'
                      }`}
                    aria-hidden="true"
                  />
                  <span className={`text-xs ${subtext}`}>
                    Architecture: <strong className={`font-semibold ${heading}`}>{activeProject.architectureNote}</strong>
                  </span>
                </div>
              </div>

              {/* Footer: Interactive Progress Dots + Accent-Matched Prev / Next */}
              <footer className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" role="group" aria-label="Jump to project">
                    {orderedIds.map((pid, idx) => {
                      const dotActive = idx === currentIndex;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => setActiveProjectId(pid)}
                          aria-label={`Inspect ${company.projects[pid].title}`}
                          className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${dotActive
                            ? isSecondaryProject
                              ? 'w-7 bg-[#006C4A] dark:bg-[#68DBA9]'
                              : 'w-7 bg-[#1D4ED8] dark:bg-[#B7C4FF]'
                            : `w-2 ${dark ? 'bg-white/20 hover:bg-white/40' : 'bg-slate-300 hover:bg-slate-400'}`
                            }`}
                        />
                      );
                    })}
                  </div>
                  <span className={`font-mono text-xs tabular-nums ${subtext}`}>
                    {currentIndex + 1} / {orderedIds.length}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    disabled={currentIndex <= 0}
                    onClick={handlePrev}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 ${currentIndex <= 0
                      ? 'opacity-45 cursor-not-allowed'
                      : 'cursor-pointer hover:bg-slate-50 dark:hover:bg-[#0B1C30]'
                      } ${surfaceLowest} ${heading}`}
                  >
                    <FaArrowLeft className="text-xs" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <button
                    type="button"
                    disabled={currentIndex >= orderedIds.length - 1}
                    onClick={handleNext}
                    className={`inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold shadow-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 ${isSecondaryProject
                      ? 'bg-[#006C4A] hover:bg-[#005137] dark:bg-[#68DBA9] dark:text-[#002114] dark:hover:bg-[#85F8C4]'
                      : 'bg-[#1D4ED8] hover:bg-[#0037B0]'
                      } ${currentIndex >= orderedIds.length - 1 ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer hover:-translate-y-0.5'}`}
                  >
                    <span>Next</span>
                    <FaArrowRight className="text-xs" aria-hidden="true" />
                  </button>
                </div>
              </footer>
            </article>
          </div>
        </section>

        {/* Features I Shipped in This Role */}
        <div className="pt-6 flex flex-col gap-7">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-3">
            <h3 className={`text-3xl sm:text-4xl font-bold tracking-tight ${heading}`}>
              Features I <span className="text-[#1D4ED8] dark:text-[#B7C4FF]">Shipped</span>{' '}
            </h3>

            <p className={`text-xs sm:text-sm leading-relaxed ${subtext}`}>
              Production modules engineered across BroadChat Admin, Channel, Widget, and AI Agent4 — spanning MCP tools, developer portals, billing, streaming chat, voice, and IAM.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex overflow-x-auto md:flex-wrap md:overflow-visible md:justify-center items-center gap-2.5 pt-2 pb-1 px-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter features by domain"
          >
            {DOMAIN_TABS.map((tab) => {
              const isActive = activeDomain === tab.id;
              const count =
                tab.id === 'all'
                  ? FEATURES.length
                  : FEATURES.filter((f) => f.domains.includes(tab.id)).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDomain(tab.id)}
                  className={`relative shrink-0 whitespace-nowrap inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer focus:outline-none ${isActive
                    ? 'bg-gradient-to-r from-[#0037B0] to-[#1D4ED8] text-white shadow-sm'
                    : dark
                      ? 'border border-[#434655] bg-[#000F21] text-[#C4C5D7] hover:bg-[#0B1C30]'
                      : 'border border-[#C4C5D7] bg-white text-[#434655] shadow-2xs hover:bg-[#EFF4FF]'
                    }`}
                >
                  <span>{tab.label} ({count})</span>
                  {isActive && (
                    <span
                      className={`absolute -top-0.5 right-0.5 h-2.5 w-2.5 rounded-full bg-[#38BDF8] ring-2 ${dark ? 'ring-[#031427]' : 'ring-[#F8F9FF]'
                        }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Bento Showcase Cards Grid (4 Columns on Desktop, Peek Carousel on Mobile) */}
          <div
            ref={featureCarouselRef}
            className="flex overflow-x-auto gap-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 items-stretch"
          >
            {filteredFeatures.map((feat) => {
              const Icon = feat.icon;
              const theme = TAG_THEMES[feat.tone] || TAG_THEMES.indigo;

              return (
                <article
                  key={feat.id}
                  onClick={() => setSelectedFeature(feat)}
                  className={`group shrink-0 w-[84%] sm:w-[62%] md:w-auto rounded-2xl border p-4 flex flex-col justify-between gap-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${dark
                    ? 'border-[#1E314D] bg-[#000F21] hover:border-[#B7C4FF]/60'
                    : 'border-[#DCE4F2] bg-white hover:border-[#1D4ED8]/60'
                    }`}
                >
                  {/* Top Meta Strip */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${theme.icon}`}>
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className={`truncate text-[10.5px] font-bold uppercase tracking-wider ${theme.kicker}`}>
                        {feat.tag}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider ${theme.pill}`}
                    >
                      {feat.tag}
                    </span>
                  </div>

                  {/* Middle Split: Title + Copy Left | Bespoke Mini-UI Visual Right */}
                  <div className="grid grid-cols-[1.15fr_1fr] gap-2.5 items-center flex-1">
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <h4 className={`text-[14.5px] font-bold leading-snug tracking-tight ${heading}`}>
                        {feat.title}
                      </h4>
                      <p className={`text-[11px] leading-[1.45] line-clamp-4 ${subtext}`}>
                        {feat.desc}
                      </p>
                    </div>

                    <ShippedFeatureVisual
                      id={feat.id}
                      title={feat.title}
                      dark={dark}
                      className="w-full aspect-[140/106] shrink-0 transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Bottom Footer: Tech Chips Left + Learn more CTA Right */}
                  <div
                    className={`pt-2.5 border-t flex items-center justify-between gap-2 ${dark ? 'border-[#1E314D]' : 'border-[#E2E8F0]'
                      }`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      {feat.chips.map((chip) => (
                        <span
                          key={chip}
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap ${dark
                            ? 'border-[#243B5E] bg-[#0B1C30] text-[#C4C5D7]'
                            : 'border-[#DCE4F2] bg-[#F8FAFF] text-[#434655]'
                            }`}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFeature(feat);
                      }}
                      className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#1D4ED8] dark:text-[#B7C4FF] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      <span>Learn more</span>
                      <FaArrowRight className="h-2.5 w-2.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Interactive Feature Detail Modal */}
        {selectedFeature && (() => {
          const ModalIcon = selectedFeature.icon;
          const modalTheme = TAG_THEMES[selectedFeature.tone] || TAG_THEMES.indigo;
          return (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="shipped-feature-modal-title"
              onClick={() => setSelectedFeature(null)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-2xl rounded-2xl border p-5 sm:p-6 shadow-2xl ${dark
                  ? 'border-[#243B5E] bg-[#000F21] text-[#D3E4FE]'
                  : 'border-[#DCE4F2] bg-white text-[#0B1C30]'
                  }`}
              >
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${modalTheme.icon}`}>
                      <ModalIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${modalTheme.pill}`}>
                          {selectedFeature.tag}
                        </span>
                        <span className={`text-[11px] font-mono ${subtext}`}>
                          {selectedFeature.appScope}
                        </span>
                      </div>
                      <h4 id="shipped-feature-modal-title" className={`mt-1 text-lg sm:text-xl font-bold ${heading}`}>
                        {selectedFeature.title}
                      </h4>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedFeature(null)}
                    aria-label="Close module details"
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors cursor-pointer ${dark
                      ? 'border-white/15 bg-white/5 text-[#C4C5D7] hover:bg-white/10'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                  >
                    <FaTimes className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-[1.2fr_1fr] gap-5 items-center">
                  <div className="flex flex-col gap-3">
                    <p className={`text-sm leading-relaxed ${subtext}`}>
                      {selectedFeature.desc}
                    </p>
                    <ul className="space-y-2">
                      {selectedFeature.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed">
                          <FaCheckCircle className="mt-1 h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
                          <span className={subtext}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ShippedFeatureVisual
                    id={selectedFeature.id}
                    title={selectedFeature.title}
                    dark={dark}
                    className="w-full aspect-[140/106]"
                  />
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {selectedFeature.chips.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-md border px-2.5 py-1 text-[11px] font-medium ${dark
                          ? 'border-[#243B5E] bg-[#0B1C30] text-[#C4C5D7]'
                          : 'border-[#DCE4F2] bg-[#F8FAFF] text-[#434655]'
                          }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedFeature(null)}
                    className="rounded-lg bg-[#1D4ED8] hover:bg-[#0037B0] px-4 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
