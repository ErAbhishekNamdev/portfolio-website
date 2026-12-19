import {
  FaArrowUp,
  FaBell,
  FaBolt,
  FaBook,
  FaChartBar,
  FaCheck,
  FaChevronDown,
  FaCode,
  FaCommentDots,
  FaComments,
  FaCreditCard,
  FaFileAlt,
  FaHeadset,
  FaHistory,
  FaKey,
  FaLayerGroup,
  FaMagic,
  FaMicrophone,
  FaMinus,
  FaMoon,
  FaPaperclip,
  FaPaperPlane,
  FaPlug,
  FaPlus,
  FaRedo,
  FaRobot,
  FaShieldAlt,
  FaSun,
  FaSyncAlt,
  FaTimes,
  FaUsers,
} from 'react-icons/fa';

function BrowserChrome({ url, badge, badgeTone = 'blue', dark }) {
  const badgeClasses =
    badgeTone === 'emerald'
      ? dark
        ? 'bg-emerald-500/15 text-emerald-300'
        : 'bg-emerald-50 text-emerald-700'
      : dark
        ? 'bg-[#1D4ED8]/25 text-[#B7C4FF]'
        : 'bg-[#EFF6FF] text-[#1D4ED8]';

  return (
    <div
      className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b ${dark ? 'bg-[#031224] border-white/[0.08]' : 'bg-[#F8FAFC] border-slate-200/80'
        }`}
    >
      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
      </div>

      <div
        className={`flex-1 max-w-sm mx-auto px-3 py-1 rounded-lg text-center font-mono text-[10.5px] truncate border ${dark
          ? 'bg-[#071A31] border-white/[0.08] text-[#94A3B8]'
          : 'bg-white border-slate-200/80 text-slate-500'
          }`}
      >
        {url}
      </div>

      <span
        className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-[0.06em] uppercase shrink-0 ${badgeClasses}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {badge}
      </span>
    </div>
  );
}

/* 1. BRN Admin Panel — Original "NexusOps" Control Plane */
function AdminDashboardPreview({ dark }) {
  const sidebarItems = [
    { label: 'Overview', icon: FaChartBar, active: true },
    { label: 'Workspaces', icon: FaLayerGroup },
    { label: 'Access Roles', icon: FaShieldAlt },
    { label: 'AI Agents', icon: FaRobot },
    { label: 'Knowledge', icon: FaBook },
    { label: 'Conversations', icon: FaComments },
    { label: 'Channels', icon: FaCommentDots },
    { label: 'Connectors', icon: FaPlug },
    { label: 'Live Desk', icon: FaHeadset },
    { label: 'API Portal', icon: FaKey },
    { label: 'Billing', icon: FaCreditCard },
  ];

  const workspaceBars = [
    { name: 'Northstar', val: 420, pct: 84, color: 'from-[#4F46E5] to-[#818CF8]' },
    { name: 'Helios', val: 148, pct: 32, color: 'from-[#D97706] to-[#FBBF24]' },
    { name: 'Verve', val: 236, pct: 48, color: 'from-[#7C3AED] to-[#C084FC]' },
    { name: 'Kinetix', val: 382, pct: 76, color: 'from-[#0D9488] to-[#2DD4BF]' },
  ];

  const activityBars = [
    { month: 'Jul', val: 84, pct: 30, color: 'from-[#D97706] to-[#FBBF24]' },
    { month: 'Aug', val: 276, pct: 90, color: 'from-[#E11D48] to-[#FB7185]' },
    { month: 'Sep', val: 162, pct: 54, color: 'from-[#65A30D] to-[#A3E635]' },
    { month: 'Oct', val: 254, pct: 82, color: 'from-[#0284C7] to-[#38BDF8]' },
    { month: 'Nov', val: 120, pct: 40, color: 'from-[#DB2777] to-[#F472B6]' },
    { month: 'Dec', val: 158, pct: 52, color: 'from-[#4F46E5] to-[#818CF8]' },
  ];

  const donutRadius = 15;
  const donutCirc = 2 * Math.PI * donutRadius;
  const newShare = 0.68;

  return (
    <div
      className={`w-full shrink-0 overflow-hidden rounded-2xl border shadow-[0_20px_50px_-24px_rgba(11,28,48,0.2)] ${dark ? 'border-white/10 bg-[#05182F]' : 'border-slate-200/90 bg-white'
        }`}
    >
      <BrowserChrome url="app.nexusops.dev/overview" badge="Control Plane" badgeTone="blue" dark={dark} />

      <div className="grid grid-cols-1 md:grid-cols-[196px_minmax(0,1fr)]">
        {/* Left Navigation Rail */}
        <aside
          className={`hidden md:flex flex-col border-r p-3 gap-1.5 ${dark ? 'bg-[#031224] border-white/[0.08]' : 'bg-[#FAFCFF] border-slate-200/75'
            }`}
        >
          <div className="flex items-center gap-2.5 px-2 py-2 mb-1">
            <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#0F766E] to-[#1D4ED8] text-white inline-flex items-center justify-center shrink-0 shadow-sm">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <path d="M5 14l4-4 3 3 4-5 3 3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="5" cy="14" r="1.7" fill="currentColor" />
                <circle cx="19" cy="11" r="1.7" fill="currentColor" />
              </svg>
            </span>
            <div className="leading-none">
              <p className={`text-[12.5px] font-bold tracking-tight ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                NexusOps
              </p>
              <p className="text-[9.5px] text-slate-400 mt-0.5">Admin Console</p>
            </div>
          </div>

          <nav className="flex flex-col gap-0.5" aria-label="Dashboard preview navigation">
            {sidebarItems.map((item) => {
              const NavIcon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium ${item.active
                    ? dark
                      ? 'bg-[#1D4ED8]/20 text-[#B7C4FF] border border-[#B7C4FF]/25'
                      : 'bg-[#EFF6FF] text-[#1D4ED8] border border-blue-200/80 font-semibold'
                    : dark
                      ? 'text-[#94A3B8]'
                      : 'text-slate-600'
                    }`}
                >
                  <NavIcon
                    className={`text-[11px] shrink-0 ${item.active ? '' : 'text-[#0284C7]/75 dark:text-[#64748B]'}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </nav>

          <div
            className={`mt-auto pt-2.5 border-t flex items-center gap-2 px-2.5 text-[10.5px] ${dark ? 'border-white/[0.08] text-[#94A3B8]' : 'border-slate-200/70 text-slate-500'
              }`}
          >
            <FaFileAlt className="text-[10px]" aria-hidden="true" />
            <span>Documentation</span>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className={`flex flex-col min-w-0 ${dark ? 'bg-[#05182F]' : 'bg-white'}`}>
          {/* Top App Bar */}
          <div
            className={`flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b ${dark ? 'border-white/[0.08]' : 'border-slate-200/70'
              }`}
          >
            <div className="flex items-center gap-2">
              <span className={`text-[15px] font-bold tracking-tight ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                Overview
              </span>
              <span
                className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${dark ? 'bg-white/[0.06] text-[#B7C4FF]' : 'bg-slate-100 text-slate-600'
                  }`}
              >
                Usage
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10.5px] font-medium ${dark ? 'border-white/10 text-[#C4C5D7] bg-[#071A31]' : 'border-slate-200 text-slate-600 bg-white'
                  }`}
              >
                <span>All Workspaces</span>
                <FaChevronDown className="text-[8px] opacity-60" aria-hidden="true" />
              </span>
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10.5px] font-medium ${dark ? 'border-white/10 text-[#C4C5D7] bg-[#071A31]' : 'border-slate-200 text-slate-600 bg-white'
                  }`}
              >
                <span>Last 90d</span>
                <FaChevronDown className="text-[8px] opacity-60" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0284C7] text-white text-[10.5px] font-semibold shadow-xs">
                <FaSyncAlt className="text-[9px]" aria-hidden="true" />
                <span>Sync</span>
              </span>
              <span
                className={`relative h-7 w-7 rounded-full inline-flex items-center justify-center ${dark ? 'bg-white/[0.06] text-[#C4C5D7]' : 'bg-slate-100 text-slate-600'
                  }`}
              >
                <FaBell className="text-[10px]" aria-hidden="true" />
                <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
              </span>
              <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#0EA5E9] text-white text-[10px] font-bold inline-flex items-center justify-center">
                AR
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex flex-col gap-4">
            {/* 4 KPI Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div
                className={`rounded-xl p-3.5 border flex flex-col justify-between gap-2.5 ${dark
                  ? 'bg-emerald-500/10 border-emerald-400/20'
                  : 'bg-[#ECFDF5] border-emerald-200/60'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-semibold ${dark ? 'text-emerald-200' : 'text-slate-700'}`}>
                    Sessions
                  </span>
                  <span className="h-6 w-6 rounded-lg bg-emerald-500 text-white inline-flex items-center justify-center shadow-xs">
                    <FaBolt className="text-[10px]" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-end justify-between gap-1">
                  <div>
                    <p className={`text-[17px] font-bold tabular-nums leading-none ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                      1,482
                    </p>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-300 font-semibold mt-1">
                      Live: 48
                    </p>
                  </div>
                  <span
                    className={`text-[9.5px] font-bold px-2 py-0.5 rounded-full ${dark ? 'bg-emerald-500/20 text-emerald-200' : 'bg-white text-emerald-700 shadow-2xs'
                      }`}
                  >
                    +24.6%
                  </span>
                </div>
              </div>

              <div
                className={`rounded-xl p-3.5 border flex flex-col justify-between gap-2.5 ${dark
                  ? 'bg-amber-500/10 border-amber-400/20'
                  : 'bg-[#FFF7ED] border-amber-200/60'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-semibold ${dark ? 'text-amber-200' : 'text-slate-700'}`}>
                    Users
                  </span>
                  <span className="h-6 w-6 rounded-lg bg-amber-500 text-white inline-flex items-center justify-center shadow-xs">
                    <FaUsers className="text-[10px]" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 -rotate-90" aria-hidden="true">
                    <circle
                      cx="20"
                      cy="20"
                      r={donutRadius}
                      fill="none"
                      stroke="#0EA5E9"
                      strokeWidth="6"
                    />
                    <circle
                      cx="20"
                      cy="20"
                      r={donutRadius}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="6"
                      strokeDasharray={`${donutCirc * newShare} ${donutCirc}`}
                      strokeLinecap="round"
                    />
                    <text
                      x="20"
                      y="23"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      fill={dark ? '#FFFFFF' : '#0B1C30'}
                      transform="rotate(90 20 20)"
                    >
                      612
                    </text>
                  </svg>
                  <div className="text-[10px] leading-tight space-y-1">
                    <p className={dark ? 'text-slate-200' : 'text-slate-700'}>
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1" />
                      New <strong>418</strong>
                    </p>
                    <p className={dark ? 'text-slate-300' : 'text-slate-600'}>
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-500 mr-1" />
                      Return <strong>194</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-xl p-3.5 border flex flex-col justify-between gap-2.5 ${dark
                  ? 'bg-sky-500/10 border-sky-400/20'
                  : 'bg-[#EFF6FF] border-blue-200/60'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-semibold ${dark ? 'text-sky-200' : 'text-slate-700'}`}>
                    Sentiment
                  </span>
                  <span className="h-6 w-6 rounded-lg bg-[#2563EB] text-white inline-flex items-center justify-center shadow-xs">
                    <FaCommentDots className="text-[10px]" aria-hidden="true" />
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="flex-1 h-2.5 rounded-full bg-emerald-500/15 overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-500 w-[78%]" />
                    </div>
                    <span className={`text-[9.5px] font-bold tabular-nums w-7 text-right ${dark ? 'text-emerald-300' : 'text-emerald-700'}`}>
                      78%
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex-1 h-2.5 rounded-full bg-amber-400/20 overflow-hidden">
                      <div className="h-full rounded-full bg-amber-400 w-[22%]" />
                    </div>
                    <span className={`text-[9.5px] font-bold tabular-nums w-7 text-right ${dark ? 'text-amber-300' : 'text-amber-700'}`}>
                      22%
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-xl p-3.5 border flex flex-col justify-between gap-2.5 ${dark
                  ? 'bg-purple-500/10 border-purple-400/20'
                  : 'bg-[#F5F3FF] border-purple-200/60'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-semibold ${dark ? 'text-purple-200' : 'text-slate-700'}`}>
                    Platforms
                  </span>
                  <span className="h-6 w-6 rounded-lg bg-purple-600 text-white inline-flex items-center justify-center shadow-xs">
                    <FaCode className="text-[10px]" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-end gap-3">
                  <div className="flex items-end gap-1.5 h-9">
                    <span className="w-3 rounded-t bg-violet-500 h-[92%]" />
                    <span className="w-3 rounded-t bg-amber-500 h-[38%]" />
                    <span className="w-3 rounded-t bg-sky-500 h-[20%]" />
                  </div>
                  <div className="text-[9.5px] leading-tight space-y-1 text-slate-500 dark:text-slate-300 tabular-nums">
                    <p>Web <strong>68%</strong></p>
                    <p>Mob <strong>24%</strong></p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 Clean Analytics Bar Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              <div
                className={`rounded-xl border p-4 flex flex-col gap-3 ${dark ? 'border-white/[0.08] bg-[#071A31]' : 'border-slate-200/80 bg-white'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                    Messages by Workspace
                  </span>
                  <span
                    className={`text-[9.5px] px-2 py-0.5 rounded-md border ${dark ? 'border-white/10 text-slate-300' : 'border-slate-200 text-slate-500'
                      }`}
                  >
                    Per Org ▾
                  </span>
                </div>
                <div className="relative h-[132px] flex items-end">
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                    {[500, 250, 0].map((tick) => (
                      <div key={tick} className="flex items-center gap-2">
                        <span className={`text-[8.5px] w-5 text-right tabular-nums ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                          {tick}
                        </span>
                        <span className={`flex-1 border-b border-dashed ${dark ? 'border-white/[0.08]' : 'border-slate-200/80'}`} />
                      </div>
                    ))}
                  </div>
                  <div className="relative z-10 w-full pl-7 grid grid-cols-4 gap-3 items-end h-full pb-1">
                    {workspaceBars.map((b) => (
                      <div key={b.name} className="flex flex-col items-center justify-end h-full gap-1">
                        <span className={`text-[9px] font-semibold tabular-nums ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {b.val}
                        </span>
                        <div className={`w-7 rounded-t-md bg-gradient-to-t ${b.color}`} style={{ height: `${Math.round(b.pct * 0.78)}%` }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pl-7 grid grid-cols-4 gap-3 text-center">
                  {workspaceBars.map((b) => (
                    <span key={b.name} className={`text-[10px] font-medium truncate ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {b.name}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-xl border p-4 flex flex-col gap-3 ${dark ? 'border-white/[0.08] bg-[#071A31]' : 'border-slate-200/80 bg-white'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                    Chat Volume
                  </span>
                  <span
                    className={`text-[9.5px] px-2 py-0.5 rounded-full font-semibold ${dark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-50 text-emerald-700'
                      }`}
                  >
                    +18.4% YoY
                  </span>
                </div>
                <div className="relative h-[132px] flex items-end">
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                    {[300, 150, 0].map((tick) => (
                      <div key={tick} className="flex items-center gap-2">
                        <span className={`text-[8.5px] w-5 text-right tabular-nums ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                          {tick}
                        </span>
                        <span className={`flex-1 border-b border-dashed ${dark ? 'border-white/[0.08]' : 'border-slate-200/80'}`} />
                      </div>
                    ))}
                  </div>
                  <div className="relative z-10 w-full pl-7 grid grid-cols-6 gap-2 items-end h-full pb-1">
                    {activityBars.map((b) => (
                      <div key={b.month} className="flex flex-col items-center justify-end h-full gap-1">
                        <span className={`text-[8.5px] font-semibold tabular-nums ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {b.val}
                        </span>
                        <div className={`w-5 rounded-t-md bg-gradient-to-t ${b.color}`} style={{ height: `${Math.round(b.pct * 0.78)}%` }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pl-7 grid grid-cols-6 gap-2 text-center">
                  {activityBars.map((b) => (
                    <span key={b.month} className={`text-[10px] font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {b.month}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Chatbot Channel — Original "PulseDesk AI" Full-Page Client */
function ChannelClientPreview({ dark }) {
  const recentThreads = [
    { group: 'TODAY', items: ['Order refund status', 'API webhook retry guide', 'Upgrade team workspace'] },
    { group: 'LAST WEEK', items: ['SSO configuration help', 'Talk to support lead', 'Export chat transcript'] },
  ];

  const promptChips = [
    { label: 'Track my order', icon: FaBolt },
    { label: 'Read API docs', icon: FaBook },
    { label: 'Connect specialist', icon: FaHeadset },
  ];

  return (
    <div
      className={`w-full shrink-0 overflow-hidden rounded-2xl border shadow-[0_20px_50px_-24px_rgba(11,28,48,0.2)] ${dark ? 'border-white/10 bg-[#05182F]' : 'border-slate-200/90 bg-white'
        }`}
    >
      <BrowserChrome url="chat.pulsedesk.ai/session/new" badge="Full-Page Client" badgeTone="blue" dark={dark} />

      <div className="grid grid-cols-1 sm:grid-cols-[215px_minmax(0,1fr)] min-h-[410px]">
        {/* Left Thread Sidebar */}
        <aside
          className={`hidden sm:flex flex-col border-r p-3.5 gap-4 ${dark ? 'bg-[#031224] border-white/[0.08]' : 'bg-[#FAFCFF] border-slate-200/80'
            }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#06B6D4] text-white inline-flex items-center justify-center shadow-sm">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M4 12h3l2.2-5L13 17l2.5-5H20" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className={`text-[12.5px] font-bold tracking-tight ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                PulseDesk <span className="text-[#2563EB] dark:text-[#60A5FA]">AI</span>
              </span>
            </div>
            <span className={`h-6 w-6 rounded-md border inline-flex items-center justify-center text-[9px] ${dark ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
              ⌘
            </span>
          </div>

          <div
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-[11.5px] font-semibold border ${dark
              ? 'bg-[#0B203A] border-[#B7C4FF]/20 text-white'
              : 'bg-white border-slate-200/90 text-[#0B1C30] shadow-xs'
              }`}
          >
            <FaPlus className="text-[10px] text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
            <span>New Session</span>
          </div>

          <div className="flex flex-col gap-3.5 overflow-hidden">
            {recentThreads.map((sec) => (
              <div key={sec.group} className="flex flex-col gap-1">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-slate-400 px-1.5 mb-0.5">
                  {sec.group}
                </span>
                {sec.items.map((item, idx) => (
                  <div
                    key={item}
                    className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[11px] ${sec.group === 'TODAY' && idx === 0
                      ? dark
                        ? 'bg-[#1D4ED8]/20 text-white font-medium'
                        : 'bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                      : dark
                        ? 'text-slate-400'
                        : 'text-slate-600'
                      }`}
                  >
                    <span className="truncate">{item}</span>
                    <span className="text-[10px] opacity-40 shrink-0">⋮</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </aside>

        {/* Main Chat Canvas */}
        <div className={`flex flex-col justify-between ${dark ? 'bg-[#05182F]' : 'bg-white'}`}>
          {/* Top Toolbar */}
          <div
            className={`flex items-center justify-between gap-2 px-3.5 sm:px-5 py-2.5 border-b ${dark ? 'border-white/[0.08]' : 'border-slate-200/70'
              }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="sm:hidden h-6 w-6 rounded-lg bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#06B6D4] text-white inline-flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                  <path d="M4 12h3l2.2-5L13 17l2.5-5H20" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span
                className={`inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-xl border text-[11px] font-semibold truncate ${dark ? 'bg-[#071A31] border-white/10 text-[#E2E8F0]' : 'bg-slate-50 border-slate-200 text-[#0B1C30]'
                  }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="truncate">Support Copilot</span>
                <FaChevronDown className="text-[8px] opacity-60 shrink-0" aria-hidden="true" />
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={`inline-flex items-center gap-1 p-0.5 rounded-full border ${dark ? 'bg-[#071A31] border-white/10' : 'bg-slate-100 border-slate-200/80'
                  }`}
              >
                <span className={`h-5 w-5 rounded-full inline-flex items-center justify-center text-[9px] ${dark ? 'text-slate-400' : 'bg-white text-amber-500 shadow-xs'}`}>
                  <FaSun aria-hidden="true" />
                </span>
                <span className={`h-5 w-5 rounded-full inline-flex items-center justify-center text-[9px] ${dark ? 'bg-[#162447] text-[#B7C4FF] shadow-xs' : 'text-slate-400'}`}>
                  <FaMoon aria-hidden="true" />
                </span>
              </div>
              <span className="h-6 w-6 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] text-white text-[9.5px] font-bold inline-flex items-center justify-center">
                SK
              </span>
            </div>
          </div>

          {/* Center Welcome Stage */}
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 text-center gap-4">
            <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#E0E7FF] dark:from-[#162447] dark:to-[#0E2A4D] flex items-center justify-center shadow-[0_12px_32px_-12px_rgba(37,99,235,0.38)]">
              <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none" aria-hidden="true">
                <circle cx="18" cy="18" r="12" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="4 4" strokeOpacity="0.65" />
                <path
                  d="M18 7.5l2.5 8L28.5 18l-8 2.5L18 28.5l-2.5-8L7.5 18l8-2.5L18 7.5z"
                  fill="url(#pulseSparkGrad2)"
                />
                <defs>
                  <linearGradient id="pulseSparkGrad2" x1="8" y1="8" x2="28" y2="28">
                    <stop stopColor="#2563EB" />
                    <stop offset="1" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="space-y-1.5">
              <h5 className={`text-xl sm:text-[24px] font-bold tracking-[-0.02em] ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                Hey! What can we solve today?
              </h5>
              <p className={`text-xs max-w-md mx-auto ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                Real-time streaming replies, knowledge retrieval, and seamless human handoff.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {promptChips.map((chip) => {
                const ChipIcon = chip.icon;
                return (
                  <span
                    key={chip.label}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-medium ${dark
                      ? 'border-white/10 bg-white/[0.04] text-[#C4C5D7]'
                      : 'border-slate-200/90 bg-slate-50 text-slate-700'
                      }`}
                  >
                    <ChipIcon className="text-[10px] text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                    <span>{chip.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Bottom Composer */}
          <div className="px-5 pb-5">
            <div
              className={`rounded-2xl border p-2.5 flex flex-col gap-2 ${dark ? 'bg-[#071A31] border-white/10' : 'bg-[#F1F5F9]/85 border-slate-200/80'
                }`}
            >
              <div
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 ${dark ? 'bg-[#05182F] border-white/10' : 'bg-white border-slate-200/90 shadow-2xs'
                  }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FaMagic className="text-[11px] text-[#2563EB] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span className="text-xs text-slate-400 truncate">Ask anything or pick a prompt...</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={`h-7 w-7 rounded-full inline-flex items-center justify-center text-[11px] ${dark ? 'bg-white/[0.06] text-[#94A3B8]' : 'bg-slate-100 text-slate-500'}`}>
                    <FaMicrophone aria-hidden="true" />
                  </span>
                  <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white inline-flex items-center justify-center text-[10px] shadow-sm">
                    <FaPaperPlane aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-1.5 text-[10px] text-slate-400">
                <span>Press Enter to send</span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-medium ${dark ? 'border-white/10 bg-[#05182F] text-slate-300' : 'border-slate-200 bg-white text-slate-600'
                    }`}
                >
                  <FaRedo className="text-[8px]" aria-hidden="true" />
                  <span>Reset</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Chatbot Widget — Crisp Modern "Velo AI" Embeddable Widget Preview */
function EmbedWidgetPreview({ dark }) {
  return (
    <div
      className={`w-full shrink-0 overflow-hidden rounded-2xl border shadow-[0_20px_50px_-24px_rgba(11,28,48,0.2)] ${dark ? 'border-white/10 bg-[#05182F]' : 'border-slate-200/90 bg-white'
        }`}
    >
      <BrowserChrome url="northstar-app.io/pricing" badge="Embeddable Widget" badgeTone="emerald" dark={dark} />

      {/* Clean Airy Mocked Host Site + Open Floating Widget */}
      <div
        className={`relative px-4 sm:px-8 py-5 sm:py-8 overflow-hidden flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 sm:gap-8 ${dark
          ? 'bg-[radial-gradient(ellipse_at_top_left,#0E284B_0%,#05162B_55%,#031021_100%)]'
          : 'bg-[radial-gradient(ellipse_at_top_left,#EEF4FF_0%,#F8FAFC_55%,#F1F5F9_100%)]'
          }`}
      >
        {/* Left: Refined Integration Overview & Code Snippet */}
        <div className="w-full lg:flex-1 flex flex-col gap-5 pt-0.5 min-w-0">
          {/* Minimal Host Site Header Strip */}
          <div className={`flex items-center justify-between gap-3 pb-3.5 border-b ${dark ? 'border-white/[0.08]' : 'border-slate-200/80'}`}>
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#0F172A] to-[#334155] dark:from-[#38BDF8] dark:to-[#1D4ED8] inline-flex items-center justify-center shadow-xs">
                <FaLayerGroup className="text-[11px] text-white" aria-hidden="true" />
              </span>
              <span className={`text-[13px] font-bold tracking-tight ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                Northstar Cloud
              </span>
            </div>
            <div className={`hidden sm:flex items-center gap-4 text-[11px] font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              <span>Product</span>
              <span className={dark ? 'text-[#B7C4FF] font-semibold' : 'text-[#1D4ED8] font-semibold'}>Embed SDK</span>
              <span>Docs</span>
            </div>
          </div>

          {/* Crisp Title Block */}
          <div className="flex flex-col gap-2.5">
            <span
              className={`w-fit inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-semibold border ${dark
                ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-300'
                : 'bg-emerald-50 border-emerald-200/80 text-emerald-700'
                }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              Live on third-party host site
            </span>

            <h5 className={`text-2xl sm:text-[26px] font-bold leading-[1.18] tracking-[-0.025em] ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
              Embed once. Instant AI support everywhere.
            </h5>
            <p className={`text-xs sm:text-[13.5px] leading-relaxed max-w-md ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
              Drops cleanly into any website with an isolated Shadow DOM bundle — zero stylesheet leaks and real-time branding sync.
            </p>
          </div>

          {/* Elevated 3-Item Feature Grid with Proper Icon Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              {
                title: 'Shadow DOM',
                desc: 'Isolated styles',
                icon: FaShieldAlt,
                iconBg: dark ? 'bg-[#1D4ED8]/20 text-[#B7C4FF]' : 'bg-[#EFF6FF] text-[#1D4ED8]',
              },
              {
                title: 'PostMessage',
                desc: 'Typed host bridge',
                icon: FaPlug,
                iconBg: dark ? 'bg-emerald-500/20 text-emerald-300' : 'bg-[#ECFDF5] text-[#047857]',
              },
              {
                title: 'Live Theme',
                desc: 'Instant sync',
                icon: FaMagic,
                iconBg: dark ? 'bg-indigo-500/20 text-indigo-300' : 'bg-[#EEF2FF] text-[#4F46E5]',
              },
            ].map((feat) => {
              const FeatIcon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`rounded-xl border p-3 flex flex-col gap-2 ${dark
                    ? 'bg-[#071A31]/85 border-white/[0.08]'
                    : 'bg-white border-slate-200/85 shadow-[0_4px_14px_-8px_rgba(11,28,48,0.08)]'
                    }`}
                >
                  <span className={`h-8 w-8 rounded-lg inline-flex items-center justify-center ${feat.iconBg}`}>
                    <FeatIcon className="text-[13px]" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className={`text-[12px] font-bold ${dark ? 'text-white' : 'text-[#0B1C30]'}`}>
                      {feat.title}
                    </p>
                    <p className={`text-[10.5px] mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Crisp Editor-Style Embed Script Card */}
          <div className="overflow-hidden rounded-xl bg-[#0B1528] border border-white/10 shadow-[0_14px_30px_-14px_rgba(11,28,48,0.45)]">
            <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-white/[0.08] bg-white/[0.03]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                  <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                  <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                </div>
                <span className="font-mono text-[10px] text-slate-400 ml-1">index.html</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-[9.5px] font-semibold">
                4.2 KB gzip
              </span>
            </div>
            <pre className="px-3.5 py-3 font-mono text-[11px] leading-[1.6] text-sky-200 overflow-x-auto [scrollbar-width:none]">
              <span className="text-slate-500">&lt;</span>
              <span className="text-indigo-300">script</span>
              <span className="text-slate-300"> src</span>
              <span className="text-slate-500">=</span>
              <span className="text-emerald-300">&quot;https://cdn.velo.ai/widget.js&quot;</span>
              {'\n'}
              <span className="text-slate-300">  data-workspace</span>
              <span className="text-slate-500">=</span>
              <span className="text-amber-300">&quot;ws_live_94k&quot;</span>
              <span className="text-indigo-300"> async</span>
              <span className="text-slate-500"> /&gt;</span>
            </pre>
          </div>
        </div>

        {/* Right: Realistically Stacked Floating Widget + Launcher Below */}
        <div className="w-full max-w-[355px] shrink-0 flex flex-col items-end gap-3">
          {/* Open Widget Popup */}
          <div
            className={`w-full overflow-hidden rounded-[22px] border shadow-[0_28px_60px_-18px_rgba(11,28,48,0.28)] flex flex-col ${dark ? 'border-white/15 bg-[#0A192F]' : 'border-slate-200/90 bg-white'
              }`}
          >
            {/* Refined Widget Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9] text-white">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-9 w-9 rounded-full bg-white text-[#1D4ED8] inline-flex items-center justify-center shrink-0 shadow-sm">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path d="M12 3l2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1L12 3z" fill="currentColor" />
                  </svg>
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[14px] font-bold tracking-tight truncate">Velo AI</span>
                    <span className="h-2 w-2 rounded-full bg-[#4ADE80] ring-2 ring-white/30 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-[10.5px] text-white/85 truncate mt-0.5">
                    Online · Replies in &lt; 10s
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <span className="h-7 w-7 rounded-full bg-white/15 inline-flex items-center justify-center text-white/90">
                  <FaMinus className="text-[10px]" aria-hidden="true" />
                </span>
                <span className="h-7 w-7 rounded-full bg-white/15 inline-flex items-center justify-center text-white/90">
                  <FaTimes className="text-[11px]" aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Clean Bright/Dark Airy Conversation Area */}
            <div
              className={`relative px-3.5 py-4 flex flex-col gap-3 overflow-hidden ${dark
                ? 'bg-[radial-gradient(circle_at_top_right,#12294A_0%,#0A192F_70%)]'
                : 'bg-[radial-gradient(circle_at_top_right,#EFF6FF_0%,#F8FAFC_65%,#FFFFFF_100%)]'
                }`}
            >
              {/* Subtle Clean Geometric Accent Arc */}
              <svg
                viewBox="0 0 360 120"
                className="pointer-events-none absolute -bottom-2 left-0 right-0 w-full opacity-40"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 70 C 90 15, 220 115, 360 40 L 360 120 L 0 120 Z"
                  fill={dark ? 'rgba(56,189,248,0.14)' : 'rgba(29,78,216,0.06)'}
                />
                <path
                  d="M0 90 C 120 40, 250 115, 360 65"
                  fill="none"
                  stroke={dark ? 'rgba(110,231,183,0.28)' : 'rgba(16,185,129,0.22)'}
                  strokeWidth="1.5"
                />
              </svg>

              {/* Bot Greeting */}
              <div className="relative z-10 flex items-end gap-2">
                <span className="h-6 w-6 rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#0EA5E9] text-white inline-flex items-center justify-center shrink-0">
                  <FaBolt className="text-[9px]" aria-hidden="true" />
                </span>
                <div
                  className={`rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[11.5px] leading-snug max-w-[85%] border ${dark
                    ? 'bg-[#102644] border-white/10 text-slate-100'
                    : 'bg-white border-slate-200/80 text-[#0B1C30] shadow-xs'
                    }`}
                >
                  Hi! 👋 I&apos;m Velo, your AI assistant. Ask me anything.
                </div>
              </div>

              {/* Quick Chips */}
              <div className="relative z-10 flex flex-wrap items-center gap-1.5 pl-8">
                {['Pricing plans', 'Book a demo'].map((q) => (
                  <span
                    key={q}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${dark
                      ? 'bg-[#1D4ED8]/20 border-[#B7C4FF]/25 text-[#B7C4FF]'
                      : 'bg-[#EFF6FF] border-blue-200/80 text-[#1D4ED8]'
                      }`}
                  >
                    {q}
                  </span>
                ))}
              </div>

              {/* User Bubble */}
              <div className="relative z-10 flex justify-end">
                <div className="rounded-2xl rounded-br-sm bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] px-3.5 py-2 text-[11.5px] font-medium text-white shadow-sm max-w-[82%]">
                  Can I customize the widget theme?
                </div>
              </div>

              {/* Bot Reply Card */}
              <div className="relative z-10 flex items-end gap-2">
                <span className="h-6 w-6 rounded-full bg-emerald-500 text-white inline-flex items-center justify-center shrink-0">
                  <FaCheck className="text-[9px]" aria-hidden="true" />
                </span>
                <div
                  className={`rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[11.5px] leading-snug max-w-[85%] border ${dark
                    ? 'bg-[#102644] border-emerald-400/25 text-slate-100'
                    : 'bg-white border-emerald-200/90 text-[#0B1C30] shadow-xs'
                    }`}
                >
                  Yes! Sync brand colors, launcher style &amp; dark mode live from Admin.
                </div>
              </div>
            </div>

            {/* Clean Composer Footer */}
            <div
              className={`px-3.5 pt-2.5 pb-3 border-t flex flex-col gap-2 ${dark ? 'bg-[#071A31] border-white/[0.08]' : 'bg-white border-slate-100'
                }`}
            >
              <div
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${dark ? 'bg-[#0A192F] border-white/10' : 'bg-slate-50 border-slate-200/90'
                  }`}
              >
                <FaPaperclip className="text-[11px] text-slate-400 shrink-0" aria-hidden="true" />
                <span className="flex-1 text-[11.5px] text-slate-400 truncate">Ask anything...</span>
                <span className="h-7 w-7 rounded-lg bg-[#1D4ED8] text-white inline-flex items-center justify-center shrink-0 shadow-xs">
                  <FaArrowUp className="text-[10px]" aria-hidden="true" />
                </span>
              </div>

              <div className={`flex items-center justify-between px-1 text-[10px] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                <span className="inline-flex items-center gap-1 font-medium">
                  <FaHistory className="text-[9px]" aria-hidden="true" />
                  <span>Recent threads</span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] dark:text-[#B7C4FF]">
                  <FaRedo className="text-[8.5px]" aria-hidden="true" />
                  <span>Clear</span>
                </span>
              </div>
            </div>
          </div>

          {/* Real-Position Launcher FAB directly below Widget */}
          <div
            className="h-12 w-12 rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#0EA5E9] text-white flex items-center justify-center shadow-[0_12px_26px_-8px_rgba(29,78,216,0.55)] ring-4 ring-white dark:ring-[#05182F]"
            aria-hidden="true"
          >
            <FaChevronDown className="text-sm" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BroadChatPreview({ projectId, dark }) {
  if (projectId === 'brn-admin') return <AdminDashboardPreview dark={dark} />;
  if (projectId === 'chatbot-channel') return <ChannelClientPreview dark={dark} />;
  if (projectId === 'chatbot-widget') return <EmbedWidgetPreview dark={dark} />;
  return null;
}
