import { useEffect, useRef, useState } from 'react';
import {
  FaArrowLeft,
  FaArrowRight,
  FaBell,
  FaBolt,
  FaBook,
  FaBuilding,
  FaChartBar,
  FaCode,
  FaComments,
  FaCommentDots,
  FaCreditCard,
  FaHeadset,
  FaKey,
  FaLayerGroup,
  FaMicrophone,
  FaMoon,
  FaNetworkWired,
  FaPlug,
  FaRobot,
  FaServer,
  FaShieldAlt,
  FaSitemap,
  FaUserTie,
  FaWpforms,
} from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const CORE_STACK = ['React', 'Next.js', 'TypeScript', 'WebSocket', 'Redux', 'Tailwind'];

const PROJECTS = [
  {
    id: 'admin',
    title: 'BRN Admin Panel',
    repo: 'BRN_Admin_Panel_UI Ã‚Â· Control plane',
    badge: 'Connected',
    isSeparate: false,
    icon: FaServer,
    summary:
      'Ops console I worked on for agents, KB, MCP marketplace, workflow studio, notifications, billing, developer portal, and HITL live agents.',
    protocol: 'Shared Admin Ã¢â€ â€ Channel / Widget Loop',
    caps: [
      { name: 'Workflow Studio', desc: 'Visual stages, HITL/KB/LLM tools, version history, publish & rollback.' },
      { name: 'MCP Integrations', desc: 'Per-agent MCP servers, OAuth / Bearer / JWT, marketplace & tools wizard.' },
      { name: 'Knowledge Base', desc: 'Upload, crawl, train-now with live progress, agent assignment & retries.' },
      { name: 'Developer Portal & Billing', desc: 'API keys, webhooks, PAYG vs Custom plans, invoices & usage metering.' },
    ],
  },
  {
    id: 'channel',
    title: 'BRN Chatbot Channel',
    repo: 'BRN_Chatbot_Channel_UI Ã‚Â· Full-page chat',
    badge: 'Connected',
    isSeparate: false,
    icon: FaComments,
    summary:
      'Full-page channel chat I built for sessions, streaming responses, rich payloads, elicitation, voice, dark mode, and live-agent handoff.',
    protocol: 'WebSocket Stream + Channel API',
    caps: [
      { name: 'Streaming Responses', desc: 'Chunked WebSocket replies with smooth typewriter playback & markdown.' },
      { name: 'Rich Payloads', desc: 'Carousels, cards, tables, interactive list pickers & action buttons.' },
      { name: 'Voice & Elicitation', desc: 'STT input, streaming TTS voice mode & RJSF structured tool forms.' },
      { name: 'Live Agent / HITL', desc: 'Seamless AI-to-human handoff offer, session history & dark/light/system theme.' },
    ],
  },
  {
    id: 'widget',
    title: 'BRN Chatbot Widget',
    repo: 'BRN_Chatbot_Widget_UI Ã‚Â· Embeddable widget',
    badge: 'Connected',
    isSeparate: false,
    icon: FaCommentDots,
    summary:
      'Embeddable widget driven by Admin channelToken Ã¢â‚¬â€ same chat protocol as Channel for stream, payloads, HITL, voice, and branding.',
    protocol: 'Admin channelToken + Embed Bundle',
    caps: [
      { name: 'Zero-Friction Embed', desc: 'Drop-in script & channelToken config for third-party host sites.' },
      { name: 'Dynamic Brand Theming', desc: 'Custom colors, launcher icon, light/dark modes & host isolation.' },
      { name: 'Full Protocol Parity', desc: 'Same WebSocket stream, rich payloads, voice & HITL as full-page Channel.' },
      { name: 'Responsive Drawer UI', desc: 'Adapts cleanly from compact desktop popover to mobile full-screen.' },
    ],
  },
  {
    id: 'ats',
    title: 'AI Agent4 Frontend',
    repo: 'AI_AGENT4_UI_FrontEnd Ã‚Â· ATS product',
    badge: 'Separate',
    isSeparate: true,
    icon: FaUserTie,
    summary:
      'Separate recruiting / ATS product under the same company Ã¢â‚¬â€ not wired into the BroadChat admin Ã¢â€ â€ chat loop.',
    protocol: 'Independent Recruiting / ATS Stack',
    caps: [
      { name: 'Candidate Pipelines', desc: 'Applicant tracking stages, resume parsing & AI-assisted screening.' },
      { name: 'Auth & Multi-Tenant IAM', desc: 'Companies, RBAC roles, OTP authentication & API key scopes.' },
      { name: 'Recruiter Dashboards', desc: 'Pipeline metrics, interview scheduling & evaluation workflows.' },
      { name: 'Modern React Architecture', desc: 'Built cleanly with Next.js, TypeScript, Redux & Tailwind CSS.' },
    ],
  },
];

