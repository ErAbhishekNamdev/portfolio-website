import { motion } from 'framer-motion';
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  Bell,
  Calendar,
  Code2,
  Compass,
  CreditCard,
  Download,
  FileCheck2,
  Globe,
  GripVertical,
  KeyRound,
  Layers,
  MapPin,
  MessageSquare,
  Palette,
  PenTool,
  Rocket,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Table2,
  UploadCloud,
  WifiOff,
  Zap,
} from 'lucide-react';
import {
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
  FaQuoteLeft,
} from 'react-icons/fa';
import {
  LuCode,
  LuLayers,
  LuSparkles,
  LuUsers,
} from 'react-icons/lu';
import { useTheme } from '../ThemeContext';
import { useAutoSnapCarousel } from '../hooks/useAutoSnapCarousel';

const FRONTEND_FEATURES = [
  {
    number: '01',
    icon: KeyRound,
    title: 'Auth, SSO & RBAC',
    description: 'Login, OAuth, JWT refresh, protected routes & role permissions.',
    tag: 'Security',
    chips: ['OAuth / SSO', 'Role Guards'],
    topBar: 'from-blue-500 via-sky-400 to-cyan-400',
    iconGradient: 'from-blue-600 to-sky-500',
    tagDark: 'border-sky-400/25 bg-sky-500/10 text-sky-300',
    tagLight: 'border-sky-200 bg-sky-50 text-sky-700',
    hoverDark: 'hover:border-sky-400/45',
    hoverLight: 'hover:border-sky-300',
  },
  {
    number: '02',
    icon: CreditCard,
    title: 'Billing & Subscriptions',
    description: 'Pricing tiers, upgrades, trials, invoices & usage meters.',
    tag: 'SaaS',
    chips: ['Plan Tiers', 'Invoices'],
    topBar: 'from-violet-500 via-indigo-500 to-purple-400',
    iconGradient: 'from-violet-600 to-indigo-500',
    tagDark: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
    tagLight: 'border-violet-200 bg-violet-50 text-violet-700',
    hoverDark: 'hover:border-violet-400/45',
    hoverLight: 'hover:border-violet-300',
  },
  {
    number: '03',
    icon: ShoppingCart,
    title: 'Payments & Checkout',
    description: 'Stripe & Razorpay flows, carts, coupons & order receipts.',
    tag: 'Commerce',
    chips: ['Stripe / Razorpay', 'Checkout UX'],
    topBar: 'from-emerald-500 via-teal-400 to-cyan-400',
    iconGradient: 'from-emerald-600 to-teal-500',
    tagDark: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
    tagLight: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    hoverDark: 'hover:border-emerald-400/45',
    hoverLight: 'hover:border-emerald-300',
  },
  {
    number: '04',
    icon: Bell,
    title: 'Notifications & Alerts',
    description: 'Live alerts, push banners, toast queues, badges & preferences.',
    tag: 'Alerts',
    chips: ['In-App Inbox', 'Push Ready'],
    topBar: 'from-amber-500 via-orange-500 to-yellow-400',
    iconGradient: 'from-amber-500 to-orange-500',
    tagDark: 'border-amber-400/25 bg-amber-500/10 text-amber-300',
    tagLight: 'border-amber-200 bg-amber-50 text-amber-800',
    hoverDark: 'hover:border-amber-400/45',
    hoverLight: 'hover:border-amber-300',
  },
  {
    number: '05',
    icon: MessageSquare,
    title: 'Real-Time Chat & Sockets',
    description: 'Presence, typing indicators, live threads & optimistic sends.',
    tag: 'WebSockets',
    chips: ['Live Presence', 'Threads'],
    topBar: 'from-cyan-500 via-sky-400 to-blue-500',
    iconGradient: 'from-cyan-600 to-sky-500',
    tagDark: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
    tagLight: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    hoverDark: 'hover:border-cyan-400/45',
    hoverLight: 'hover:border-cyan-300',
  },
  {
    number: '06',
    icon: Search,
    title: 'Search & Command Palette',
    description: 'Debounced search, Cmd+K shortcuts & instant faceted filters.',
    tag: 'Navigation',
    chips: ['Cmd+K', 'Instant Filter'],
    topBar: 'from-indigo-500 via-violet-500 to-fuchsia-400',
    iconGradient: 'from-indigo-600 to-violet-500',
    tagDark: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-300',
    tagLight: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    hoverDark: 'hover:border-indigo-400/45',
    hoverLight: 'hover:border-indigo-300',
  },
  {
    number: '07',
    icon: Table2,
    title: 'Data Tables & Bulk Actions',
    description: 'Sorting, column pinning, pagination & multi-row inline edits.',
    tag: 'Data UI',
    chips: ['Inline Edit', 'CSV Export'],
    topBar: 'from-teal-500 via-emerald-400 to-green-400',
    iconGradient: 'from-teal-600 to-emerald-500',
    tagDark: 'border-teal-400/25 bg-teal-500/10 text-teal-300',
    tagLight: 'border-teal-200 bg-teal-50 text-teal-700',
    hoverDark: 'hover:border-teal-400/45',
    hoverLight: 'hover:border-teal-300',
  },
  {
    number: '08',
    icon: BarChart3,
    title: 'Dashboards & Analytics',
    description: 'Interactive charts, KPI summaries, date ranges & drill-downs.',
    tag: 'Analytics',
    chips: ['KPI Cards', 'Live Metrics'],
    topBar: 'from-blue-600 via-indigo-500 to-sky-400',
    iconGradient: 'from-blue-600 to-indigo-600',
    tagDark: 'border-blue-400/25 bg-blue-500/10 text-blue-300',
    tagLight: 'border-blue-200 bg-blue-50 text-blue-700',
    hoverDark: 'hover:border-blue-400/45',
    hoverLight: 'hover:border-blue-300',
  },
  {
    number: '09',
    icon: FileCheck2,
    title: 'Multi-Step Forms',
    description: 'Schema validation, wizards, autosave drafts & error recovery.',
    tag: 'Forms',
    chips: ['Validation', 'Autosave'],
    topBar: 'from-rose-500 via-pink-500 to-orange-400',
    iconGradient: 'from-rose-600 to-pink-500',
    tagDark: 'border-rose-400/25 bg-rose-500/10 text-rose-300',
    tagLight: 'border-rose-200 bg-rose-50 text-rose-700',
    hoverDark: 'hover:border-rose-400/45',
    hoverLight: 'hover:border-rose-300',
  },
  {
    number: '10',
    icon: UploadCloud,
    title: 'File Uploads & Media',
    description: 'Drag-and-drop dropzones, chunked uploads, progress & previews.',
    tag: 'Media',
    chips: ['Dropzone', 'Progress UI'],
    topBar: 'from-purple-500 via-fuchsia-500 to-pink-400',
    iconGradient: 'from-purple-600 to-fuchsia-500',
    tagDark: 'border-purple-400/25 bg-purple-500/10 text-purple-300',
    tagLight: 'border-purple-200 bg-purple-50 text-purple-700',
    hoverDark: 'hover:border-purple-400/45',
    hoverLight: 'hover:border-purple-300',
  },
  {
    number: '11',
    icon: Palette,
    title: 'Theming & Design Tokens',
    description: 'Dark/light modes, white-label palettes & accessible contrast.',
    tag: 'Theming',
    chips: ['Dark / Light', 'Tokens'],
    topBar: 'from-fuchsia-500 via-purple-500 to-indigo-400',
    iconGradient: 'from-fuchsia-600 to-purple-500',
    tagDark: 'border-fuchsia-400/25 bg-fuchsia-500/10 text-fuchsia-300',
    tagLight: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700',
    hoverDark: 'hover:border-fuchsia-400/45',
    hoverLight: 'hover:border-fuchsia-300',
  },
  {
    number: '12',
    icon: GripVertical,
    title: 'Drag & Drop Workflows',
    description: 'Kanban boards, sortable lists & visual workflow builders.',
    tag: 'Interactive',
    chips: ['Kanban', 'Sortable'],
    topBar: 'from-sky-500 via-cyan-400 to-teal-400',
    iconGradient: 'from-sky-600 to-cyan-500',
    tagDark: 'border-sky-400/25 bg-sky-500/10 text-sky-300',
    tagLight: 'border-sky-200 bg-sky-50 text-sky-700',
    hoverDark: 'hover:border-sky-400/45',
    hoverLight: 'hover:border-sky-300',
  },
  {
    number: '13',
    icon: Globe,
    title: 'i18n & Localization',
    description: 'Multi-language copy, RTL support, locale dates & currencies.',
    tag: 'Global',
    chips: ['RTL Ready', 'Multi-Lang'],
    topBar: 'from-emerald-500 via-green-400 to-teal-400',
    iconGradient: 'from-emerald-600 to-green-500',
    tagDark: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
    tagLight: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    hoverDark: 'hover:border-emerald-400/45',
    hoverLight: 'hover:border-emerald-300',
  },
  {
    number: '14',
    icon: Calendar,
    title: 'Calendar & Scheduling',
    description: 'Booking slots, timezone math, recurring events & agendas.',
    tag: 'Productivity',
    chips: ['Timezones', 'Booking UX'],
    topBar: 'from-amber-500 via-yellow-500 to-orange-400',
    iconGradient: 'from-amber-500 to-yellow-500',
    tagDark: 'border-amber-400/25 bg-amber-500/10 text-amber-300',
    tagLight: 'border-amber-200 bg-amber-50 text-amber-800',
    hoverDark: 'hover:border-amber-400/45',
    hoverLight: 'hover:border-amber-300',
  },
  {
    number: '15',
    icon: MapPin,
    title: 'Maps & Geolocation',
    description: 'Interactive pins, clusters, route views & address lookup.',
    tag: 'Location',
    chips: ['Pin Clusters', 'Autocomplete'],
    topBar: 'from-cyan-500 via-teal-400 to-emerald-400',
    iconGradient: 'from-cyan-600 to-teal-500',
    tagDark: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
    tagLight: 'border-cyan-200 bg-cyan-50 text-cyan-700',
    hoverDark: 'hover:border-cyan-400/45',
    hoverLight: 'hover:border-cyan-300',
  },
  {
    number: '16',
    icon: PenTool,
    title: 'Rich Text & Editors',
    description: 'Slash commands, mentions, markdown previews & comment threads.',
    tag: 'Content',
    chips: ['Markdown', 'Mentions'],
    topBar: 'from-violet-500 via-purple-500 to-pink-400',
    iconGradient: 'from-violet-600 to-purple-500',
    tagDark: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
    tagLight: 'border-violet-200 bg-violet-50 text-violet-700',
    hoverDark: 'hover:border-violet-400/45',
    hoverLight: 'hover:border-violet-300',
  },
  {
    number: '17',
    icon: Download,
    title: 'PDF, CSV & Print Exports',
    description: 'Downloadable reports, invoices, share links & print layouts.',
    tag: 'Exports',
    chips: ['PDF Invoices', 'Print CSS'],
    topBar: 'from-indigo-500 via-blue-500 to-cyan-400',
    iconGradient: 'from-indigo-600 to-blue-500',
    tagDark: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-300',
    tagLight: 'border-indigo-200 bg-indigo-50 text-indigo-700',
    hoverDark: 'hover:border-indigo-400/45',
    hoverLight: 'hover:border-indigo-300',
  },
  {
    number: '18',
    icon: WifiOff,
    title: 'PWA, Cache & Offline Sync',
    description: 'Optimistic updates, service workers, retries & background sync.',
    tag: 'Resilience',
    chips: ['Offline Queue', 'Cache Sync'],
    topBar: 'from-teal-500 via-cyan-400 to-sky-400',
    iconGradient: 'from-teal-600 to-cyan-500',
    tagDark: 'border-teal-400/25 bg-teal-500/10 text-teal-300',
    tagLight: 'border-teal-200 bg-teal-50 text-teal-700',
    hoverDark: 'hover:border-teal-400/45',
    hoverLight: 'hover:border-teal-300',
  },
  {
    number: '19',
    icon: Layers,
    title: 'Infinite Scroll & Scale',
    description: 'Virtualized tables and feeds that stay silky smooth at 60fps.',
    tag: 'Scale',
    chips: ['Virtual Lists', 'Lazy Load'],
    topBar: 'from-blue-500 via-sky-500 to-indigo-400',
    iconGradient: 'from-blue-600 to-sky-500',
    tagDark: 'border-blue-400/25 bg-blue-500/10 text-blue-300',
    tagLight: 'border-blue-200 bg-blue-50 text-blue-700',
    hoverDark: 'hover:border-blue-400/45',
    hoverLight: 'hover:border-blue-300',
  },
  {
    number: '20',
    icon: Accessibility,
    title: 'A11y & Keyboard UX',
    description: 'WCAG contrast, ARIA roles, focus traps & screen-reader flows.',
    tag: 'A11y',
    chips: ['ARIA Ready', 'Keyboard Nav'],
    topBar: 'from-rose-500 via-red-400 to-amber-400',
    iconGradient: 'from-rose-600 to-orange-500',
    tagDark: 'border-rose-400/25 bg-rose-500/10 text-rose-300',
    tagLight: 'border-rose-200 bg-rose-50 text-rose-700',
    hoverDark: 'hover:border-rose-400/45',
    hoverLight: 'hover:border-rose-300',
  },
  {
    number: '21',
    icon: Zap,
    title: 'Motion, SEO & Web Vitals',
    description: 'Subtle micro-interactions, meta tags & fast Core Web Vitals.',
    tag: 'Performance',
    chips: ['LCP / CLS', 'Meta & SEO'],
    topBar: 'from-orange-500 via-amber-500 to-rose-400',
    iconGradient: 'from-orange-500 to-rose-500',
    tagDark: 'border-orange-400/25 bg-orange-500/10 text-orange-300',
    tagLight: 'border-orange-200 bg-orange-50 text-orange-700',
    hoverDark: 'hover:border-orange-400/45',
    hoverLight: 'hover:border-orange-300',
  },
];

