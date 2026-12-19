import { motion } from 'framer-motion';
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
  FaEye,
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
import {
  LuAppWindow,
  LuArrowUpRight,
  LuBoxes,
  LuLayers,
  LuLayoutDashboard,
  LuMessagesSquare,
  LuMonitorPlay,
  LuShoppingBag,
  LuUserCheck,
} from 'react-icons/lu';
import { useTheme } from '../ThemeContext';
import BroadChatPreview from './BroadChatPreview';
import ShippedFeatureVisual, { FEATURE_HOVER_IMAGE_PATHS, FEATURE_HOVER_SVG_IDS } from './ShippedFeatureVisual';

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
        icon: LuLayoutDashboard,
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
        icon: LuMessagesSquare,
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
        icon: LuAppWindow,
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
        icon: LuUserCheck,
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
        icon: LuShoppingBag,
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
        icon: LuBoxes,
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
  const [modalAltView, setModalAltView] = useState(false);
  const [previewProjectId, setPreviewProjectId] = useState(null);
  const featureCarouselRef = useRef(null);
  const { dark } = useTheme();

  useEffect(() => {
    setModalAltView(false);
  }, [selectedFeature]);

  useEffect(() => {
    if (!selectedFeature && !previewProjectId) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedFeature(null);
        setPreviewProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedFeature, previewProjectId]);

  useEffect(() => {
    if (featureCarouselRef.current) {
      featureCarouselRef.current.scrollLeft = 0;
    }
  }, [activeDomain]);

  useEffect(() => {
    const el = featureCarouselRef.current;
    if (!el || selectedFeature) return undefined;
    const mq = window.matchMedia('(max-width: 767px)');
    if (!mq.matches) return undefined;

    let rafId = null;
    let paused = false;
    let inView = false;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      if (!paused && inView && mq.matches) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
          const next = el.scrollLeft + (dt / 16.67) * 1.1;
          el.scrollLeft = next >= maxScroll - 1 ? 0 : next;
        }
      }
      if (inView && mq.matches) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    };

    const startIfNeeded = () => {
      if (inView && mq.matches && rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) startIfNeeded();
        else stop();
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    const onTouchStart = () => { paused = true; };
    const onTouchEnd = () => { paused = false; lastTime = performance.now(); };
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      stop();
      observer.disconnect();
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
        icon: g.projectIds.length > 1 ? LuLayers : company.projects[g.projectIds[0]].icon,
        projectIds: g.projectIds,
        group: g,
      }))
      : company.groups[0].projectIds.map((pid) => ({
        key: pid,
        label: company.projects[pid].title,
        badge: null,
        icon: company.projects[pid].icon,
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
          <div className="relative flex flex-col gap-6 md:gap-7 py-2">
            {/* Gradient Vertical Spine (Left side on mobile, center on desktop) */}
            <div
              className="absolute left-[18px] md:left-1/2 top-4 bottom-4 md:top-2 md:bottom-2 w-0.5 -translate-x-1/2 rounded-full"
              style={{
                background: dark
                  ? 'linear-gradient(to bottom, #60A5FA, #6366F1, #34D399)'
                  : 'linear-gradient(to bottom, #1D4ED8, #6366F1, #006C4A)',
              }}
              aria-hidden="true"
            />

            {/* Row 1: HighTech Info System (Right side on both mobile & desktop) */}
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

              {/* Timeline Marker (Left spine on mobile, center spine on desktop) */}
              <div
                className={`flex absolute left-[18px] top-6 md:left-1/2 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-9 h-9 md:w-11 md:h-11 rounded-full border-2 items-center justify-center z-10 shadow-md transition-colors ${activeCompanyId === 'hightech'
                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#B7C4FF] dark:bg-[#B7C4FF] dark:text-[#002682]'
                  : `${surfaceLowest} border-[#1D4ED8] text-[#1D4ED8] dark:border-[#B7C4FF] dark:text-[#B7C4FF]`
                  }`}
              >
                <FaBuilding className="text-sm md:text-base" aria-hidden="true" />
              </div>

              <div className="pl-12 md:pl-8">
                <button
                  type="button"
                  onClick={() => handleSelectCompany('hightech')}
                  aria-pressed={activeCompanyId === 'hightech'}
                  className={`group w-full text-left rounded-2xl p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0037B0] flex flex-col gap-3 sm:gap-3.5 cursor-pointer ${activeCompanyId === 'hightech'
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

            {/* Row 2: Patilkaki Software Company (Right side on mobile, left side on desktop) */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">
              <div className="pl-12 md:pl-0 md:pr-8 order-2 md:order-1">
                <button
                  type="button"
                  onClick={() => handleSelectCompany('patilkaki')}
                  aria-pressed={activeCompanyId === 'patilkaki'}
                  className={`group w-full text-left rounded-2xl p-4 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006C4A] flex flex-col gap-3 sm:gap-3.5 cursor-pointer ${activeCompanyId === 'patilkaki'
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

              {/* Timeline Marker (Left spine on mobile, center spine on desktop) */}
              <div
                className={`flex absolute left-[18px] top-6 md:left-1/2 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-9 h-9 md:w-11 md:h-11 rounded-full border-2 items-center justify-center z-10 shadow-md transition-colors ${activeCompanyId === 'patilkaki'
                  ? 'border-[#006C4A] bg-[#006C4A] text-white dark:border-[#68DBA9] dark:bg-[#68DBA9] dark:text-[#002114]'
                  : `${surfaceLowest} border-[#006C4A] text-[#006C4A] dark:border-[#68DBA9] dark:text-[#68DBA9]`
                  }`}
              >
                <FaCode className="text-sm md:text-base" aria-hidden="true" />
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

        {/* 2. BOTTOM WORKSPACE: CLEAN PROJECT & ARCHITECTURE INSPECTOR */}
        <motion.section
          id="project-explorer"
          aria-label="Company projects and detailed breakdown"
          initial={{ opacity: 0.92, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '180px 0px' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className={`relative w-full rounded-2xl sm:rounded-3xl border transition-colors duration-300 ${dark
            ? 'bg-[#05182F]/95 border-white/10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]'
            : 'bg-white border-slate-200/80 shadow-[0_20px_50px_-24px_rgba(11,28,48,0.10),0_1px_3px_rgba(11,28,48,0.04)]'
            }`}
        >
          <div className="p-4 sm:p-6 lg:p-8 flex flex-col gap-5 sm:gap-7">
            {/* TOP BAR: CLEAN HEADER + ELEVATED ICON PROJECT TABS */}
            <header
              className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 sm:pb-5 border-b ${dark ? 'border-white/[0.08]' : 'border-slate-200/75'
                }`}
            >
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <h3 className={`text-lg sm:text-xl lg:text-[23px] font-bold tracking-[-0.02em] ${heading}`}>
                    {company.panelTitle}
                  </h3>
                  <span
                    role="status"
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tabular-nums shrink-0 ${company.accent === 'secondary'
                      ? dark
                        ? 'bg-[#0A2E20] text-[#85F8C4]'
                        : 'bg-[#ECFDF5] text-[#047857]'
                      : dark
                        ? 'bg-[#162447] text-[#DCE1FF]'
                        : 'bg-[#EFF6FF] text-[#1D4ED8]'
                      }`}
                  >
                    {company.projectCountLabel}
                  </span>
                </div>
                <p className={`text-xs sm:text-[13.5px] leading-relaxed ${subtext}`}>{company.panelSubtitle}</p>
              </div>

              {/* Project Tabs (Stacks cleanly on mobile, inline pill bar on sm+) */}
              <div
                role="tablist"
                aria-label="Company projects"
                className={`grid grid-cols-1 sm:inline-flex items-stretch sm:items-center gap-1.5 p-1.5 rounded-2xl border w-full sm:w-fit lg:self-auto ${dark
                  ? 'bg-[#031427] border-white/10'
                  : 'bg-[#F1F5F9]/85 border-slate-200/90'
                  }`}
              >
                {topTabs.map((tab) => {
                  const isTabActive = tab.key === activeTab.key;
                  const isSecondaryTab = company.accent === 'secondary' || tab.badge === 'Standalone Product';
                  const TabIcon = tab.icon;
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
                      className={`group w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-2.5 pl-2 pr-3 sm:pr-3.5 py-2 rounded-xl border text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${isSecondaryTab
                        ? 'focus-visible:ring-[#006C4A] dark:focus-visible:ring-[#68DBA9]'
                        : 'focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#B7C4FF]'
                        } ${isTabActive
                          ? isSecondaryTab
                            ? dark
                              ? 'bg-[#0B203A] text-white border-[#68DBA9]/45 shadow-[0_6px_18px_-8px_rgba(104,219,169,0.28)]'
                              : 'bg-white text-[#0B1C30] border-[#006C4A]/30 shadow-[0_6px_16px_-6px_rgba(11,28,48,0.12),0_1px_2px_rgba(11,28,48,0.04)]'
                            : dark
                              ? 'bg-[#0B203A] text-white border-[#B7C4FF]/45 shadow-[0_6px_18px_-8px_rgba(183,196,255,0.28)]'
                              : 'bg-white text-[#0B1C30] border-[#1D4ED8]/30 shadow-[0_6px_16px_-6px_rgba(11,28,48,0.12),0_1px_2px_rgba(11,28,48,0.04)]'
                          : dark
                            ? 'bg-transparent border-transparent text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-white/[0.05]'
                            : 'bg-transparent border-transparent text-[#475569] hover:text-[#0B1C30] hover:bg-white/70'
                        }`}
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg inline-flex items-center justify-center shrink-0 transition-colors duration-150 ${isTabActive
                            ? isSecondaryTab
                              ? 'bg-[#006C4A] text-white shadow-sm shadow-emerald-700/20 dark:bg-[#68DBA9] dark:text-[#002114]'
                              : 'bg-[#1D4ED8] text-white shadow-sm shadow-blue-700/20 dark:bg-[#B7C4FF] dark:text-[#001E6C]'
                            : dark
                              ? 'bg-white/[0.07] text-[#94A3B8] group-hover:text-[#D3E4FE]'
                              : 'bg-white border border-slate-200/80 text-slate-500 group-hover:text-[#0B1C30]'
                            }`}
                          aria-hidden="true"
                        >
                          <TabIcon className="text-[14px]" />
                        </span>
                        <span className="truncate">{tab.label}</span>
                      </span>

                      {tab.badge && (
                        <span
                          className={`text-[10px] sm:text-[10.5px] font-semibold px-2 py-0.5 rounded-full border shrink-0 transition-colors ${isTabActive
                            ? isSecondaryTab
                              ? dark
                                ? 'bg-[#0A2E20] border-[#68DBA9]/25 text-[#85F8C4]'
                                : 'bg-[#ECFDF5] border-emerald-200/80 text-[#047857]'
                              : dark
                                ? 'bg-[#162447] border-[#B7C4FF]/25 text-[#DCE1FF]'
                                : 'bg-[#EFF6FF] border-blue-200/80 text-[#1D4ED8]'
                            : dark
                              ? 'bg-white/[0.04] border-white/[0.08] text-[#94A3B8]'
                              : 'bg-slate-200/55 border-slate-200/70 text-slate-500'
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
              <div
                className={`rounded-2xl border p-3 sm:p-4 lg:p-5 flex flex-col gap-3 sm:gap-3.5 ${dark
                  ? 'bg-[#031427]/80 border-white/10'
                  : 'bg-[#F8FAFC] border-slate-200/90'
                  }`}
              >
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 px-0.5">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
                    <span className={`text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] ${subtext}`}>
                      {activeTab.group.label}
                    </span>
                    {activeTab.group.connectorLabel && (
                      <span
                        className={`inline-flex items-center gap-1.5 max-w-full px-2.5 py-0.5 sm:py-1 rounded-full border text-[10px] sm:text-[11px] font-mono ${dark
                          ? 'bg-[#071B34] border-white/10 text-[#C4C5D7]'
                          : 'bg-white border-slate-200/90 text-[#434655] shadow-[0_1px_2px_rgba(11,28,48,0.04)]'
                          }`}
                      >
                        <FaExchangeAlt className="text-[9.5px] sm:text-[10px] text-[#1D4ED8] dark:text-[#B7C4FF] shrink-0" aria-hidden="true" />
                        <span className="truncate">{activeTab.group.connectorLabel}</span>
                      </span>
                    )}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11.5px] sm:text-xs font-semibold shrink-0 ${dark ? 'text-[#B7C4FF]' : 'text-[#1D4ED8]'
                      }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                    {activeTab.group.badge}
                  </span>
                </div>

                <div role="tablist" aria-label="Project parts" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                  {activeTab.projectIds.map((pid, idx) => {
                    const proj = company.projects[pid];
                    const ProjIcon = proj.icon;
                    const isActive = proj.id === activeProject.id;
                    const isSec = proj.statusTone === 'secondary';
                    const tabletSpanClass = activeTab.projectIds.length === 3 && idx === 2 ? 'sm:col-span-2 lg:col-span-1' : '';

                    const iconBg = isActive
                      ? isSec
                        ? 'bg-[#006C4A] text-white shadow-sm shadow-emerald-700/25'
                        : 'bg-[#1D4ED8] text-white shadow-sm shadow-blue-700/25'
                      : isSec
                        ? dark
                          ? 'bg-[#0A2E20] text-[#85F8C4]'
                          : 'bg-[#E6FBF1] text-[#005137]'
                        : dark
                          ? 'bg-[#162447] text-[#DCE1FF]'
                          : 'bg-[#EEF2FF] text-[#1D4ED8]';

                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveProjectId(proj.id)}
                        className={`group w-full text-left rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 flex items-center justify-between gap-2.5 sm:gap-3 cursor-pointer ${tabletSpanClass} ${isSec
                          ? 'focus-visible:ring-[#006C4A] dark:focus-visible:ring-[#68DBA9]'
                          : 'focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#B7C4FF]'
                          } ${isActive
                            ? isSec
                              ? dark
                                ? 'bg-[#0B203A] border-[#68DBA9]/70 ring-1 ring-[#68DBA9]/20 shadow-[0_10px_24px_-12px_rgba(104,219,169,0.28)]'
                                : 'bg-white border-[#006C4A]/70 ring-1 ring-[#006C4A]/15 shadow-[0_10px_24px_-12px_rgba(0,108,74,0.22)]'
                              : dark
                                ? 'bg-[#0B203A] border-[#B7C4FF]/70 ring-1 ring-[#B7C4FF]/20 shadow-[0_10px_24px_-12px_rgba(183,196,255,0.25)]'
                                : 'bg-white border-[#1D4ED8]/70 ring-1 ring-[#1D4ED8]/15 shadow-[0_10px_24px_-12px_rgba(29,78,216,0.24)]'
                            : dark
                              ? 'bg-[#05182F]/80 border-white/10 hover:border-[#B7C4FF]/40 hover:bg-[#08203B]'
                              : 'bg-white/90 border-slate-200/90 hover:border-[#1D4ED8]/45 hover:bg-white hover:shadow-[0_6px_16px_-10px_rgba(11,28,48,0.14)]'
                          }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${iconBg} inline-flex items-center justify-center shrink-0 transition-all duration-150`}>
                            <ProjIcon className="text-[16px] sm:text-[18px]" aria-hidden="true" />
                          </span>
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span
                                className={`font-mono text-[10.5px] font-bold shrink-0 ${isSec ? 'text-[#006C4A] dark:text-[#68DBA9]' : 'text-[#1D4ED8] dark:text-[#B7C4FF]'
                                  }`}
                              >
                                0{idx + 1}
                              </span>
                              <span className={`text-[13px] sm:text-sm font-bold truncate ${heading}`}>{proj.title}</span>
                            </div>
                            <span className={`text-[11.5px] sm:text-xs truncate ${subtext}`}>{proj.shortSubtitle}</span>
                          </div>
                        </div>

                        <span
                          className={`w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 transition-all duration-150 ${isActive
                            ? isSec
                              ? dark
                                ? 'bg-[#68DBA9]/15 text-[#68DBA9]'
                                : 'bg-[#ECFDF5] text-[#006C4A]'
                              : dark
                                ? 'bg-[#B7C4FF]/15 text-[#B7C4FF]'
                                : 'bg-[#EFF6FF] text-[#1D4ED8]'
                            : dark
                              ? 'bg-white/[0.05] text-[#94A3B8] group-hover:bg-[#B7C4FF]/15 group-hover:text-[#B7C4FF]'
                              : 'bg-slate-100 text-slate-400 group-hover:bg-[#EFF6FF] group-hover:text-[#1D4ED8]'
                            }`}
                          aria-hidden="true"
                        >
                          <FaArrowRight className={`text-[10px] transition-transform ${isActive ? 'translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SELECTED PROJECT FULL DETAILS */}
            <article className="flex flex-col gap-6 sm:gap-7">
              {/* Balanced Two-Column Project Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] gap-5 sm:gap-6 lg:gap-10 items-start">
                {/* Left: Identity + Description */}
                <div className="flex flex-col gap-3.5 sm:gap-4 min-w-0">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div
                      className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 text-white shadow-lg ${isSecondaryProject
                        ? 'bg-gradient-to-br from-[#006C4A] to-[#10B981] shadow-emerald-700/20'
                        : 'bg-gradient-to-br from-[#0037B0] to-[#3B82F6] shadow-blue-700/20'
                        }`}
                    >
                      <ActiveIcon className="text-[22px] sm:text-[26px]" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <span className={`font-mono text-[10.5px] sm:text-xs font-medium break-words max-w-full ${subtext}`}>
                          {activeProject.code}
                        </span>
                        <span
                          role="status"
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] sm:text-[11px] font-semibold shrink-0 ${isSecondaryProject
                            ? dark
                              ? 'bg-[#0A2E20] text-[#85F8C4]'
                              : 'bg-[#ECFDF5] text-[#047857]'
                            : dark
                              ? 'bg-[#162447] text-[#DCE1FF]'
                              : 'bg-[#EFF6FF] text-[#1D4ED8]'
                            }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${isSecondaryProject ? 'bg-emerald-500' : 'bg-[#1D4ED8] dark:bg-[#B7C4FF]'}`}
                            aria-hidden="true"
                          />
                          {activeProject.status}
                        </span>
                      </div>
                      <h4 className={`text-xl sm:text-2xl lg:text-[28px] leading-tight font-bold tracking-[-0.02em] ${heading}`}>
                        {activeProject.title}
                      </h4>
                    </div>
                  </div>

                  <p className={`text-[13.5px] sm:text-[15px] leading-relaxed max-w-3xl ${subtext}`}>
                    {activeProject.description}
                  </p>

                  {['brn-admin', 'chatbot-channel', 'chatbot-widget'].includes(activeProject.id) && (
                    <button
                      type="button"
                      onClick={() => setPreviewProjectId(activeProject.id)}
                      className={`group mt-0.5 w-full sm:w-fit inline-flex items-center justify-between sm:justify-start gap-3 sm:gap-5 rounded-2xl border p-2.5 sm:pr-3 text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${dark
                        ? 'bg-[#081F3A] border-[#B7C4FF]/25 hover:border-[#B7C4FF]/55 hover:shadow-[0_14px_30px_-14px_rgba(96,165,250,0.28)]'
                        : 'bg-white border-blue-200/85 hover:border-[#1D4ED8]/50 shadow-[0_8px_22px_-12px_rgba(29,78,216,0.22)] hover:shadow-[0_14px_30px_-12px_rgba(29,78,216,0.3)]'
                        }`}
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9] text-white inline-flex items-center justify-center shrink-0 shadow-md shadow-blue-600/25 transition-transform duration-200 group-hover:scale-105">
                          <LuMonitorPlay className="h-[17px] w-[17px] sm:h-[19px] sm:w-[19px]" aria-hidden="true" />
                        </span>
                        <div className="flex flex-col gap-0.5 leading-tight min-w-0">
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <span className={`text-[12.5px] sm:text-[13px] font-bold tracking-[-0.01em] truncate ${heading}`}>
                              Interactive UI Preview
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                          </div>
                          <span className={`text-[10.5px] sm:text-[11px] truncate ${subtext}`}>
                            {activeProject.id === 'brn-admin'
                              ? 'Inspect rebranded NexusOps control plane'
                              : activeProject.id === 'chatbot-channel'
                                ? 'Inspect rebranded PulseDesk AI chat client'
                                : 'Inspect rebranded Velo AI embed widget'}
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-3 sm:px-3.5 py-2 rounded-xl bg-[#1D4ED8] group-hover:bg-[#0037B0] text-white text-[11px] sm:text-[11.5px] font-semibold shrink-0 shadow-sm shadow-blue-700/20 transition-colors">
                        <span>Open</span>
                        <LuArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </div>

                {/* Right: Clean Unboxed Specs Rail (2-col on tablet, stacked rail on desktop) */}
                <aside
                  aria-label="Project architecture and stack"
                  className={`grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-4 pt-4 sm:pt-5 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l ${dark ? 'border-white/[0.08]' : 'border-slate-200/70'
                    }`}
                >
                  <div className="flex flex-col gap-1">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] ${subtext}`}>
                      <FaProjectDiagram
                        className={`text-[11px] ${isSecondaryProject ? 'text-[#006C4A] dark:text-[#68DBA9]' : 'text-[#1D4ED8] dark:text-[#B7C4FF]'}`}
                        aria-hidden="true"
                      />
                      Architecture Pattern
                    </span>
                    <span className={`text-[13px] sm:text-sm font-semibold leading-snug ${heading}`}>
                      {activeProject.architectureNote}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className={`text-[10px] font-bold uppercase tracking-[0.12em] ${subtext}`}>
                      Tech Stack
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`text-[11px] sm:text-xs font-medium px-2.5 py-1 rounded-lg ${dark
                            ? 'bg-white/[0.06] text-[#D3E4FE]'
                            : 'bg-slate-100/90 text-[#1E293B]'
                            }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>

              {/* Key Capabilities Shipped — Clean Borderless Tonal Cards */}
              <div className="flex flex-col gap-3 sm:gap-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${isSecondaryProject ? 'bg-[#006C4A] dark:bg-[#68DBA9]' : 'bg-[#1D4ED8] dark:bg-[#B7C4FF]'
                        }`}
                    />
                    <span className={`text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] ${subtext}`}>
                      Key Capabilities Shipped
                    </span>
                  </div>
                  <span className={`text-[10.5px] sm:text-[11px] font-mono tabular-nums shrink-0 ${subtext}`}>
                    {String(activeProject.capabilities.length).padStart(2, '0')} Core Modules
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 items-stretch">
                  {activeProject.capabilities.map((cap, idx) => (
                    <div
                      key={cap.title}
                      className={`group rounded-2xl p-4 sm:p-5 flex flex-col gap-2 sm:gap-2.5 h-full transition-all duration-200 hover:-translate-y-0.5 ${dark
                        ? 'bg-[#0B203A]/65 hover:bg-[#0D2543] hover:shadow-[0_14px_30px_-16px_rgba(0,0,0,0.65)]'
                        : 'bg-[#F6F8FC] hover:bg-white hover:shadow-[0_14px_30px_-14px_rgba(11,28,48,0.14),0_1px_2px_rgba(11,28,48,0.04)]'
                        }`}
                    >
                      <span
                        className={`w-fit inline-flex items-center justify-center h-6 px-2 rounded-md font-mono text-[11px] font-bold tabular-nums ${isSecondaryProject
                          ? dark
                            ? 'bg-[#0A2E20] text-[#85F8C4]'
                            : 'bg-[#E6FBF1] text-[#006C4A]'
                          : dark
                            ? 'bg-[#162447] text-[#B7C4FF]'
                            : 'bg-[#EBF1FF] text-[#1D4ED8]'
                          }`}
                      >
                        0{idx + 1}
                      </span>

                      <h5 className={`text-[14.5px] sm:text-[15px] font-bold leading-snug tracking-[-0.01em] ${heading}`}>
                        {cap.title}
                      </h5>
                      <p className={`text-[12.5px] sm:text-[13px] leading-relaxed ${subtext}`}>{cap.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer: Clean Unified Pagination Bar (Mobile-friendly full-width buttons) */}
              <footer
                className={`pt-4 sm:pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 ${dark ? 'border-white/[0.08]' : 'border-slate-200/70'
                  }`}
              >
                <div className="flex items-center justify-center sm:justify-start gap-3 min-w-0">
                  <div className="flex items-center gap-1.5" role="group" aria-label="Jump to project">
                    {orderedIds.map((pid, idx) => {
                      const dotActive = idx === currentIndex;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => setActiveProjectId(pid)}
                          aria-label={`Inspect ${company.projects[pid].title}`}
                          className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${dotActive
                            ? isSecondaryProject
                              ? 'w-7 bg-[#006C4A] dark:bg-[#68DBA9]'
                              : 'w-7 bg-[#1D4ED8] dark:bg-[#B7C4FF]'
                            : `w-1.5 ${dark ? 'bg-white/20 hover:bg-white/40' : 'bg-slate-300 hover:bg-slate-400'}`
                            }`}
                        />
                      );
                    })}
                  </div>
                  <span className={`font-mono text-xs tabular-nums shrink-0 ${subtext}`}>
                    {currentIndex + 1} / {orderedIds.length}
                  </span>
                  {currentIndex < orderedIds.length - 1 && (
                    <span className={`hidden sm:inline text-xs truncate ${subtext}`}>
                      · Up next: <strong className={`font-semibold ${heading}`}>{company.projects[orderedIds[currentIndex + 1]].title}</strong>
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    disabled={currentIndex <= 0}
                    onClick={handlePrev}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 ${isSecondaryProject
                      ? 'focus-visible:ring-[#006C4A] dark:focus-visible:ring-[#68DBA9]'
                      : 'focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#B7C4FF]'
                      } ${dark ? 'bg-white/[0.06] text-[#D3E4FE]' : 'bg-slate-100 text-[#0B1C30]'
                      } ${currentIndex <= 0
                        ? 'opacity-40 cursor-not-allowed'
                        : 'cursor-pointer hover:bg-slate-200/80 dark:hover:bg-white/[0.12]'
                      }`}
                  >
                    <FaArrowLeft className="text-[11px]" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  <button
                    type="button"
                    disabled={currentIndex >= orderedIds.length - 1}
                    onClick={handleNext}
                    className={`inline-flex items-center justify-center gap-1.5 px-5 py-2.5 sm:py-2 rounded-xl text-white text-xs sm:text-sm font-semibold shadow-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 ${isSecondaryProject
                      ? 'bg-[#006C4A] hover:bg-[#005137] focus-visible:ring-[#006C4A] dark:bg-[#68DBA9] dark:text-[#002114] dark:hover:bg-[#85F8C4] dark:focus-visible:ring-[#68DBA9]'
                      : 'bg-[#1D4ED8] hover:bg-[#0037B0] focus-visible:ring-[#1D4ED8] dark:bg-[#B7C4FF] dark:text-[#001E6C] dark:hover:bg-[#DCE1FF] dark:focus-visible:ring-[#B7C4FF]'
                      } ${currentIndex >= orderedIds.length - 1 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:-translate-y-0.5'}`}
                  >
                    <span>Next</span>
                    <FaArrowRight className="text-[11px]" aria-hidden="true" />
                  </button>
                </div>
              </footer>
            </article>
          </div>
        </motion.section>

        {/* Features I Shipped in This Role */}
        <div className="pt-8 flex flex-col gap-6 sm:gap-7">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-2.5">
            <h3 className={`text-2xl sm:text-4xl font-bold tracking-[-0.025em] ${heading}`}>
              Features I <span className="text-[#1D4ED8] dark:text-[#B7C4FF]">Shipped</span>
            </h3>

            <p className={`text-xs sm:text-[14.5px] leading-relaxed ${subtext}`}>
              Production modules engineered across BroadChat Admin, Channel, Widget, and AI Agent4 — spanning MCP tools, developer portals, billing, streaming chat, voice, and IAM.
            </p>
          </div>

          {/* Filter Tabs — Cohesive Segmented Pill Bar */}
          <div className="flex justify-center">
            <div
              className={`flex max-w-full overflow-x-auto md:flex-wrap md:overflow-visible md:justify-center items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${dark
                ? 'bg-[#031427]/85 border-white/10'
                : 'bg-[#F1F5F9]/90 border-slate-200/85'
                }`}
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
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 rounded-xl sm:rounded-full px-3.5 sm:px-4 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${isActive
                      ? 'bg-[#1D4ED8] text-white shadow-[0_6px_16px_-6px_rgba(29,78,216,0.45)] dark:bg-[#B7C4FF] dark:text-[#001E6C]'
                      : dark
                        ? 'text-[#C4C5D7] hover:bg-white/[0.08] hover:text-white'
                        : 'text-[#434655] hover:bg-white/80 hover:text-[#0B1C30]'
                      }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums leading-none ${isActive
                        ? 'bg-white/20 text-white dark:bg-[#001E6C]/15 dark:text-[#001E6C]'
                        : dark
                          ? 'bg-white/[0.08] text-[#94A3B8]'
                          : 'bg-slate-200/80 text-slate-600'
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showcase Cards Grid (Stacked Wide-Visual Layout — 4 Columns on xl, Peek Carousel on Mobile) */}
          <div
            ref={featureCarouselRef}
            className="flex overflow-x-auto gap-4 px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-4 lg:gap-5 md:overflow-visible md:px-0 md:pb-0 items-stretch"
          >
            {filteredFeatures.map((feat, featIdx) => {
              const Icon = feat.icon;
              const theme = TAG_THEMES[feat.tone] || TAG_THEMES.indigo;

              return (
                <motion.article
                  key={feat.id}
                  initial={{ opacity: 0.92, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '160px 0px' }}
                  transition={{ duration: 0.38, delay: Math.min(featIdx % 4, 3) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedFeature(feat)}
                  className={`group shrink-0 w-[82%] sm:w-[48%] md:w-auto rounded-2xl border p-3.5 sm:p-4 flex flex-col gap-3.5 transition-all duration-200 hover:-translate-y-1 cursor-pointer ${dark
                    ? 'bg-[#05182F]/95 border-white/[0.08] hover:border-[#B7C4FF]/40 hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.75)]'
                    : 'bg-white border-slate-200/80 shadow-[0_8px_24px_-16px_rgba(11,28,48,0.10)] hover:border-[#1D4ED8]/35 hover:shadow-[0_20px_40px_-18px_rgba(29,78,216,0.2)]'
                    }`}
                >
                  {/* Full-Width Visual Showcase Frame with Bottom-to-Top Second Image Hover Swap */}
                  <div className="relative overflow-hidden rounded-xl">
                    <ShippedFeatureVisual
                      id={feat.id}
                      title={feat.title}
                      dark={dark}
                      hoverSwap
                      className="w-full aspect-[140/94]"
                    />
                  </div>

                  {/* Category Meta Strip + Expand Indicator */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${theme.icon}`}>
                        <Icon className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className={`truncate text-[10px] font-bold uppercase tracking-[0.09em] ${theme.kicker}`}>
                        {feat.tag}
                      </span>
                    </div>

                    <span
                      className={`h-6 w-6 rounded-full inline-flex items-center justify-center shrink-0 transition-all duration-200 ${dark
                        ? 'bg-white/[0.05] text-[#94A3B8] group-hover:bg-[#B7C4FF]/20 group-hover:text-[#B7C4FF]'
                        : 'bg-slate-100 text-slate-400 group-hover:bg-[#EFF6FF] group-hover:text-[#1D4ED8]'
                        }`}
                      aria-hidden="true"
                    >
                      <LuArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Title + Full Uncramped Summary */}
                  <div className="flex flex-col gap-1.5 flex-1">
                    <h4 className={`text-[15.5px] font-bold leading-snug tracking-[-0.015em] ${heading}`}>
                      {feat.title}
                    </h4>
                    <p className={`text-[12.5px] leading-relaxed line-clamp-3 ${subtext}`}>
                      {feat.desc}
                    </p>
                  </div>

                  {/* Bottom Footer: Soft Chips Left + Learn more CTA Right */}
                  <div
                    className={`mt-auto pt-3 border-t flex items-center justify-between gap-2 ${dark ? 'border-white/[0.07]' : 'border-slate-100'
                      }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
                      {feat.chips.slice(0, 2).map((chip) => (
                        <span
                          key={chip}
                          className={`rounded-md px-2 py-0.5 text-[10px] font-medium whitespace-nowrap truncate ${dark
                            ? 'bg-white/[0.06] text-[#C4C5D7]'
                            : 'bg-slate-100 text-[#475569]'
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
                      className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#1D4ED8] dark:text-[#B7C4FF] hover:opacity-80 whitespace-nowrap cursor-pointer"
                    >
                      <span>Details</span>
                      <FaArrowRight className="h-2.5 w-2.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* BroadChat Interactive UI Preview Popup Modal */}
        {previewProjectId && (() => {
          const previewGroup = EXPERIENCE_DATA.hightech.projects;
          const modalProj = previewGroup[previewProjectId] || previewGroup['brn-admin'];
          const ModalProjIcon = modalProj.icon;
          const brandAlias =
            modalProj.id === 'brn-admin'
              ? 'NexusOps Control Plane'
              : modalProj.id === 'chatbot-channel'
                ? 'PulseDesk AI Client'
                : 'Velo AI Widget';

          return (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2 sm:p-5 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="broadchat-preview-modal-title"
              onClick={() => setPreviewProjectId(null)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-5xl max-h-[94dvh] sm:max-h-[92vh] overflow-hidden rounded-2xl sm:rounded-3xl border shadow-2xl flex flex-col ${dark
                  ? 'border-white/10 bg-[#05182F] text-[#D3E4FE]'
                  : 'border-slate-200/90 bg-white text-[#0B1C30]'
                  }`}
              >
                {/* Pinned Modal Header with Intro & App Switcher */}
                <div className={`shrink-0 px-4 sm:px-6 lg:px-7 pt-4 sm:pt-5 pb-3 sm:pb-4 border-b flex flex-col gap-3 sm:gap-4 ${dark ? 'border-white/10' : 'border-slate-200/80'}`}>
                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                      <span className="h-9 w-9 sm:h-11 sm:w-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#0037B0] to-[#3B82F6] text-white inline-flex items-center justify-center shrink-0 shadow-md shadow-blue-700/20">
                        <ModalProjIcon className="text-[18px] sm:text-xl" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <h4
                            id="broadchat-preview-modal-title"
                            className={`text-base sm:text-xl font-bold tracking-tight ${heading}`}
                          >
                            {modalProj.title}
                          </h4>
                          <span
                            className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold ${dark
                              ? 'bg-[#162447] text-[#B7C4FF]'
                              : 'bg-[#EFF6FF] text-[#1D4ED8]'
                              }`}
                          >
                            {brandAlias}
                          </span>
                        </div>
                        <p className={`text-[11.5px] sm:text-[13px] leading-relaxed max-w-3xl line-clamp-2 sm:line-clamp-none ${subtext}`}>
                          {modalProj.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label="Close UI preview"
                      onClick={() => setPreviewProjectId(null)}
                      className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full inline-flex items-center justify-center shrink-0 border transition-colors cursor-pointer ${dark
                        ? 'border-white/10 bg-white/[0.05] text-[#D3E4FE] hover:bg-white/[0.12]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                    >
                      <FaTimes className="text-xs sm:text-sm" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Scrollable Full-Size Preview Canvas (Prevents Vertical Squishing / Clipping) */}
                <div className={`flex-1 min-h-0 overflow-y-auto p-3 sm:p-5 lg:p-6 ${dark ? 'bg-[#031224]/60' : 'bg-[#F4F7FC]/75'}`}>
                  <div className="w-full shrink-0">
                    <BroadChatPreview projectId={modalProj.id} dark={dark} />
                  </div>
                </div>

                {/* Pinned Modal Footer */}
                <div className={`shrink-0 px-4 sm:px-6 lg:px-7 py-3 sm:py-3.5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 ${dark ? 'border-white/10 bg-[#05182F]' : 'border-slate-200/80 bg-white'}`}>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {modalProj.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-lg px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10.5px] sm:text-[11px] font-medium ${dark
                          ? 'bg-white/[0.06] text-[#D3E4FE]'
                          : 'bg-slate-100 text-[#1E293B]'
                          }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreviewProjectId(null)}
                    className="w-full sm:w-auto rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] px-5 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Interactive Feature Detail Modal — Balanced 2-Column Case-Study Popup */}
        {selectedFeature && (() => {
          const ModalIcon = selectedFeature.icon;
          const modalTheme = TAG_THEMES[selectedFeature.tone] || TAG_THEMES.indigo;
          const hasAltView = Boolean(
            FEATURE_HOVER_IMAGE_PATHS[selectedFeature.id] ||
            FEATURE_HOVER_SVG_IDS.has(selectedFeature.id)
          );

          return (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2.5 sm:p-5 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="shipped-feature-modal-title"
              onClick={() => setSelectedFeature(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-4xl max-h-[93dvh] sm:max-h-[90vh] overflow-hidden rounded-2xl sm:rounded-3xl border shadow-2xl flex flex-col ${dark
                  ? 'border-white/10 bg-[#05182F] text-[#D3E4FE]'
                  : 'border-slate-200/90 bg-white text-[#0B1C30]'
                  }`}
              >
                {/* Pinned Header */}
                <div className={`shrink-0 px-4 sm:px-6 lg:px-7 py-4 border-b flex items-start justify-between gap-3 ${dark ? 'border-white/10' : 'border-slate-200/80'}`}>
                  <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                    <span className={`grid h-10 w-10 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl sm:rounded-2xl ${modalTheme.icon}`}>
                      <ModalIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${modalTheme.pill}`}>
                          {selectedFeature.tag}
                        </span>
                        <span className={`text-[11px] font-mono truncate ${subtext}`}>
                          {selectedFeature.appScope}
                        </span>
                      </div>
                      <h4 id="shipped-feature-modal-title" className={`text-lg sm:text-xl font-bold tracking-tight ${heading}`}>
                        {selectedFeature.title}
                      </h4>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedFeature(null)}
                    aria-label="Close module details"
                    className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full inline-flex shrink-0 items-center justify-center border transition-colors cursor-pointer ${dark
                      ? 'border-white/10 bg-white/[0.05] text-[#D3E4FE] hover:bg-white/[0.12]'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                  >
                    <FaTimes className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Scrollable 2-Column Body (Full Uncropped Image Left | Copy & Highlights Right) */}
                <div className={`flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 lg:p-7 ${dark ? 'bg-[#031224]/55' : 'bg-[#F8FAFC]'}`}>
                  <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-5 lg:gap-7 items-start">
                    {/* Left: Full Uncropped Visual Frame + Primary/Alt Toggle */}
                    <div className="flex flex-col gap-3">
                      <div
                        className={`rounded-2xl border p-2.5 sm:p-3 ${dark
                          ? 'border-white/10 bg-[#05182F]'
                          : 'border-slate-200/85 bg-white shadow-[0_12px_30px_-18px_rgba(11,28,48,0.16)]'
                          }`}
                      >
                        <ShippedFeatureVisual
                          id={selectedFeature.id}
                          title={selectedFeature.title}
                          dark={dark}
                          fit="contain"
                          useHoverImage={hasAltView && modalAltView}
                          className="w-full aspect-[140/106] rounded-xl overflow-hidden"
                        />
                      </div>

                      {hasAltView && (
                        <div className="flex items-center justify-between gap-2 px-1">
                          <span className={`text-[11px] font-medium ${subtext}`}>
                            {modalAltView ? 'Showing alternate view' : 'Showing primary view'}
                          </span>
                          <div
                            className={`inline-flex items-center gap-1 p-1 rounded-xl border ${dark ? 'bg-[#05182F] border-white/10' : 'bg-white border-slate-200/85'
                              }`}
                          >
                            <button
                              type="button"
                              onClick={() => setModalAltView(false)}
                              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-semibold transition-colors cursor-pointer ${!modalAltView
                                ? 'bg-[#1D4ED8] text-white'
                                : dark
                                  ? 'text-slate-400 hover:text-white'
                                  : 'text-slate-600 hover:text-[#0B1C30]'
                                }`}
                            >
                              Primary
                            </button>
                            <button
                              type="button"
                              onClick={() => setModalAltView(true)}
                              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-semibold transition-colors cursor-pointer ${modalAltView
                                ? 'bg-[#1D4ED8] text-white'
                                : dark
                                  ? 'text-slate-400 hover:text-white'
                                  : 'text-slate-600 hover:text-[#0B1C30]'
                                }`}
                            >
                              Alt View
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right: Summary & Structured Highlights */}
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <span className={`text-[10.5px] font-bold uppercase tracking-[0.12em] ${subtext}`}>
                          Module Overview
                        </span>
                        <p className={`text-[13px] sm:text-[14.5px] leading-relaxed ${heading}`}>
                          {selectedFeature.desc}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <span className={`text-[10.5px] font-bold uppercase tracking-[0.12em] ${subtext}`}>
                          Key Engineering Highlights
                        </span>
                        <ul className="grid grid-cols-1 gap-2">
                          {selectedFeature.highlights.map((item) => (
                            <li
                              key={item}
                              className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed ${dark
                                ? 'bg-[#05182F]/95 border-white/[0.08]'
                                : 'bg-white border-slate-200/80 shadow-[0_2px_8px_-6px_rgba(11,28,48,0.08)]'
                                }`}
                            >
                              <span className="mt-0.5 h-5 w-5 rounded-full bg-emerald-500/15 text-emerald-500 inline-flex items-center justify-center shrink-0">
                                <FaCheckCircle className="h-3 w-3" aria-hidden="true" />
                              </span>
                              <span className={subtext}>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pinned Footer */}
                <div className={`shrink-0 px-4 sm:px-6 lg:px-7 py-3 sm:py-3.5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 ${dark ? 'border-white/10 bg-[#05182F]' : 'border-slate-200/80 bg-white'}`}>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {selectedFeature.chips.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-lg px-2.5 py-1 text-[10.5px] sm:text-[11px] font-medium ${dark
                          ? 'bg-white/[0.06] text-[#D3E4FE]'
                          : 'bg-slate-100 text-[#334155]'
                          }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedFeature(null)}
                    className="w-full sm:w-auto rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] px-6 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
