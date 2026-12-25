/**
 * 60fps GPU-composited rolling ocean wave ("leher") footer background.
 * Uses seamless double-period SVG sine waves animated strictly with translate3d.
 */
export function FooterBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ contain: 'paint' }}
      aria-hidden="true"
    >
      {/* Subtle sunlit horizon aura */}
      <div
        className="absolute inset-0 dark:opacity-75"
        style={{
          background:
            'radial-gradient(660px 300px at 88% 16%, rgba(56, 189, 248, 0.14), transparent 72%), radial-gradient(480px 240px at 78% 10%, rgba(234, 88, 12, 0.06), transparent 70%), radial-gradient(520px 280px at 10% 10%, rgba(30, 58, 138, 0.06), transparent 70%)',
        }}
      />

      {/* Rolling 3D Sea Wave Layers anchored across bottom */}
      <div className="sea-waves-stage">
        {/* 1. Back Horizon Wave (drifts right-to-left) */}
        <div className="sea-wave-bob sea-wave-bob-back">
          <svg
            viewBox="0 0 2880 260"
            preserveAspectRatio="none"
            className="sea-wave-svg sea-wave-flow-back"
          >
            <defs>
              <linearGradient
                id="portfolioLeherBackGrad"
                x1="0"
                y1="60"
                x2="0"
                y2="260"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.14" />
                <stop offset="55%" stopColor="#2563EB" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.16" />
              </linearGradient>
            </defs>
            <path
              d="M0 106 C180 60 540 60 720 106 C900 152 1260 152 1440 106 C1620 60 1980 60 2160 106 C2340 152 2700 152 2880 106 L2880 260 L0 260 Z"
              fill="url(#portfolioLeherBackGrad)"
            />
            <path
              d="M0 106 C180 60 540 60 720 106 C900 152 1260 152 1440 106 C1620 60 1980 60 2160 106 C2340 152 2700 152 2880 106"
              fill="none"
              stroke="#93C5FD"
              strokeOpacity="0.42"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* 2. Mid Rolling Wave (counter-drifts left-to-right at 720px wavelength) */}
        <div className="sea-wave-bob sea-wave-bob-mid">
          <svg
            viewBox="0 0 2880 260"
            preserveAspectRatio="none"
            className="sea-wave-svg sea-wave-flow-mid"
          >
            <defs>
              <linearGradient
                id="portfolioLeherMidGrad"
                x1="0"
                y1="90"
                x2="0"
                y2="260"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
                <stop offset="50%" stopColor="#2563EB" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.22" />
              </linearGradient>
            </defs>
            <path
              d="M0 142 C90 102 270 102 360 142 C450 182 630 182 720 142 C810 102 990 102 1080 142 C1170 182 1350 182 1440 142 C1530 102 1710 102 1800 142 C1890 182 2070 182 2160 142 C2250 102 2430 102 2520 142 C2610 182 2790 182 2880 142 L2880 260 L0 260 Z"
              fill="url(#portfolioLeherMidGrad)"
            />
            <path
              d="M0 142 C90 102 270 102 360 142 C450 182 630 182 720 142 C810 102 990 102 1080 142 C1170 182 1350 182 1440 142 C1530 102 1710 102 1800 142 C1890 182 2070 182 2160 142 C2250 102 2430 102 2520 142 C2610 182 2790 182 2880 142"
              fill="none"
              stroke="#E0F2FE"
              strokeOpacity="0.78"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* 3. Foreground Asymmetric Ocean Leher with Luminous Foam Crest */}
        <div className="sea-wave-bob sea-wave-bob-front">
          <svg
            viewBox="0 0 2880 260"
            preserveAspectRatio="none"
            className="sea-wave-svg sea-wave-flow-front"
          >
            <defs>
              <linearGradient
                id="portfolioLeherFrontGrad"
                x1="0"
                y1="125"
                x2="0"
                y2="260"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.18" />
                <stop offset="48%" stopColor="#2563EB" stopOpacity="0.17" />
                <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.24" />
              </linearGradient>
              <linearGradient
                id="portfolioLeherCrestGlow"
                x1="0"
                y1="0"
                x2="2880"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                <stop offset="25%" stopColor="#BAE6FD" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.85" />
                <stop offset="75%" stopColor="#FDBA74" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <path
              d="M0 172 C160 132 460 132 640 172 C820 212 1280 212 1440 172 C1600 132 1900 132 2080 172 C2260 212 2720 212 2880 172 L2880 260 L0 260 Z"
              fill="url(#portfolioLeherFrontGrad)"
            />
            <path
              d="M0 172 C160 132 460 132 640 172 C820 212 1280 212 1440 172 C1600 132 1900 132 2080 172 C2260 212 2720 212 2880 172"
              fill="none"
              stroke="url(#portfolioLeherCrestGlow)"
              strokeWidth="2.4"
            />
            {/* Secondary inner ripple shimmer */}
            <path
              d="M0 198 C160 162 460 162 640 198 C820 234 1280 234 1440 198 C1600 162 1900 162 2080 198 C2260 234 2720 234 2880 198"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.32"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      </div>

      {/* Soft top veil keeping all footer columns crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent md:from-white/55 md:via-white/10 dark:from-[#070B16]/45 dark:via-transparent md:dark:from-[#070B16]/75 md:dark:via-[#070B16]/25 dark:to-transparent" />
    </div>
  );
}

export default FooterBackground;