const COLLABORATION_CARDS = [
  {
    id: 'ownership',
    number: '01',
    badge: 'Feature Ownership',
    icon: LuLayers,
    title: 'Owns features end-to-end',
    summary:
      'Takes UI tasks from rough spec to shipped pull request — raising blockers early, clarifying edge cases, and keeping sprint updates crisp.',
    highlights: [
      'Scoping & milestone clarity',
      'Clean PR descriptions',
      'Predictable sprint delivery',
    ],
    lensTitle: 'Team Lead Lens',
    lensMeta: 'Execution & Reliability',
    topBar: 'from-blue-500 via-sky-400 to-cyan-400',
    avatarGradient: 'from-blue-600 to-sky-500',
    badgeDark: 'border-sky-400/25 bg-sky-500/10 text-sky-300',
    badgeLight: 'border-sky-200 bg-sky-50 text-sky-700',
    checkDark: 'bg-sky-500/15 text-sky-300',
    checkLight: 'bg-sky-100 text-sky-700',
    quoteDark: 'text-sky-400/35',
    quoteLight: 'text-sky-500/25',
    hoverDark: 'hover:border-sky-400/40 hover:shadow-[0_18px_40px_-20px_rgba(14,165,233,0.35)]',
    hoverLight: 'hover:border-sky-300 hover:shadow-[0_18px_36px_-18px_rgba(2,132,199,0.22)]',
  },
  {
    id: 'api-quality',
    number: '02',
    badge: 'API & Code Quality',
    icon: LuCode,
    title: 'Clean data & review habits',
    summary:
      'Integrates REST APIs and real-time WebSockets carefully, structures reusable components, and keeps code reviews fast and constructive.',
    highlights: [
      'REST & WebSocket syncing',
      'Modular TypeScript code',
      'Thoughtful PR reviews',
    ],
    lensTitle: 'Peer Engineer Lens',
    lensMeta: 'APIs & Maintainability',
    topBar: 'from-violet-500 via-indigo-500 to-purple-400',
    avatarGradient: 'from-violet-600 to-indigo-500',
    badgeDark: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
    badgeLight: 'border-violet-200 bg-violet-50 text-violet-700',
    checkDark: 'bg-violet-500/15 text-violet-300',
    checkLight: 'bg-violet-100 text-violet-700',
    quoteDark: 'text-violet-400/35',
    quoteLight: 'text-violet-500/25',
    hoverDark: 'hover:border-violet-400/40 hover:shadow-[0_18px_40px_-20px_rgba(139,92,246,0.35)]',
    hoverLight: 'hover:border-violet-300 hover:shadow-[0_18px_36px_-18px_rgba(124,58,237,0.22)]',
  },
  {
    id: 'ui-craft',
    number: '03',
    badge: 'UI Craft & Precision',
    icon: LuSparkles,
    title: 'Pixel-aware product polish',
    summary:
      'Translates Figma designs into responsive layouts that feel balanced across breakpoints, dark/light themes, and subtle UI transitions.',
    highlights: [
      'Responsive grid discipline',
      'Consistent theme tokens',
      'Restrained UI motion',
    ],
    lensTitle: 'Design Review Lens',
    lensMeta: 'Figma → Production UI',
    topBar: 'from-emerald-500 via-teal-400 to-cyan-400',
    avatarGradient: 'from-emerald-600 to-teal-500',
    badgeDark: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
    badgeLight: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    checkDark: 'bg-emerald-500/15 text-emerald-300',
    checkLight: 'bg-emerald-100 text-emerald-700',
    quoteDark: 'text-emerald-400/35',
    quoteLight: 'text-emerald-500/25',
    hoverDark: 'hover:border-emerald-400/40 hover:shadow-[0_18px_40px_-20px_rgba(16,185,129,0.35)]',
    hoverLight: 'hover:border-emerald-300 hover:shadow-[0_18px_36px_-18px_rgba(5,150,105,0.22)]',
  },
  {
    id: 'problem-solving',
    number: '04',
    badge: 'Problem Solving',
    icon: LuUsers,
    title: 'Calm debugging & teamwork',
    summary:
      'Breaks down tricky UI bugs systematically, learns unfamiliar tooling quickly, and collaborates smoothly across engineering and product.',
    highlights: [
      'Root-cause debugging',
      'Fast stack onboarding',
      'Clear async communication',
    ],
    lensTitle: 'Collaborator Lens',
    lensMeta: 'BroadChat & AI Agent4',
    topBar: 'from-amber-500 via-orange-500 to-rose-400',
    avatarGradient: 'from-amber-500 to-orange-500',
    badgeDark: 'border-amber-400/25 bg-amber-500/10 text-amber-300',
    badgeLight: 'border-amber-200 bg-amber-50 text-amber-800',
    checkDark: 'bg-amber-500/15 text-amber-300',
    checkLight: 'bg-amber-100 text-amber-800',
    quoteDark: 'text-amber-400/35',
    quoteLight: 'text-amber-500/25',
    hoverDark: 'hover:border-amber-400/40 hover:shadow-[0_18px_40px_-20px_rgba(245,158,11,0.35)]',
    hoverLight: 'hover:border-amber-300 hover:shadow-[0_18px_36px_-18px_rgba(217,119,6,0.2)]',
  },
];