const DOMAIN_TABS = [
  { id: 'all', label: 'All Modules (16)' },
  { id: 'ai', label: 'Agent4 & AI' },
  { id: 'channel', label: 'Channel & Widget' },
  { id: 'platform', label: 'Admin & Billing' },
  { id: 'developer', label: 'Developer & IAM' },
];

const FEATURE_COLORS = [
  'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300',
  'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300',
  'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
  'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
  'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300',
  'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300',
  'bg-teal-50 text-teal-600 dark:bg-teal-500/15 dark:text-teal-300',
  'bg-fuchsia-50 text-fuchsia-600 dark:bg-fuchsia-500/15 dark:text-fuchsia-300',
];

const FEATURES = [
  { title: 'MCP Integrations', tag: 'Agent4', footer: 'OAuth / JWT Ã‚Â· Tools Wizard', domains: ['ai'], icon: FaNetworkWired, desc: 'Per-agent MCP servers, OAuth / Bearer / JWT, marketplace & tools wizard.' },
  { title: 'MCP Notifications', tag: 'Channel', footer: 'WhatsApp Ã‚Â· Email Ã‚Â· In-App', domains: ['ai', 'channel'], icon: FaBell, desc: 'Templates, in-app / WhatsApp / email delivery, HITL routing & live updates.' },
  { title: 'Developer Portal', tag: 'Portal', footer: 'API Keys Ã‚Â· Webhooks Ã‚Â· Docs', domains: ['developer'], icon: FaKey, desc: 'API keys, usage, webhooks, scopes, interactive API & workflow docs.' },
  { title: 'Billing Types', tag: 'Admin', footer: 'PAYG Ã‚Â· Custom Ã‚Â· Invoices', domains: ['platform'], icon: FaCreditCard, desc: 'PAYG vs Custom plans, addons, invoices, payment methods & usage.' },
  { title: 'Dark Mode', tag: 'Widget + App', footer: 'Light / Dark Ã‚Â· Branding', domains: ['channel', 'platform'], icon: FaMoon, desc: 'App-wide dark mode plus channel light / dark / system & widget branding.' },
  { title: 'Streaming Responses', tag: 'Real-Time', footer: 'WebSockets Ã‚Â· Markdown', domains: ['ai', 'channel'], icon: FaCommentDots, desc: 'Chunked WebSocket replies with typewriter playback & markdown.' },
  { title: 'Knowledge Base', tag: 'Agent4', footer: 'Crawl Ã‚Â· Train-Now Ã‚Â· Retries', domains: ['ai', 'platform'], icon: FaBook, desc: 'Upload, crawl, train-now with live progress, assign agents & retries.' },
  { title: 'Live Agent / HITL', tag: 'HITL', footer: 'Handoff Ã‚Â· Operator Inbox', domains: ['channel', 'platform'], icon: FaHeadset, desc: 'Handoff offer, operator console, transfer, resolve & history.' },
  { title: 'Agent Opening', tag: 'Agent4', footer: 'Multi-Step Ã‚Â· Activation', domains: ['ai'], icon: FaRobot, desc: 'Multi-step create, configure, train, KB attach & channel activation.' },
  { title: 'Workflow Studio', tag: 'Studio', footer: 'Visual Canvas Ã‚Â· Rollback', domains: ['ai'], icon: FaSitemap, desc: 'Visual stages, HITL/KB/LLM tools, versions, publish & rollback.' },
  { title: 'Rich Payloads', tag: 'Channel + Widget', footer: 'Carousel Ã‚Â· Cards Ã‚Â· Tables', domains: ['channel'], icon: FaLayerGroup, desc: 'Carousel, cards, table, list picker & buttons on Channel + Widget.' },
  { title: 'Voice Chat', tag: 'Voice', footer: 'STT Input Ã‚Â· Streaming TTS', domains: ['ai', 'channel'], icon: FaMicrophone, desc: 'STT input and full AI voice mode with streaming TTS.' },
  { title: 'Elicitation Forms', tag: 'Schema UI', footer: 'RJSF Ã‚Â· JSON Schema', domains: ['developer', 'ai'], icon: FaWpforms, desc: 'RJSF schema forms + AI free-test for structured tool inputs.' },
  { title: 'Channels & Embed', tag: 'Channel', footer: 'Embed Script Ã‚Â· Token', domains: ['channel'], icon: FaPlug, desc: 'Channel CRUD, branding, embed code & channelToken config.' },
  { title: 'Auth & IAM', tag: 'Security', footer: 'RBAC Ã‚Â· OTP Ã‚Â· Scopes', domains: ['developer', 'platform'], icon: FaShieldAlt, desc: 'Companies, roles, OTP auth, sandbox gates & API key scopes.' },
  { title: 'Analytics', tag: 'Admin', footer: 'Token Cost Ã‚Â· Logs Ã‚Â· ROI', domains: ['platform'], icon: FaChartBar, desc: 'Sessions, devices, feedback, credit/token cost, logs & ROI.' },
];

