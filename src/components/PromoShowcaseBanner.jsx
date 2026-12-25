import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../ThemeContext';

function RealisticCapAndBooks3D({ uid }) {
  return (
    <svg
      viewBox="0 0 240 220"
      className="h-56 w-56 drop-shadow-[0_18px_30px_rgba(15,23,42,0.18)]"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`orbit-${uid}`} x1="20" y1="60" x2="220" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`capBoard-${uid}`} x1="56" y1="42" x2="184" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B4252" />
          <stop offset="55%" stopColor="#1F2430" />
          <stop offset="100%" stopColor="#0F131C" />
        </linearGradient>
        <linearGradient id={`capCrown-${uid}`} x1="84" y1="82" x2="156" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2B313E" />
          <stop offset="100%" stopColor="#11151E" />
        </linearGradient>
        <linearGradient id={`blueCover-${uid}`} x1="54" y1="114" x2="186" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={`goldCover-${uid}`} x1="46" y1="142" x2="192" y2="172" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Soft ambient surface shadow */}
      <ellipse cx="122" cy="186" rx="76" ry="12" fill="rgba(15,23,42,0.10)" />

      {/* Back half of 3D blue orbit ring */}
      <path
        d="M34 128 C20 96, 66 56, 134 52 C190 48, 224 72, 212 104"
        stroke={`url(#orbit-${uid})`}
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Bottom Golden Hardcover Book */}
      <g>
        <path d="M46 150 L176 142 L192 156 L62 166 Z" fill={`url(#goldCover-${uid})`} />
        <path d="M46 150 L62 166 L62 184 L46 168 Z" fill="#B45309" />
        <path d="M62 166 L192 156 L192 174 L62 184 Z" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
        <path d="M66 172 L188 162" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M66 178 L188 168" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.2" />
      </g>

      {/* Top Royal-Blue Hardcover Book */}
      <g>
        <path d="M54 122 L172 115 L186 128 L68 136 Z" fill={`url(#blueCover-${uid})`} />
        <path d="M54 122 L68 136 L68 153 L54 139 Z" fill="#1E3A8A" />
        <path d="M68 136 L186 128 L186 145 L68 153 Z" fill="#F8FAFC" stroke="#2563EB" strokeWidth="1.4" />
        <path d="M72 142 L182 134" stroke="#93C5FD" strokeOpacity="0.65" strokeWidth="1.2" />
      </g>

      {/* Realistic Charcoal/Black Graduation Cap */}
      <g>
        <path d="M84 82 V108 C84 115 101 121 120 121 C139 121 156 115 156 108 V82 L120 96 Z" fill={`url(#capCrown-${uid})`} />
        <path d="M120 42 L56 68 L120 94 L184 68 Z" fill={`url(#capBoard-${uid})`} stroke="#475569" strokeWidth="1.2" />
        <circle cx="120" cy="68" r="3.5" fill="#FBBF24" />
        <path d="M120 68 L164 78 V110" stroke="#FBBF24" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M164 109 L159 122 H169 Z" fill="#F59E0B" />
      </g>

      {/* Front half of 3D blue orbit ring */}
      <path
        d="M212 104 C202 134, 150 162, 88 158 C56 156, 38 143, 34 128"
        stroke={`url(#orbit-${uid})`}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function PromoShowcaseBanner() {
  const { dark } = useTheme();
  const uid = useId().replace(/:/g, '');
  const swooshMainId = `swooshBlueMain-${uid}`;
  const swooshSoftId = `swooshSoftWave-${uid}`;
  const dotsTlId = `dots-tl-${uid}`;
  const dotsTrId = `dots-tr-${uid}`;

  return (
    <section
      aria-label="Frontend Craft & Services Showcase"
      className={`relative w-full lg:h-[520px] overflow-hidden transition-colors duration-300 ${dark
        ? 'bg-gradient-to-r from-[#070B16] via-[#0B1224] to-[#0F1B36] text-white border-y border-white/[0.06]'
        : 'bg-gradient-to-r from-[#FFFFFF] via-[#F8FBFF] to-[#EFF5FF] text-[#081B3E]'
        }`}
    >
      {/* Ambient Dark Mode Glows */}
      {dark && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-[15%] h-96 w-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.14) 0%, transparent 68%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-[32%] h-96 w-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(79,70,229,0.18) 0%, transparent 68%)' }}
          />
        </>
      )}

      {/* Desktop Composition Container (centered on wide monitors while outer gradient fills viewport) */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1440px] lg:block">
      {/* Right-Side Natural Developer at Laptop Photo (uncropped full laptop + desk, z-[2]) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-[56%] overflow-hidden lg:flex lg:items-end lg:justify-end">
        <img
          src="/images/hero-user-at-laptop.jpg"
          alt="Frontend developer building web applications on laptop"
          className={`h-full w-auto max-w-none object-contain object-right-bottom transition-all duration-300 ${dark ? 'brightness-[0.90] contrast-[1.06]' : ''
            }`}
          style={{
            WebkitMaskImage: dark
              ? 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.75) 12%, black 24%, black 90%, transparent 100%)'
              : 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 8%, black 16%, black 90%, transparent 100%)',
            maskImage: dark
              ? 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.75) 12%, black 24%, black 90%, transparent 100%)'
              : 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 8%, black 16%, black 90%, transparent 100%)',
          }}
        />
        {dark && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1224]/75 via-transparent to-[#070B16]/25"
          />
        )}
      </div>

      {/* Continuous Crisp Vector Blue Swoosh Curves Across Center (z-[3] upper curve stays left of laptop) */}
      <svg
        className="pointer-events-none absolute inset-0 z-[3] hidden h-full w-full lg:block"
        preserveAspectRatio="none"
        viewBox="0 0 1280 520"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={swooshMainId} x1="540" y1="0" x2="840" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={dark ? '#38BDF8' : '#3B82F6'} stopOpacity={dark ? '0.55' : '0.82'} />
            <stop offset="55%" stopColor="#2563EB" stopOpacity={dark ? '0.32' : '0.38'} />
            <stop offset="100%" stopColor={dark ? '#1E3A8A' : '#93C5FD'} stopOpacity={dark ? '0.08' : '0.06'} />
          </linearGradient>
          <linearGradient id={swooshSoftId} x1="360" y1="320" x2="760" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={dark ? '#0F172A' : '#EFF6FF'} stopOpacity={dark ? '0.75' : '0.92'} />
            <stop offset="50%" stopColor={dark ? '#1D4ED8' : '#BFDBFE'} stopOpacity={dark ? '0.32' : '0.65'} />
            <stop offset="100%" stopColor={dark ? '#38BDF8' : '#60A5FA'} stopOpacity={dark ? '0.18' : '0.22'} />
          </linearGradient>
        </defs>
        <path
          d="M535 520 C555 275, 655 110, 815 0 L740 0 C585 120, 500 295, 480 520 Z"
          fill={`url(#${swooshMainId})`}
        />
        <path
          d="M585 520 C605 280, 705 115, 865 0 L830 0 C670 120, 575 295, 555 520 Z"
          fill={dark ? '#38BDF8' : '#1D4ED8'}
          opacity={dark ? '0.14' : '0.16'}
        />
        <path
          d="M350 520 C400 385, 515 355, 605 425 C645 456, 672 490, 695 520 Z"
          fill={`url(#${swooshSoftId})`}
        />
      </svg>

      {/* Subtle Dot Grid Top-Left */}
      <svg
        className={`pointer-events-none absolute left-3 top-1 z-[2] h-24 w-16 ${dark ? 'text-sky-400/20' : 'text-[#BFDBFE]/75'}`}
        fill="currentColor"
        viewBox="0 0 60 100"
        aria-hidden="true"
      >
        <pattern id={dotsTlId} x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.8" />
        </pattern>
        <rect width="60" height="100" fill={`url(#${dotsTlId})`} />
      </svg>

      {/* Subtle Dot Grid Far-Right */}
      <svg
        className={`pointer-events-none absolute right-3 top-28 z-[2] hidden h-24 w-12 lg:block ${dark ? 'text-sky-400/20' : 'text-blue-200/75'}`}
        fill="currentColor"
        viewBox="0 0 48 100"
        aria-hidden="true"
      >
        <pattern id={dotsTrId} x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.7" />
        </pattern>
        <rect width="48" height="100" fill={`url(#${dotsTrId})`} />
      </svg>

      {/* Center Floating 3D Cap & Books */}
      <div className="pointer-events-none absolute left-[45.5%] top-[102px] z-[5] hidden lg:block">
        <RealisticCapAndBooks3D uid={uid} />
      </div>

      {/* 3 Floating Circular Skill Badges */}
      <div
        className={`pointer-events-none absolute left-[61.5%] top-[86px] z-[6] hidden h-14 w-14 items-center justify-center rounded-full lg:flex ${dark
          ? 'bg-[#121C36]/95 text-[#38BDF8] shadow-[0_10px_25px_rgba(0,0,0,0.45)] ring-1 ring-sky-400/30'
          : 'bg-white text-[#0066FF] shadow-lg shadow-blue-900/10 ring-1 ring-blue-100/80'
          }`}
        aria-hidden="true"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
          />
        </svg>
      </div>
      <div
        className={`pointer-events-none absolute left-[64.5%] top-[170px] z-[6] hidden h-14 w-14 items-center justify-center rounded-full lg:flex ${dark
          ? 'bg-[#121C36]/95 text-[#38BDF8] shadow-[0_10px_25px_rgba(0,0,0,0.45)] ring-1 ring-sky-400/30'
          : 'bg-white text-[#0066FF] shadow-lg shadow-blue-900/10 ring-1 ring-blue-100/80'
          }`}
        aria-hidden="true"
      >
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="3" fill={dark ? '#38BDF8' : '#0066FF'} />
          <path d="M10 9.5l5 2.5-5 2.5v-5z" fill={dark ? '#0B1224' : '#ffffff'} />
        </svg>
      </div>
      <div
        className={`pointer-events-none absolute left-[61.8%] top-[256px] z-[6] hidden h-14 w-14 items-center justify-center rounded-full lg:flex ${dark
          ? 'bg-[#121C36]/95 text-[#38BDF8] shadow-[0_10px_25px_rgba(0,0,0,0.45)] ring-1 ring-sky-400/30'
          : 'bg-white text-[#0066FF] shadow-lg shadow-blue-900/10 ring-1 ring-blue-100/80'
          }`}
        aria-hidden="true"
      >
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 19h16v2H4v-2zm2-4h2v3H6v-3zm5-3h2v6h-2v-6zm5-4h2v10h-2V8z" />
          <path
            d="M5 12l5-4 3 2 5-5"
            stroke={dark ? '#38BDF8' : '#0066FF'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
      </div>

      {/* Left + Mobile/Tablet Responsive Content Container */}
      <div className="relative z-10 mx-auto flex max-w-container flex-col gap-7 px-4 py-8 sm:px-6 sm:py-10 md:flex-row md:items-center md:justify-between md:gap-8 lg:h-full lg:justify-start lg:px-8 lg:py-0">
        <div className="relative flex w-full flex-col items-start md:w-[56%] lg:w-full lg:max-w-[540px]">
          {/* Main Headline */}
          <h2
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            className={`w-full text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[44px] md:text-[42px] lg:text-[48px] ${dark ? 'text-white' : 'text-[#081B3E]'
              }`}
          >
            Build Ideas.
            <br />
            <span className="relative inline-block">
              <span
                className={`bg-clip-text text-transparent ${dark
                  ? 'bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]'
                  : 'bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]'
                  }`}
              >
                Ship
              </span>
              <svg
                className="absolute -bottom-2 left-0 h-2.5 w-[146%]"
                viewBox="0 0 240 14"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`shipSwoosh-${uid}`} x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor={dark ? '#60A5FA' : '#1E3A8A'} />
                    <stop offset="52%" stopColor={dark ? '#3B82F6' : '#2563EB'} />
                    <stop offset="100%" stopColor={dark ? '#FB923C' : '#EA580C'} />
                  </linearGradient>
                </defs>
                <path d="M2 12C64 2 148 1 236 8C152 4 72 7 2 12Z" fill={`url(#shipSwoosh-${uid})`} />
              </svg>
            </span>{' '}
            Your Vision.
          </h2>

          {/* Subtitle */}
          <p
            style={{ marginTop: '24px' }}
            className={`max-w-[520px] text-[14.5px] leading-[1.6] sm:text-[15.5px] lg:text-[16px] ${dark ? 'text-slate-300' : 'text-[#1E293B]'
              }`}
          >
            Crafting responsive interfaces, interactive web apps,
            <br className="hidden sm:inline" /> and scalable frontend systems that stand out.
          </p>

          <div className="mt-6 sm:mt-7">
            {/* Primary CTA Button (hidden on mobile) */}
            <div className="hidden sm:block">
              <Link
                to="/services"
                style={{ color: '#ffffff' }}
                className="group inline-flex items-center gap-3.5 rounded-full py-2 pl-5 pr-2 text-[14px] sm:text-[15px] sm:pl-6 font-bold bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C] shadow-[0_10px_28px_-4px_rgba(30,58,138,0.42)] transition hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_14px_30px_-4px_rgba(234,88,12,0.38)]"
              >
                <span className="text-white">Explore Services</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1E3A8A] transition-transform group-hover:translate-x-0.5">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Bottom Trust Row */}
            <div className={`mt-5 flex flex-nowrap items-center justify-between gap-2 text-[10.5px] font-semibold sm:flex-wrap sm:justify-start sm:gap-6 sm:text-[13px] lg:gap-8 ${dark ? 'text-slate-200' : 'text-[#0F172A]'}`}>
              <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                <span
                  className={`flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full ${dark
                    ? 'bg-sky-500/15 text-[#38BDF8] ring-1 ring-sky-400/25'
                    : 'bg-[#E6F0FF] text-[#0066FF]'
                    }`}
                >
                  <svg className="h-3.5 w-3.5 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"
                    />
                  </svg>
                </span>
                <span className="leading-tight whitespace-nowrap">
                  Scalable
                  <br />
                  Architecture
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                <span
                  className={`flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full ${dark
                    ? 'bg-sky-500/15 text-[#38BDF8] ring-1 ring-sky-400/25'
                    : 'bg-[#E6F0FF] text-[#0066FF]'
                    }`}
                >
                  <svg className="h-3.5 w-3.5 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2a7 7 0 00-4.5 12.35V22l4.5-2.25L16.5 22v-7.65A7 7 0 0012 2zm0 9.5l-2.1 1.1.4-2.34-1.7-1.66 2.35-.34L12 6.1l1.05 2.16 2.35.34-1.7 1.66.4 2.34L12 11.5z" />
                  </svg>
                </span>
                <span className="whitespace-nowrap">Quality Driven</span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                <span
                  className={`flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full ${dark
                    ? 'bg-sky-500/15 text-[#38BDF8] ring-1 ring-sky-400/25'
                    : 'bg-[#E6F0FF] text-[#0066FF]'
                    }`}
                >
                  <svg className="h-3.5 w-3.5 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 13v-2a8 8 0 0116 0v2m-14 0a2 2 0 00-2 2v1a2 2 0 002 2h1v-5H6zm12 0h-1v5h1a2 2 0 002-2v-1a2 2 0 00-2-2zm-6 7h3a2 2 0 002-2v-1"
                    />
                  </svg>
                </span>
                <span className="whitespace-nowrap">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Clean Responsive Visual Card */}
        <div
          className={`relative w-full overflow-hidden rounded-2xl md:w-[44%] lg:hidden ${dark
            ? 'bg-transparent'
            : 'border border-blue-100 bg-white shadow-lg shadow-blue-900/10'
            }`}
        >
          <div className="relative w-full overflow-hidden rounded-2xl">
            <img
              src="/images/hero-user-at-laptop.jpg"
              alt="Frontend developer building web applications on laptop"
              className={`block h-auto w-full object-contain ${dark ? 'brightness-[0.92] contrast-[1.06]' : ''}`}
              style={
                dark
                  ? {
                      WebkitMaskImage:
                        'linear-gradient(to right, transparent 0%, black 14%, black 92%, transparent 100%)',
                      maskImage:
                        'linear-gradient(to right, transparent 0%, black 14%, black 92%, transparent 100%)',
                    }
                  : undefined
              }
            />
            {dark && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B16]/55 via-transparent to-transparent"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