const SHIPPING_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Plan & Scope',
    detail: 'Map specs into component boundaries, UI states, and edge cases before coding.',
    badgeDark: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
    badgeLight: 'bg-sky-50 text-sky-700 border-sky-200',
    numDark: 'text-sky-400',
    numLight: 'text-sky-600',
  },
  {
    step: '02',
    icon: Code2,
    title: 'Build & Integrate',
    detail: 'Craft responsive layouts and connect REST or WebSocket data with smooth states.',
    badgeDark: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
    badgeLight: 'bg-violet-50 text-violet-700 border-violet-200',
    numDark: 'text-violet-400',
    numLight: 'text-violet-600',
  },
  {
    step: '03',
    icon: SlidersHorizontal,
    title: 'Review & Polish',
    detail: 'Verify breakpoints, dark/light contrast, motion restraint, and PR feedback.',
    badgeDark: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
    badgeLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    numDark: 'text-emerald-400',
    numLight: 'text-emerald-600',
  },
  {
    step: '04',
    icon: Rocket,
    title: 'Ship & Iterate',
    detail: 'Deploy cleanly, watch Web Vitals, and turn real user feedback into fast wins.',
    badgeDark: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    badgeLight: 'bg-amber-50 text-amber-800 border-amber-200',
    numDark: 'text-amber-400',
    numLight: 'text-amber-600',
  },
];