export default function Experience() {
  const [selectedRole, setSelectedRole] = useState('hightech');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [activeDomain, setActiveDomain] = useState('all');
  const featureCarouselRef = useRef(null);
  const { dark } = useTheme();

  useEffect(() => {
    const el = featureCarouselRef.current;
    if (!el) return undefined;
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
      if (!paused && window.innerWidth < 1024) {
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
  }, [activeDomain]);

  const internshipProjects = [
    {
      id: 'pk-ui',
      title: 'MediBook â€” Doctor & Prescription App',
      repo: 'Frontend Developer Intern Ã‚Â· E-Commerce UI',
      badge: 'Internship',
      isSeparate: true,
      icon: FaLayerGroup,
      summary:
        'Built the responsive doctor appointment booking and digital prescription management frontend during my Frontend Developer Internship at Patilkaki Software Company.',
      protocol: 'React + Tailwind CSS + REST APIs',
      caps: [
        { name: 'Responsive Product UI', desc: 'Mobile-first product cards, detail pages, and image galleries.' },
        { name: 'Cart & Checkout Flow', desc: 'Interactive cart drawer, quantity controls, and order summary.' },
        { name: 'Reusable Components', desc: 'Modular buttons, modals, and form inputs with clean validation.' },
        { name: 'Performance & Polish', desc: 'Optimized assets, smooth transitions, and cross-browser testing.' },
      ],
    },
  ];

  const displayedProjects = selectedRole === 'hightech' ? PROJECTS : internshipProjects;
  const safeIdx = currentIdx % displayedProjects.length;
  const active = displayedProjects[safeIdx];
  const ActiveIcon = active.icon;

  const sectionBg = dark ? 'bg-[#0B0F1A] text-slate-100' : 'bg-[#FAF8FF] text-[#1A1B23]';
  const cardBg = dark ? 'bg-[#121828] border-white/10' : 'bg-white border-[#C4C5D7]';
  const innerCardBg = dark ? 'bg-[#0E1422] border-white/10' : 'bg-[#F3F2FE] border-[#C4C5D7]';
  const subtext = dark ? 'text-slate-400' : 'text-[#434655]';
  const heading = dark ? 'text-white' : 'text-[#1A1B23]';

  const filteredFeatures =
    activeDomain === 'all' ? FEATURES : FEATURES.filter((f) => f.domains.includes(activeDomain));

  return (
    <section id="experience" className={`py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${sectionBg}`}>
      <div className="mx-auto w-full max-w-7xl flex flex-col gap-8">
        {/* Section Intro Header */}
        <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${dark ? 'bg-sky-500/10 border-sky-400/25 text-sky-300' : 'bg-[#EFEFFF] border-[#C4C5D7] text-[#0037B0]'
              }`}
          >
            Career Journey
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${heading}`}>
            Work <span className="text-[#0037B0] dark:text-sky-400">Experience</span>
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${subtext}`}>
            Select a role below to explore the system architecture, connected products, and production features I shipped.
          </p>
        </div>

        {/* Alternating Role Timeline (2 Roles) */}
        <div className="relative py-2">
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
            style={{
              background: dark
                ? 'linear-gradient(to bottom, #9B59FF, #00D4FF, #10B981)'
                : 'linear-gradient(to bottom, #7C3AED, #0284C7, #047857)',
            }}
          />

          <div className="flex flex-col gap-8">
            {/* Role 1 (Right): HighTech Info System */}
            <div className="relative flex flex-col md:flex-row md:justify-end pl-10 md:pl-0">
              <div
                className={`flex absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full border-2 items-center justify-center z-10 ${dark ? 'bg-[#0B0F1A] border-sky-400 text-sky-400' : 'bg-white border-[#0037B0] text-[#0037B0]'
                  }`}
              >
                <FaBuilding className="text-sm" />
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole('hightech');
                  setCurrentIdx(0);
                }}
                className={`w-full md:w-[46%] rounded-2xl border p-6 text-left transition-all cursor-pointer focus:outline-none ${selectedRole === 'hightech'
                  ? dark
                    ? 'border-2 border-sky-400 bg-[#121828] shadow-[0_10px_30px_rgba(56,189,248,0.14)]'
                    : 'border-2 border-[#0037B0] bg-white shadow-[0_10px_30px_rgba(0,55,176,0.12)]'
                  : `${cardBg} shadow-sm hover:border-[#0037B0]/50`
                  }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${dark ? 'bg-sky-500/15 text-sky-300' : 'bg-[#EFEFFF] text-[#0037B0]'
                      }`}
                  >
                    2024 â€“ Present
                  </span>
                  <span className={`text-xs font-bold ${dark ? 'text-sky-400' : 'text-[#0037B0]'}`}>
                    HighTech Info System
                  </span>
                </div>
                <h2 className={`text-xl font-bold tracking-tight mb-1.5 ${heading}`}>Frontend Engineer</h2>
                <p className={`text-xs sm:text-sm leading-relaxed mb-3 ${subtext}`}>
                  Architecting the BroadChat AI platform across Admin, Channel, and Widget frontends, plus AI Agent4 as an independent ATS product.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${dark ? 'border-white/15 bg-white/5 text-slate-200' : 'border-[#C4C5D7] bg-[#FAF8FF] text-[#1A1B23]'
                        }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            </div>

            {/* Role 2 (Left): Patilkaki Software Company */}
            <div className="relative flex flex-col md:flex-row md:justify-start pl-10 md:pl-0">
              <div
                className={`flex absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full border-2 items-center justify-center z-10 ${dark ? 'bg-[#0B0F1A] border-emerald-400 text-emerald-400' : 'bg-white border-[#047857] text-[#047857]'
                  }`}
              >
                <FaCode className="text-sm" />
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole('patilkaki');
                  setCurrentIdx(0);
                }}
                className={`w-full md:w-[46%] rounded-2xl border p-6 text-left transition-all cursor-pointer focus:outline-none ${selectedRole === 'patilkaki'
                  ? dark
                    ? 'border-2 border-emerald-400 bg-[#121828] shadow-[0_10px_30px_rgba(16,185,129,0.14)]'
                    : 'border-2 border-[#047857] bg-white shadow-[0_10px_30px_rgba(4,120,87,0.12)]'
                  : `${cardBg} shadow-sm hover:border-[#047857]/50`
                  }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${dark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-[#ECFDF5] text-[#065F46]'
                      }`}
                  >
                    Internship
                  </span>
                  <span className={`text-xs font-bold ${dark ? 'text-emerald-400' : 'text-[#047857]'}`}>
                    Patilkaki Software Company
                  </span>
                </div>
                <h2 className={`text-xl font-bold tracking-tight mb-1.5 ${heading}`}>Frontend Developer Intern</h2>
                <p className={`text-xs sm:text-sm leading-relaxed mb-3 ${subtext}`}>
                  Built responsive React &amp; Tailwind UI components, interactive product flows, and REST API integrations.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['React', 'JavaScript', 'Tailwind CSS', 'REST API'].map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${dark ? 'border-white/15 bg-white/5 text-slate-200' : 'border-[#C4C5D7] bg-[#FAF8FF] text-[#1A1B23]'
                        }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Architecture Map (Left 5 cols) + Interactive Project Stage (Right 7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive System Topology */}
          <aside
            className={`lg:col-span-5 rounded-2xl border p-6 flex flex-col gap-5 shadow-sm ${cardBg}`}
            aria-label="Product ecosystem topology"
          >
            <div className={`flex items-center justify-between border-b pb-4 ${dark ? 'border-white/10' : 'border-[#C4C5D7]'}`}>
              <div>
                <h3 className={`text-base font-bold ${heading}`}>System Architecture</h3>
                <p className={`text-xs ${subtext}`}>Select any app node to inspect my work</p>
              </div>
              <span className={`text-xs font-semibold ${dark ? 'text-sky-400' : 'text-[#0037B0]'}`}>
                {selectedRole === 'hightech' ? '4 Apps' : '1 App'}
              </span>
            </div>

            {selectedRole === 'hightech' ? (
              <>
                {/* Connected BroadChat Loop Group */}
                <div className={`rounded-xl border p-4 flex flex-col gap-3.5 ${innerCardBg}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-sky-400' : 'text-[#0037B0]'}`}>
                      BroadChat Connected Loop
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${dark ? 'bg-indigo-500/20 text-indigo-300' : 'bg-[#EFEFFF] text-[#1D2C63]'
                        }`}
                    >
                      3 Apps
                    </span>
                  </div>

                  {/* Node 0: Admin Panel */}
                  <button
                    type="button"
                    onClick={() => setCurrentIdx(0)}
                    className={`w-full rounded-xl p-3.5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${currentIdx === 0
                      ? dark
                        ? 'border-2 border-sky-400 bg-[#151E32]'
                        : 'border-2 border-[#0037B0] bg-white'
                      : dark
                        ? 'border border-white/10 bg-[#121828] hover:border-sky-400/50'
                        : 'border border-[#C4C5D7] bg-white hover:border-[#0037B0]'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0037B0] text-white">
                        <FaServer className="text-sm" />
                      </span>
                      <div>
                        <div className={`text-sm font-bold ${heading}`}>BRN Admin Panel</div>
                        <div className={`text-xs ${subtext}`}>Control Plane Ã‚Â· Ops &amp; Studio</div>
                      </div>
                    </div>
                    <FaArrowRight className={`text-xs ${currentIdx === 0 ? 'text-[#0037B0] dark:text-sky-400' : subtext}`} />
                  </button>

                  {/* Protocol Connector */}
                  <div className="flex items-center justify-center gap-2 py-0.5" aria-hidden="true">
                    <span className={`h-px flex-1 ${dark ? 'bg-white/15' : 'bg-[#C4C5D7]'}`} />
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${dark ? 'border-white/15 bg-[#121828] text-slate-300' : 'border-[#C4C5D7] bg-white text-[#434655]'
                        }`}
                    >
                      channelToken Ã‚Â· WebSocket
                    </span>
                    <span className={`h-px flex-1 ${dark ? 'bg-white/15' : 'bg-[#C4C5D7]'}`} />
                  </div>

                  {/* Nodes 1 & 2: Channel + Widget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[1, 2].map((idx) => {
                      const item = PROJECTS[idx];
                      const Icon = item.icon;
                      const isActive = currentIdx === idx;
                      const filteredFeatures =
                        activeDomain === 'all' ? FEATURES : FEATURES.filter((f) => f.domains.includes(activeDomain));

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCurrentIdx(idx)}
                          className={`rounded-xl p-3 flex flex-col gap-1.5 text-left transition-all cursor-pointer ${isActive
                            ? dark
                              ? 'border-2 border-sky-400 bg-[#151E32]'
                              : 'border-2 border-[#0037B0] bg-white'
                            : dark
                              ? 'border border-white/10 bg-[#121828] hover:border-sky-400/50'
                              : 'border border-[#C4C5D7] bg-white hover:border-[#0037B0]'
                            }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`flex h-7 w-7 items-center justify-center rounded-lg ${dark ? 'bg-indigo-500/20 text-indigo-300' : 'bg-[#EFEFFF] text-[#1D2C63]'
                                }`}
                            >
                              <Icon className="text-xs" />
                            </span>
                            <span className={`text-[11px] font-medium ${subtext}`}>
                              {idx === 1 ? 'Full-Page' : 'Embed'}
                            </span>
                          </div>
                          <div className={`text-sm font-semibold ${heading}`}>
                            {idx === 1 ? 'Chatbot Channel' : 'Chatbot Widget'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Separate Product Group */}
                <div className={`rounded-xl border p-4 flex flex-col gap-2.5 mt-auto ${dark ? 'border-white/10 bg-[#0E1422]' : 'border-[#C4C5D7] bg-[#FAF8FF]'}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-emerald-300' : 'text-[#065F46]'}`}>
                      Independent Product
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${dark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-[#ECFDF5] text-[#065F46]'
                        }`}
                    >
                      Separate Ãƒâ€”1
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCurrentIdx(3)}
                    className={`w-full rounded-xl p-3.5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${currentIdx === 3
                      ? dark
                        ? 'border-2 border-emerald-400 bg-[#151E32]'
                        : 'border-2 border-[#047857] bg-white'
                      : dark
                        ? 'border border-white/10 bg-[#121828] hover:border-emerald-400/50'
                        : 'border border-[#C4C5D7] bg-white hover:border-[#047857]'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${dark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-[#ECFDF5] text-[#065F46]'
                          }`}
                      >
                        <FaUserTie className="text-sm" />
                      </span>
                      <div>
                        <div className={`text-sm font-bold ${heading}`}>AI Agent4 Frontend</div>
                        <div className={`text-xs ${subtext}`}>Recruiting / ATS Platform</div>
                      </div>
                    </div>
                    <FaArrowRight className={`text-xs ${currentIdx === 3 ? 'text-emerald-500' : subtext}`} />
                  </button>
                </div>
              </>
            ) : (
              <div className={`rounded-xl border p-4 flex flex-col gap-3 ${dark ? 'border-white/10 bg-[#0E1422]' : 'border-[#C4C5D7] bg-[#FAF8FF]'}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-emerald-300' : 'text-[#065F46]'}`}>
                    Patilkaki Software Company
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${dark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-[#ECFDF5] text-[#065F46]'
                      }`}
                  >
                    1 App
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentIdx(0)}
                  className={`w-full rounded-xl p-3.5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${dark
                    ? 'border-2 border-emerald-400 bg-[#151E32]'
                    : 'border-2 border-[#047857] bg-white'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${dark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-[#ECFDF5] text-[#065F46]'
                        }`}
                    >
                      <FaLayerGroup className="text-sm" />
                    </span>
                    <div>
                      <div className={`text-sm font-bold ${heading}`}>MediBook â€” Doctor &amp; Prescription App</div>
                      <div className={`text-xs ${subtext}`}>Healthcare &amp; Telemedicine UI</div>
                    </div>
                  </div>
                  <FaArrowRight className="text-xs text-emerald-500" />
                </button>

                <div className={`mt-2 pt-3 border-t grid grid-cols-2 gap-2 text-xs ${dark ? 'border-white/10' : 'border-[#C4C5D7]'}`}>
                  <div className={`rounded-lg p-2.5 ${dark ? 'bg-[#121828]' : 'bg-white border border-[#C4C5D7]'}`}>
                    <div className={`text-[10px] uppercase font-bold ${subtext}`}>Role</div>
                    <div className={`font-semibold mt-0.5 ${heading}`}>Frontend Intern</div>
                  </div>
                  <div className={`rounded-lg p-2.5 ${dark ? 'bg-[#121828]' : 'bg-white border border-[#C4C5D7]'}`}>
                    <div className={`text-[10px] uppercase font-bold ${subtext}`}>Primary Stack</div>
                    <div className={`font-semibold mt-0.5 ${heading}`}>React Â· Tailwind</div>
                  </div>
                </div>
              </div>
            )}
          </aside>

          {/* Right: Active Project Deep-Dive Stage */}
          <div
            className={`lg:col-span-7 rounded-2xl border p-6 lg:p-8 flex flex-col justify-between gap-6 shadow-sm ${cardBg}`}
            aria-label="Selected project details"
          >
            <div className="flex flex-col gap-6">
              {/* Project Header */}
              <div className={`flex flex-wrap items-start justify-between gap-4 border-b pb-4 ${dark ? 'border-white/10' : 'border-[#C4C5D7]'}`}>
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white ${active.isSeparate ? 'bg-[#047857]' : 'bg-[#0037B0]'
                      }`}
                  >
                    <ActiveIcon className="text-xl" />
                  </span>
                  <div>
                    <div className={`text-xs font-medium ${subtext}`}>{active.repo}</div>
                    <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${heading}`}>{active.title}</h3>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold ${active.isSeparate
                    ? dark
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-[#ECFDF5] text-[#065F46]'
                    : dark
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'bg-[#EFEFFF] text-[#1D2C63]'
                    }`}
                >
                  {active.badge}
                </span>
              </div>

              <p className={`text-base leading-relaxed ${subtext}`}>{active.summary}</p>

              {/* Capabilities Bento Grid */}
              <div className="flex flex-col gap-3">
                <div className={`text-xs font-bold uppercase tracking-wider ${heading}`}>
                  Key Capabilities Shipped
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
                  {active.caps.map((cap) => (
                    <div
                      key={cap.name}
                      className={`rounded-xl border p-4 flex flex-col gap-1.5 h-full ${dark ? 'border-white/10 bg-[#0E1422]' : 'border-[#C4C5D7] bg-[#FAF8FF]'
                        }`}
                    >
                      <div className={`text-sm font-bold ${heading}`}>{cap.name}</div>
                      <p className={`text-xs leading-relaxed ${subtext}`}>{cap.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Protocol & Quick Switcher */}
            <div className={`border-t pt-4 flex flex-wrap items-center justify-between gap-4 ${dark ? 'border-white/10' : 'border-[#C4C5D7]'}`}>
              <div className="flex items-center gap-2 text-xs">
                <span className={subtext}>Architecture:</span>
                <span className={`font-semibold ${heading}`}>{active.protocol}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${dark
                    ? 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                    : 'border-[#C4C5D7] bg-white text-[#1A1B23] hover:bg-[#F3F2FE]'
                    }`}
                >
                  <FaArrowLeft className="text-[11px]" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => (i + 1) % PROJECTS.length)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0037B0] hover:bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer transition-colors"
                >
                  <span>Next</span>
                  <FaArrowRight className="text-[11px]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Features I Shipped in This Role */}
        <div className="pt-8 flex flex-col gap-6">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                dark ? 'bg-sky-500/10 border-sky-400/25 text-sky-300' : 'bg-[#EFEFFF] border-[#C4C5D7] text-[#0037B0]'
              }`}
            >
              Production Engineering
            </span>
            <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${heading}`}>
              Features I <span className="text-[#0037B0] dark:text-sky-400">Shipped</span>
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed ${subtext}`}>
              Across Admin, Channel, Widget, and Agent4: MCP, developer portal, billing, dark mode, knowledge base, live agent handoff, voice, and analytics.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden items-center lg:justify-center gap-2 pb-1"
            role="group"
            aria-label="Filter features by domain"
          >
            {DOMAIN_TABS.map((tab) => {
              const isActive = activeDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDomain(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus:outline-none ${isActive
                    ? 'bg-[#0037B0] text-white'
                    : dark
                      ? 'border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                      : 'border border-[#C4C5D7] bg-white text-[#434655] hover:bg-[#F3F2FE]'
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          {/* 4-Column Feature Cards Grid (Continuous Peek Carousel on Mobile) */}
          <div
            ref={featureCarouselRef}
            className="flex overflow-x-auto gap-3.5 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0 items-stretch"
          >
            {filteredFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              const iconColor = FEATURE_COLORS[idx % FEATURE_COLORS.length];
              const filteredFeatures =
                activeDomain === 'all' ? FEATURES : FEATURES.filter((f) => f.domains.includes(activeDomain));

              return (
                <article
                  key={feat.title}
                  className={`shrink-0 w-[68%] sm:w-[44%] lg:w-auto min-h-[150px] rounded-[12px] border p-4 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm transition hover:-translate-y-0.5 ${
                    dark
                      ? 'border-white/10 bg-[#121828] hover:border-[#9b91ef]'
                      : 'border-slate-200/90 bg-white hover:border-[#9b91ef]'
                  }`}
                >
                  <span className={`grid h-10 w-10 place-items-center rounded-[10px] ${iconColor}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className={`text-xs sm:text-sm font-bold leading-snug ${heading}`}>{feat.title}</h4>
                  <p className={`text-[11px] leading-relaxed line-clamp-2 ${subtext}`}>{feat.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

