import { useId } from 'react';

export const FEATURE_IMAGE_PATHS = {
  'mcp-integrations': '/images/features/mcp-integrations.jpg',
  'mcp-notifications': '/images/features/mcp-notifications.jpg',
  'billing-plans': '/images/features/billing-plans.jpg',
  'theme-system': '/images/features/theme-system.jpg',
  'streaming-replies': '/images/features/streaming-replies.jpg',
  'knowledge-base': '/images/features/knowledge-base.jpg',
  'live-agent-hitl': '/images/features/live-agent-hitl.jpg',
  'agent-onboarding': '/images/features/agent-onboarding.jpg',
  'workflow-studio': '/images/features/workflow-studio.jpg',
  'rich-payloads': '/images/features/rich-payloads.jpg',
  'elicitation-forms': '/images/features/elicitation-forms.jpg',
};

export const FEATURE_HOVER_IMAGE_PATHS = {
  'mcp-integrations': '/images/features/mcp-integrations-alt.jpg',
  'mcp-notifications': '/images/features/mcp-notifications-alt.jpg',
  'billing-plans': '/images/features/billing-plans-alt.jpg',
  'theme-system': '/images/features/theme-system-alt.jpg',
  'knowledge-base': '/images/features/knowledge-base-alt.jpg',
  'live-agent-hitl': '/images/features/live-agent-hitl-alt.jpg',
  'workflow-studio': '/images/features/workflow-studio-alt.jpg',
  'rich-payloads': '/images/features/rich-payloads-alt.jpg',
  'voice-interaction': '/images/features/voice-interaction-alt.jpg',
  'elicitation-forms': '/images/features/elicitation-forms-alt.jpg',
  'auth-iam': '/images/features/auth-iam-alt.jpg',
  'cost-analytics': '/images/features/cost-analytics-alt.jpg',
};

export const FEATURE_HOVER_SVG_IDS = new Set([
  'developer-portal',
  'streaming-replies',
  'agent-onboarding',
  'channels-embed',
]);

