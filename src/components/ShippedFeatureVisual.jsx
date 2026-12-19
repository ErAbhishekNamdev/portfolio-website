import { useId } from 'react';

const FEATURE_IMAGE_PATHS = {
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

export default function ShippedFeatureVisual({ id, title = 'Shipped feature preview', dark, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const imageSrc = FEATURE_IMAGE_PATHS[id];

  return (
    <div
      className={`overflow-hidden rounded-xl border ${
        dark
          ? 'border-[#1E314D] bg-gradient-to-br from-[#071529] to-[#0B1E38]'
          : 'border-[#E2E8F0] bg-gradient-to-br from-[#F8FAFF] to-[#EEF2FF]/75'
      } ${className}`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={title}
          loading="lazy"
          decoding="async"
          className={`block h-full w-full object-cover ${
            dark ? 'brightness-[0.93] contrast-[1.04]' : ''
          }`}
        />
      ) : (
        <svg viewBox="0 0 140 106" className="block h-full w-full" aria-hidden="true">
          {renderStudioScene(id, uid, dark)}
        </svg>
      )}
    </div>
  );
}