function FeatureCarousel({ items, dark }) {
  const doubled = [...items, ...items];

  return (
    <div
      className="features-carousel-wrapper relative overflow-hidden py-2"
      style={{ contain: 'layout paint' }}
    >
      {/* Lightweight edge fades (replaces expensive CSS maskImage on mobile) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-20 w-6 sm:w-12 bg-gradient-to-r to-transparent ${
          dark ? 'from-[#0E131F]' : 'from-[#F4F6FB]'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-20 w-6 sm:w-12 bg-gradient-to-l to-transparent ${
          dark ? 'from-[#0E131F]' : 'from-[#F4F6FB]'
        }`}
      />

      <div className="features-track gap-3 sm:gap-3.5 pr-3 sm:pr-3.5">
        {doubled.map((item, idx) => {
          const Icon = item.icon;
          return (
            <article
              key={`${item.title}-${idx}`}
              aria-hidden={idx >= items.length}
              className={`group relative flex w-[272px] sm:w-[336px] shrink-0 items-center gap-3.5 sm:gap-4 rounded-2xl border px-3.5 py-3 sm:px-4 sm:py-3.5 transition-colors duration-200 ${dark
                ? 'border-white/[0.11] bg-[#141D32] hover:border-sky-400/40 hover:bg-[#19243E]'
                : 'border-slate-200/90 bg-white shadow-[0_6px_18px_-14px_rgba(15,23,42,0.18)] hover:border-sky-300'
                }`}
            >
              {/* Compact Gradient Icon Tile (no blur filters for smooth mobile scroll) */}
              <span
                className={`inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${dark ? 'border border-white/15' : 'border border-white/60'
                  } ${item.iconGradient}`}
              >
                <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={2} aria-hidden="true" />
              </span>

              {/* Horizontal Text Content — distinct from vertical pillar cards below */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4
                    className={`truncate text-[13.5px] sm:text-[14px] font-bold tracking-[-0.015em] ${dark ? 'text-white' : 'text-slate-900'
                      }`}
                  >
                    {item.title}
                  </h4>
                  <span
                    className={`hidden sm:inline shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${dark ? 'text-sky-300/85' : 'text-sky-700'
                      }`}
                  >
                    {item.tag}
                  </span>
                </div>

                <p
                  className={`mt-0.5 line-clamp-1 text-[11.5px] leading-snug ${dark ? 'text-slate-300/85' : 'text-slate-600'
                    }`}
                >
                  {item.description}
                </p>

                <p
                  className={`mt-1.5 flex items-center gap-1.5 truncate font-mono text-[10px] font-medium ${dark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                >
                  <span
                    className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r ${item.topBar}`}
                    aria-hidden="true"
                  />
                  <span>{item.chips.join('  •  ')}</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function MobileCarouselControls({ carousel, count, dark, label, className = 'mt-4' }) {
  if (count <= 1) return null;

  return (
    <div
      className={`${className} flex items-center justify-center gap-3 md:hidden`}
      {...carousel.pauseHandlers}
    >
      <button
        type="button"
        onClick={() =>
          carousel.scrollToIndex(carousel.activeIndex - 1, {
            userTriggered: true,
            wrap: true,
          })
        }
        aria-label={`Previous ${label}`}
        className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-all cursor-pointer ${dark
          ? 'border-white/15 bg-[#121A2D] text-slate-200 hover:border-sky-400/50 hover:text-white'
          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-700'
          }`}
      >
        <FaChevronLeft className="text-[11px]" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-1.5" role="tablist" aria-label={`${label} slides`}>
        {Array.from({ length: count }).map((_, idx) => {
          const isActive = carousel.activeIndex === idx;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to ${label} ${idx + 1}`}
              onClick={() =>
                carousel.scrollToIndex(idx, { userTriggered: true })
              }
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${isActive
                ? 'w-7 bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]'
                : dark
                  ? 'w-2 bg-slate-600/70 hover:bg-slate-500'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
            />
          );
        })}
      </div>

      <button
        type="button"
        onClick={() =>
          carousel.scrollToIndex(carousel.activeIndex + 1, {
            userTriggered: true,
            wrap: true,
          })
        }
        aria-label={`Next ${label}`}
        className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-all cursor-pointer ${dark
          ? 'border-white/15 bg-[#121A2D] text-slate-200 hover:border-sky-400/50 hover:text-white'
          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-700'
          }`}
      >
        <FaChevronRight className="text-[11px]" aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Testimonials() {
  const { dark } = useTheme();
  const collabCarousel = useAutoSnapCarousel(COLLABORATION_CARDS.length, {
    intervalMs: 3200,
    pauseAfterInteractionMs: 4500,
  });
  const stepsCarousel = useAutoSnapCarousel(SHIPPING_STEPS.length, {
    intervalMs: 3500,
    pauseAfterInteractionMs: 4500,
  });

  const heading = dark ? 'text-white' : 'text-slate-900';
  const subtext = dark ? 'text-slate-400' : 'text-slate-600';

  return (
    <section
      id="testimonials"
      className={`relative overflow-hidden py-20 sm:py-24 transition-colors duration-300 ${dark ? 'bg-[#0E131F]' : 'bg-[#F4F6FB]'
        }`}
    >
      <style>{`
        @keyframes featuresScrollLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .features-track {
          display: flex;
          width: max-content;
          animation: featuresScrollLeft 64s linear infinite;
          will-change: transform;
          backface-visibility: hidden;
        }
        @media (hover: hover) {
          .features-carousel-wrapper:hover .features-track {
            animation-play-state: paused;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .features-track {
            animation: none;
          }
          .features-carousel-wrapper {
            overflow-x: auto;
          }
        }
      `}</style>

      {/* Ambient Radial Glow (pure gradient, no blur-3xl filter cost on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[860px] -translate-x-1/2 rounded-full"
        style={{
          background: dark
            ? 'radial-gradient(circle, rgba(56,189,248,0.10) 0%, rgba(124,58,237,0.07) 52%, transparent 78%)'
            : 'radial-gradient(circle, rgba(14,165,233,0.09) 0%, rgba(124,58,237,0.06) 52%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        {/* 1. Section Header */}
        <motion.div
          initial={{ opacity: 0.92, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '120px 0px' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold font-inter tracking-tight leading-[1.16] text-balance">
            <span className={heading}>Built for Real Teams </span>
            <span className="gradient-text-cyan-purple">&amp; Shipped Products</span>
          </h2>

          <p className={`mx-auto mt-3.5 max-w-2xl text-sm sm:text-base font-inter leading-relaxed ${subtext}`}>
            Practical engineering habits shaped by production releases, live sprints, and close collaboration across design and backend teams.
          </p>
        </motion.div>

        {/* 2. Single End-to-End Frontend Features Carousel (just below the heading) */}
        <div className="mb-10">

          <FeatureCarousel items={FRONTEND_FEATURES} dark={dark} />
        </div>

        {/* 3. Mobile Swipe Carousel / Desktop 4-Card Collaboration Row */}
        <div
          ref={collabCarousel.railRef}
          onScroll={collabCarousel.handleScroll}
          {...collabCarousel.pauseHandlers}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-4 px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:py-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 items-stretch"
        >
          {COLLABORATION_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className={`group relative shrink-0 w-[86%] sm:w-[70%] snap-center md:w-auto flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 ${dark
                  ? `border-white/[0.09] bg-[#121A2D]/95 shadow-[0_12px_30px_-20px_rgba(0,0,0,0.65)] ${card.hoverDark}`
                  : `border-slate-200/90 bg-white shadow-[0_10px_28px_-18px_rgba(15,23,42,0.12)] ${card.hoverLight}`
                  }`}
              >
                {/* Top Gradient Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${card.topBar}`}
                />

                {/* Top Badge & Step Number */}
                <div className="mb-5 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10.5px] font-bold tracking-[0.02em] ${dark ? card.badgeDark : card.badgeLight
                      }`}
                  >
                    {card.badge}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-semibold ${dark ? 'text-slate-500' : 'text-slate-400'
                      }`}
                  >
                    {card.number}
                  </span>
                </div>

                {/* Quote Mark + Title */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className={`text-[17px] font-bold leading-snug tracking-[-0.02em] ${heading}`}>
                    {card.title}
                  </h3>
                  <FaQuoteLeft
                    className={`mt-0.5 shrink-0 text-sm ${dark ? card.quoteDark : card.quoteLight
                      }`}
                    aria-hidden="true"
                  />
                </div>

                {/* Description */}
                <p className={`mt-2.5 text-[13px] leading-[1.6] ${subtext}`}>
                  {card.summary}
                </p>

                {/* Key Highlights */}
                <ul className="mt-5 flex-1 space-y-2.5">
                  {card.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${dark ? card.checkDark : card.checkLight
                          }`}
                      >
                        <FaCheck className="text-[8px]" aria-hidden="true" />
                      </span>
                      <span className={`text-[12.5px] font-medium leading-tight ${heading}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Card Footer: Role Lens */}
                <div
                  className={`mt-6 flex items-center gap-3 border-t pt-4 ${dark ? 'border-white/[0.08]' : 'border-slate-100'
                    }`}
                >
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-sm transition-transform duration-200 group-hover:scale-105 ${card.avatarGradient}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className={`truncate text-[12.5px] font-bold leading-tight ${heading}`}>
                      {card.lensTitle}
                    </p>
                    <p className={`mt-0.5 truncate text-[11px] font-medium leading-tight ${subtext}`}>
                      {card.lensMeta}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <MobileCarouselControls
          carousel={collabCarousel}
          count={COLLABORATION_CARDS.length}
          dark={dark}
          label="pillar"
        />

        {/* 4. Engineering Shipping Workflow Card */}
        <motion.div
          initial={{ opacity: 0.94, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '80px 0px' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-8 overflow-hidden rounded-3xl border p-6 sm:p-8 ${dark
            ? 'border-white/10 bg-gradient-to-br from-[#121A2D] to-[#0F172A]'
            : 'border-slate-200/90 bg-white shadow-[0_14px_34px_-22px_rgba(15,23,42,0.16)]'
            }`}
        >
          {/* Card Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className={`mt-1 text-lg sm:text-xl font-bold tracking-[-0.02em] ${heading}`}>
                From Idea to Production, Every Sprint
              </h3>
            </div>
          </div>

          {/* Mobile Swipe Carousel / 4-Step Horizontal Process Row */}
          <div
            ref={stepsCarousel.railRef}
            onScroll={stepsCarousel.handleScroll}
            {...stepsCarousel.pauseHandlers}
            className="mt-6 flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-6 px-6 py-2 sm:-mx-8 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:py-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4 items-stretch"
          >
            {SHIPPING_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`relative shrink-0 w-[82%] sm:w-[62%] snap-center md:w-auto flex flex-col rounded-2xl border p-4 transition-colors duration-200 ${dark
                    ? 'border-white/[0.08] bg-white/[0.03] hover:border-white/[0.18]'
                    : 'border-slate-200/80 bg-slate-50/70 hover:border-sky-200 hover:bg-white'
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${dark ? item.badgeDark : item.badgeLight
                        }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-xs font-bold ${dark ? item.numDark : item.numLight
                        }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h4 className={`mt-3.5 text-[14.5px] font-bold leading-snug ${heading}`}>
                    {item.title}
                  </h4>
                  <p className={`mt-1.5 text-[12.5px] leading-relaxed ${subtext}`}>
                    {item.detail}
                  </p>

                  {idx < SHIPPING_STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 lg:block ${dark ? 'text-slate-600' : 'text-slate-300'
                        }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <MobileCarouselControls
            carousel={stepsCarousel}
            count={SHIPPING_STEPS.length}
            dark={dark}
            label="sprint step"
          />

          {/* Bottom Availability & Action Strip */}
          <div
            className={`mt-6 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between ${dark ? 'border-white/[0.08]' : 'border-slate-100'
              }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <p className={`text-[13px] font-medium ${subtext}`}>
                <span className={`font-bold ${heading}`}>Open to new opportunities</span>
                {' '}— Frontend, React / Next.js &amp; Full-Stack roles (Remote or Hybrid).
              </p>
            </div>

            <div className="flex w-full items-center gap-2 sm:w-auto sm:shrink-0 sm:gap-2.5">
              <a
                href="#contact"
                className="inline-flex flex-[1.3] sm:flex-none items-center justify-center gap-1 min-[390px]:gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C] px-2.5 min-[390px]:px-3.5 sm:px-5 py-2.5 text-[11px] min-[390px]:text-xs font-bold text-white shadow-[0_8px_22px_-4px_rgba(30,58,138,0.48)] transition hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_12px_26px_-4px_rgba(234,88,12,0.4)]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#projects"
                className={`inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 min-[390px]:px-3.5 sm:px-5 py-2.5 text-[11px] min-[390px]:text-xs font-bold transition hover:-translate-y-0.5 ${dark
                  ? 'border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]'
                  : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50'
                  }`}
              >
                <span>Explore Projects</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