function renderStudioScene(id, uid, dark) {
  const cardBg = dark ? '#0F1E36' : '#FFFFFF';
  const cardStroke = dark ? '#243B5E' : '#DCE4F2';
  const mutedLine = dark ? '#47628A' : '#CBD5E1';
  const textPrimary = dark ? '#E2E8F0' : '#0F172A';
  const dropId = `drop-${uid}`;
  const orbGradId = `orb-${uid}`;
  const areaGradId = `area-${uid}`;

  switch (id) {
    case 'developer-portal':
      return (
        <>
          <rect x="10" y="14" width="76" height="78" rx="8" fill="#0F172A" stroke="#1E293B" strokeWidth="1.2" />
          <circle cx="18" cy="21" r="2" fill="#FF5F56" />
          <circle cx="24" cy="21" r="2" fill="#FFBD2E" />
          <circle cx="30" cy="21" r="2" fill="#27C93F" />
          <text x="16" y="34" fontSize="6" fontWeight="700" fontFamily="monospace" fill="#94A3B8">API Keys</text>
          <rect x="16" y="40" width="60" height="8" rx="2.5" fill="#1E293B" />
          <text x="20" y="45.8" fontSize="5.2" fontFamily="monospace" fill="#34D399">sk_live_••••92af</text>
          <rect x="16" y="52" width="60" height="8" rx="2.5" fill="#1E293B" />
          <text x="20" y="57.8" fontSize="5.2" fontFamily="monospace" fill="#60A5FA">sk_test_••••41c0</text>
          <rect x="16" y="65" width="42" height="4" rx="2" fill="#475569" />
          <rect x="16" y="73" width="54" height="4" rx="2" fill="#334155" />

          <rect x="76" y="20" width="54" height="32" rx="7" fill={cardBg} stroke="#6EE7B7" strokeWidth="1.1" />
          <text x="83" y="30" fontSize="5.3" fontWeight="700" fill="#059669">Webhooks</text>
          <path d="M82 44 L92 38 L102 42 L114 33 L124 37" fill="none" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />

          <rect x="76" y="58" width="54" height="30" rx="7" fill={cardBg} stroke={cardStroke} strokeWidth="1.1" />
          <rect x="82" y="64" width="12" height="14" rx="2.5" fill="#DBEAFE" />
          <text x="98" y="71" fontSize="5.5" fontWeight="700" fill={textPrimary}>REST Docs</text>
          <rect x="98" y="75" width="24" height="3" rx="1.5" fill={mutedLine} />
        </>
      );

    case 'voice-interaction':
      return (
        <>
          <defs>
            <linearGradient id={orbGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <filter id={dropId} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.18" />
            </filter>
          </defs>
          <rect width="140" height="106" fill="#F2F8FF" />
          <rect x="12" y="18" width="116" height="70" rx="12" fill="#0F172A" filter={`url(#${dropId})`} />
          <circle cx="38" cy="53" r="19" fill="#1D4ED8" fillOpacity="0.22" />
          <circle cx="38" cy="53" r="13.5" fill={`url(#${orbGradId})`} />
          <rect x="35.5" y="45.5" width="5" height="9.5" rx="2.5" fill="#FFFFFF" />
          <path d="M32.5 53 a5.5 5.5 0 0 0 11 0" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />

          {[16, 28, 40, 22, 34, 24, 14].map((h, i) => (
            <rect
              key={i}
              x={64 + i * 7.8}
              y={53 - h / 2}
              width="4.2"
              height={h}
              rx="2.1"
              fill={i % 2 === 0 ? '#38BDF8' : '#818CF8'}
            />
          ))}
          <circle cx="116" cy="28" r="3" fill="#10B981" />
        </>
      );

    case 'channels-embed':
      return (
        <>
          <defs>
            <linearGradient id={orbGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
            <filter id={dropId} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.12" />
            </filter>
          </defs>
          <rect width="140" height="106" fill="#F2FBF6" />
          <rect x="12" y="16" width="96" height="64" rx="10" fill="#FFFFFF" filter={`url(#${dropId})`} />
          <rect x="18" y="24" width="84" height="19" rx="5.5" fill="#0F172A" />
          <circle cx="25" cy="33.5" r="2.2" fill="#10B981" />
          <rect x="31" y="31.5" width="44" height="4" rx="2" fill="#34D399" />
          <rect x="80" y="31.5" width="16" height="4" rx="2" fill="#60A5FA" />
          <rect x="18" y="51" width="60" height="4.5" rx="2.25" fill="#CBD5E1" />
          <rect x="18" y="60" width="42" height="4.5" rx="2.25" fill="#E2E8F0" />

          <circle cx="110" cy="72" r="16" fill={`url(#${orbGradId})`} filter={`url(#${dropId})`} />
          <rect x="102.5" y="66.5" width="15" height="10" rx="3" fill="#FFFFFF" />
          <path d="M106 76.5 L104 80 L109 76.5" fill="#FFFFFF" />
        </>
      );

    case 'auth-iam':
      return (
        <>
          <defs>
            <linearGradient id={orbGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#4338CA" />
            </linearGradient>
            <filter id={dropId} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.11" />
            </filter>
          </defs>
          <rect width="140" height="106" fill="#FDF5F8" />
          <rect x="14" y="16" width="112" height="74" rx="11" fill="#FFFFFF" filter={`url(#${dropId})`} />
          <path
            d="M40 31 L55 37 V51 C55 60.5 47.5 67.5 40 71 C32.5 67.5 25 60.5 25 51 V37 Z"
            fill={`url(#${orbGradId})`}
          />
          <path d="M35.5 51 L38.8 54.5 L45 47.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="64" y="27" width="52" height="14" rx="5" fill="#EEF2FF" />
          <text x="90" y="36" textAnchor="middle" fontSize="5.8" fontWeight="700" fill="#3730A3">RBAC</text>
          <rect x="64" y="46" width="52" height="14" rx="5" fill="#ECFDF5" />
          <text x="90" y="55" textAnchor="middle" fontSize="5.8" fontWeight="700" fill="#047857">OTP Lock</text>
          <rect x="64" y="65" width="52" height="13" rx="5" fill="#FFF1F2" />
          <rect x="72" y="70" width="36" height="3.2" rx="1.6" fill="#FB7185" fillOpacity="0.7" />
        </>
      );

    default:
      return (
        <>
          <defs>
            <linearGradient id={areaGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
            </linearGradient>
            <filter id={dropId} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.11" />
            </filter>
          </defs>
          <rect width="140" height="106" fill="#FFFDF5" />
          <rect x="12" y="15" width="116" height="76" rx="11" fill="#FFFFFF" filter={`url(#${dropId})`} />
          <rect x="20" y="23" width="44" height="14" rx="5" fill="#ECFDF5" />
          <text x="42" y="32" textAnchor="middle" fontSize="5.8" fontWeight="800" fill="#047857">ROI +34%</text>
          <rect x="70" y="23" width="50" height="14" rx="5" fill="#EEF2FF" />
          <text x="95" y="32" textAnchor="middle" fontSize="5.8" fontWeight="700" fill="#1D4ED8">Tokens</text>

          <path d="M20 79 L44 65 L68 69 L94 49 L118 40 V82 H20 Z" fill={`url(#${areaGradId})`} />
          <path d="M20 79 L44 65 L68 69 L94 49 L118 40" fill="none" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="94" cy="49" r="3" fill="#4F46E5" />
          <circle cx="118" cy="40" r="3.2" fill="#10B981" />
        </>
      );
  }
}

function renderHoverScene(id, uid, dark) {
  const dropId = `hdrop-${uid}`;
  const gradId = `hgrad-${uid}`;

  switch (id) {
    case 'developer-portal':
      return (
        <>
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <filter id={dropId} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="140" height="106" fill={dark ? '#071722' : '#F2FBF7'} />

          {/* Dark REST / Webhook Explorer Card */}
          <rect x="10" y="13" width="120" height="44" rx="8" fill="#0F172A" filter={`url(#${dropId})`} />
          <rect x="17" y="21" width="24" height="10" rx="3.5" fill="#10B981" fillOpacity="0.22" />
          <text x="29" y="27.8" textAnchor="middle" fontSize="4.6" fontWeight="700" fontFamily="monospace" fill="#34D399">POST</text>
          <text x="46" y="27.8" fontSize="5.2" fontFamily="monospace" fill="#E2E8F0">/v1/webhooks/test</text>
          <rect x="17" y="36" width="52" height="3.2" rx="1.6" fill="#334155" />
          <rect x="17" y="43" width="38" height="3.2" rx="1.6" fill="#38BDF8" fillOpacity="0.7" />
          <rect x="86" y="35" width="36" height="12" rx="6" fill={`url(#${gradId})`} />
          <text x="104" y="42.8" textAnchor="middle" fontSize="4.8" fontWeight="700" fill="#FFFFFF">200 OK</text>

          {/* Webhook Delivery Log Rows */}
          <rect x="10" y="63" width="120" height="31" rx="8" fill={dark ? '#0F1E36' : '#FFFFFF'} filter={`url(#${dropId})`} />
          <circle cx="19" cy="73" r="2.2" fill="#10B981" />
          <text x="25" y="74.8" fontSize="4.8" fontWeight="600" fontFamily="monospace" fill={dark ? '#E2E8F0' : '#0F172A'}>agent.completed</text>
          <text x="122" y="74.8" textAnchor="end" fontSize="4.6" fontFamily="monospace" fill="#059669">42ms</text>

          <line x1="17" y1="79" x2="123" y2="79" stroke={dark ? '#1E314D' : '#E2E8F0'} strokeWidth="0.8" />

          <circle cx="19" cy="86" r="2.2" fill="#0EA5E9" />
          <text x="25" y="87.8" fontSize="4.8" fontWeight="600" fontFamily="monospace" fill={dark ? '#E2E8F0' : '#0F172A'}>key.rotated_live</text>
          <text x="122" y="87.8" textAnchor="end" fontSize="4.6" fontFamily="monospace" fill="#0284C7">18ms</text>
        </>
      );

    case 'streaming-replies':
      return (
        <>
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
            <filter id={dropId} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.12" />
            </filter>
          </defs>
          <rect width="140" height="106" fill={dark ? '#0B162C' : '#F4F6FF'} />
          <rect x="11" y="13" width="118" height="80" rx="10" fill={dark ? '#0F1E36' : '#FFFFFF'} filter={`url(#${dropId})`} />
          <circle cx="24" cy="26" r="6" fill={`url(#${gradId})`} />
          <path d="M24 23 l1 2.2 l2.2 0.8 l-2.2 0.8 l-1 2.2 l-1 -2.2 l-2.2 -0.8 l2.2 -0.8 z" fill="#FFFFFF" />
          <rect x="35" y="23" width="52" height="4" rx="2" fill={dark ? '#CBD5E1' : '#334155'} />
          <rect x="94" y="21" width="27" height="10" rx="5" fill="#ECFDF5" />
          <circle cx="100" cy="26" r="1.8" fill="#10B981" />
          <text x="110" y="28" textAnchor="middle" fontSize="4.6" fontWeight="700" fill="#047857">WS</text>

          <rect x="19" y="38" width="102" height="42" rx="6" fill="#0F172A" />
          <text x="26" y="49" fontSize="5" fontFamily="monospace" fill="#60A5FA">const</text>
          <text x="45" y="49" fontSize="5" fontFamily="monospace" fill="#E2E8F0">stream =</text>
          <text x="73" y="49" fontSize="5" fontFamily="monospace" fill="#34D399">await</text>
          <text x="92" y="49" fontSize="5" fontFamily="monospace" fill="#FBBF24">chat()</text>
          <rect x="26" y="55" width="58" height="3.2" rx="1.6" fill="#475569" />
          <rect x="26" y="62" width="44" height="3.2" rx="1.6" fill="#38BDF8" fillOpacity="0.85" />
          <rect x="73" y="61" width="2.6" height="5.5" rx="1" fill="#22D3EE" />
          <rect x="26" y="70" width="70" height="3.2" rx="1.6" fill="#334155" />

          <rect x="19" y="84" width="38" height="4" rx="2" fill={dark ? '#334155' : '#E2E8F0'} />
          <rect x="61" y="84" width="22" height="4" rx="2" fill="#818CF8" fillOpacity="0.6" />
        </>
      );

    case 'agent-onboarding':
      return (
        <>
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <filter id={dropId} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.11" />
            </filter>
          </defs>
          <rect width="140" height="106" fill={dark ? '#0B162C' : '#F3F6FF'} />
          <rect x="10" y="14" width="120" height="78" rx="10" fill={dark ? '#0F1E36' : '#FFFFFF'} filter={`url(#${dropId})`} />

          {/* Stepper Line */}
          <line x1="28" y1="32" x2="112" y2="32" stroke={dark ? '#243B5E' : '#DCE4F2'} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="28" y1="32" x2="88" y2="32" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />

          {[28, 56, 84].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="32" r="7" fill="#10B981" />
              <path d={`M${cx - 2.6} 32 l1.8 2 l3.4 -3.8`} fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
          <circle cx="112" cy="32" r="7.5" fill={`url(#${gradId})`} />
          <circle cx="112" cy="32" r="3" fill="#FFFFFF" />

          <text x="28" y="46" textAnchor="middle" fontSize="4.6" fontWeight="600" fill={dark ? '#94A3B8' : '#64748B'}>Role</text>
          <text x="56" y="46" textAnchor="middle" fontSize="4.6" fontWeight="600" fill={dark ? '#94A3B8' : '#64748B'}>Rules</text>
          <text x="84" y="46" textAnchor="middle" fontSize="4.6" fontWeight="600" fill={dark ? '#94A3B8' : '#64748B'}>KB</text>
          <text x="112" y="46" textAnchor="middle" fontSize="4.6" fontWeight="700" fill="#2563EB">Live</text>

          {/* Activated Agent Preview Card */}
          <rect x="20" y="54" width="100" height="29" rx="7" fill={dark ? '#162447' : '#F1F5FF'} stroke={dark ? '#2B4275' : '#D9E3FF'} strokeWidth="1" />
          <circle cx="34" cy="68.5" r="8" fill={`url(#${gradId})`} />
          <rect x="30.5" y="65.5" width="7" height="5.5" rx="1.6" fill="#FFFFFF" />
          <rect x="48" y="63" width="38" height="4" rx="2" fill={dark ? '#DCE1FF' : '#1E293B'} />
          <rect x="48" y="70" width="26" height="3.2" rx="1.6" fill={dark ? '#64748B' : '#94A3B8'} />
          <rect x="91" y="62.5" width="23" height="12" rx="6" fill="#10B981" />
          <text x="102.5" y="70" textAnchor="middle" fontSize="4.8" fontWeight="700" fill="#FFFFFF">Ready</text>
        </>
      );

    case 'channels-embed':
    default:
      return (
        <>
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <filter id={dropId} x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.12" />
            </filter>
          </defs>
          <rect width="140" height="106" fill={dark ? '#081D1A' : '#F1FBF7'} />
          <rect x="10" y="14" width="102" height="66" rx="9" fill={dark ? '#0F1E36' : '#FFFFFF'} filter={`url(#${dropId})`} />
          <circle cx="19" cy="22" r="2" fill="#FF5F56" />
          <circle cx="25" cy="22" r="2" fill="#FFBD2E" />
          <circle cx="31" cy="22" r="2" fill="#27C93F" />
          <rect x="64" y="18" width="40" height="9" rx="4.5" fill="#ECFDF5" />
          <text x="84" y="24" textAnchor="middle" fontSize="4.4" fontWeight="700" fill="#047857">channelToken</text>

          <rect x="17" y="32" width="88" height="24" rx="5.5" fill="#0F172A" />
          <text x="23" y="42" fontSize="4.8" fontFamily="monospace" fill="#34D399">&lt;script</text>
          <text x="48" y="42" fontSize="4.8" fontFamily="monospace" fill="#60A5FA">src=&quot;embed.js&quot;</text>
          <text x="23" y="50" fontSize="4.8" fontFamily="monospace" fill="#E2E8F0">token=&quot;ch_9f2a&quot;</text>
          <text x="72" y="50" fontSize="4.8" fontFamily="monospace" fill="#34D399">/&gt;</text>

          <rect x="17" y="62" width="52" height="11" rx="5" fill={dark ? '#162447' : '#F1F5F9'} />
          <text x="43" y="69" textAnchor="middle" fontSize="4.8" fontWeight="700" fill={dark ? '#93C5FD' : '#334155'}>Copy Snippet</text>

          {/* Floating Launcher Widget */}
          <circle cx="114" cy="76" r="15" fill={`url(#${gradId})`} filter={`url(#${dropId})`} />
          <rect x="106.5" y="70.5" width="15" height="9.5" rx="3" fill="#FFFFFF" />
          <path d="M110 80 L108.5 83.5 L113.5 80" fill="#FFFFFF" />
        </>
      );
  }
}

export default function ShippedFeatureVisual({
  id,
  title = 'Shipped feature preview',
  dark,
  className = '',
  hoverSwap = false,
  fit = 'cover',
  useHoverImage = false,
}) {
  const uid = useId().replace(/:/g, '');
  const primarySrc = FEATURE_IMAGE_PATHS[id];
  const hoverSrc = FEATURE_HOVER_IMAGE_PATHS[id];
  const hasHoverSvg = FEATURE_HOVER_SVG_IDS.has(id);
  const hasHoverAlt = Boolean(hoverSrc || hasHoverSvg);
  const imgFit = fit === 'contain' ? 'object-contain' : 'object-cover';

  const showAltInMain = useHoverImage && hasHoverAlt;

  return (
    <div
      className={`relative overflow-hidden rounded-xl border ${
        dark
          ? 'border-[#1E314D] bg-gradient-to-br from-[#071529] to-[#0B1E38]'
          : 'border-[#E2E8F0] bg-gradient-to-br from-[#F8FAFF] to-[#EEF2FF]/75'
      } ${className}`}
    >
      {/* Primary Layer */}
      <div
        className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hoverSwap && hasHoverAlt ? 'group-hover:-translate-y-4 group-hover:scale-[1.03]' : ''
        }`}
      >
        {showAltInMain ? (
          hoverSrc ? (
            <img
              src={hoverSrc}
              alt={`${title} alternate view`}
              loading="eager"
              decoding="async"
              className={`block h-full w-full ${imgFit} ${
                dark ? 'brightness-[0.94] contrast-[1.04]' : ''
              }`}
            />
          ) : (
            <svg viewBox="0 0 140 106" className="block h-full w-full" aria-hidden="true">
              {renderHoverScene(id, uid, dark)}
            </svg>
          )
        ) : primarySrc ? (
          <img
            src={primarySrc}
            alt={title}
            loading="eager"
            decoding="async"
            className={`block h-full w-full ${imgFit} ${
              dark ? 'brightness-[0.94] contrast-[1.04]' : ''
            }`}
          />
        ) : (
          <svg viewBox="0 0 140 106" className="block h-full w-full" aria-hidden="true">
            {renderStudioScene(id, uid, dark)}
          </svg>
        )}
      </div>

      {/* Topic-Matched Alternate View Sliding Up Smoothly From Bottom to Top on Card Hover */}
      {hoverSwap && hasHoverAlt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
        >
          {hoverSrc ? (
            <img
              src={hoverSrc}
              alt=""
              loading="eager"
              decoding="async"
              className={`block h-full w-full object-cover ${
                dark ? 'brightness-[0.94] contrast-[1.04]' : ''
              }`}
            />
          ) : (
            <svg viewBox="0 0 140 106" className="block h-full w-full" aria-hidden="true">
              {renderHoverScene(id, `${uid}-alt`, dark)}
            </svg>
          )}
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/60 via-slate-950/20 to-transparent flex items-end justify-between px-2.5 pb-2">
            <span className="text-[9.5px] font-semibold tracking-wide text-white/95">
              Preview Alt View
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
        </div>
      )}
    </div>
  );
}
