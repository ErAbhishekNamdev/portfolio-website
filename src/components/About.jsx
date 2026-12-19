import { AnimatePresence, LayoutGroup, motion, useInView } from 'framer-motion';
import { useEffect, useId, useRef, useState } from 'react';
import {
  FaAws,
  FaBrain,
  FaBriefcase,
  FaChartLine,
  FaCode,
  FaCodeBranch,
  FaCubes,
  FaDatabase,
  FaDocker,
  FaFire,
  FaGitAlt,
  FaExternalLinkAlt,
  FaGithub,
  FaGraduationCap,
  FaHandshake,
  FaLightbulb,
  FaNodeJs,
  FaPython,
  FaReact,
  FaRocket,
  FaServer,
  FaTrophy,
  FaUserCheck
} from 'react-icons/fa';
import { SiMongodb, SiNextdotjs, SiPostgresql, SiTailwindcss, SiTypescript, SiVite } from 'react-icons/si';
import 'swiper/css';
import { Autoplay, FreeMode } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useTheme } from '../ThemeContext';
import logoicons from '../assets/logo.jpeg';

const orbitIcons = [
  { id: 'react', icon: <FaReact className="text-[#61DAFB]" />, name: 'React.js' },
  { id: 'next', icon: <SiNextdotjs className="text-slate-800 dark:text-white" />, name: 'Next.js' },
  { id: 'ts', icon: <SiTypescript className="text-[#3178C6]" />, name: 'TypeScript' },
  { id: 'node', icon: <FaNodeJs className="text-[#68A063]" />, name: 'Node.js' },
  { id: 'tailwind', icon: <SiTailwindcss className="text-[#38BDF8]" />, name: 'Tailwind CSS' },
  { id: 'mongo', icon: <SiMongodb className="text-[#4EA94B]" />, name: 'MongoDB' },
  { id: 'postgres', icon: <SiPostgresql className="text-[#336791]" />, name: 'PostgreSQL' },
  { id: 'git', icon: <FaGitAlt className="text-[#F05032]" />, name: 'Git & GitHub' },
  { id: 'docker', icon: <FaDocker className="text-[#2496ED]" />, name: 'Docker' },
  { id: 'python', icon: <FaPython className="text-[#3776AB]" />, name: 'Python' },
  { id: 'aws', icon: <FaAws className="text-[#FF9900]" />, name: 'AWS Cloud' },
  { id: 'vite', icon: <SiVite className="text-[#646CFF]" />, name: 'Vite' },
];

const skillsMatrix = [
  { name: 'React.js / Next.js', category: 'Frontend & UI', icon: <FaReact className="text-cyan-400" />, level: '95%' },
  { name: 'TypeScript / JavaScript', category: 'Frontend & UI', icon: <SiTypescript className="text-blue-400" />, level: '92%' },
  { name: 'TailwindCSS & CSS3', category: 'Frontend & UI', icon: <SiTailwindcss className="text-sky-400" />, level: '96%' },
  { name: 'Node.js & Express', category: 'Backend & APIs', icon: <FaNodeJs className="text-emerald-400" />, level: '90%' },
  { name: 'Python & FastAPI', category: 'Backend & APIs', icon: <FaPython className="text-amber-400" />, level: '94%' },
  { name: 'MongoDB & PostgreSQL', category: 'Backend & APIs', icon: <SiMongodb className="text-green-500" />, level: '88%' },
  { name: 'Docker & Containers', category: 'Cloud & DevOps', icon: <FaDocker className="text-blue-500" />, level: '82%' },
  { name: 'AWS Services (EC2, S3)', category: 'Cloud & DevOps', icon: <FaAws className="text-orange-400" />, level: '80%' },
  { name: 'Git & CI/CD Pipelines', category: 'Cloud & DevOps', icon: <FaGitAlt className="text-red-400" />, level: '92%' },
  { name: 'Data Structures & Alg.', category: 'AI & Core CS', icon: <FaBrain className="text-purple-400" />, level: '95%' },
  { name: 'System Design & APIs', category: 'AI & Core CS', icon: <FaServer className="text-cyan-300" />, level: '87%' },
  { name: 'Machine Learning Basics', category: 'AI & Core CS', icon: <FaCubes className="text-pink-400" />, level: '78%' },
];

const SKILL_CATEGORY_STYLES = {
  'Frontend & UI': {
    darkAccent: '#38BDF8',
    lightAccent: '#0284C7',
    barDark: 'from-cyan-400 via-sky-400 to-blue-500',
    barLight: 'from-sky-500 via-blue-500 to-indigo-500',
    badgeDark: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
    badgeLight: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  'Backend & APIs': {
    darkAccent: '#34D399',
    lightAccent: '#059669',
    barDark: 'from-emerald-400 via-teal-400 to-cyan-400',
    barLight: 'from-emerald-500 via-teal-500 to-cyan-600',
    badgeDark: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    badgeLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  'Cloud & DevOps': {
    darkAccent: '#FB923C',
    lightAccent: '#EA580C',
    barDark: 'from-amber-400 via-orange-400 to-rose-400',
    barLight: 'from-amber-500 via-orange-500 to-rose-500',
    badgeDark: 'bg-orange-500/15 text-orange-300 border-orange-400/30',
    badgeLight: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  'AI & Core CS': {
    darkAccent: '#A78BFA',
    lightAccent: '#7C3AED',
    barDark: 'from-violet-400 via-purple-400 to-pink-400',
    barLight: 'from-violet-500 via-purple-500 to-fuchsia-500',
    badgeDark: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    badgeLight: 'bg-violet-50 text-violet-700 border-violet-200',
  },
};

const stackItems = [
  {
    icon: FaReact,
    title: 'Frontend Architecture',
    color: 'text-cyan-600 dark:text-cyan-400',
    tech: 'React 18, Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Vite',
  },
  {
    icon: FaNodeJs,
    title: 'Backend & APIs',
    color: 'text-emerald-600 dark:text-emerald-400',
    tech: 'Node.js, Express, FastAPI, Python, REST APIs, JWT Auth',
  },
  {
    icon: FaDatabase,
    title: 'Databases & Storage',
    color: 'text-green-600 dark:text-green-400',
    tech: 'MongoDB, PostgreSQL, Redis, Mongoose, indexing & query tuning',
  },
  {
    icon: FaAws,
    title: 'Cloud & DevOps',
    color: 'text-orange-600 dark:text-orange-400',
    tech: 'AWS EC2/S3, Docker, Git, GitHub Actions, CI/CD, Vercel, Nginx',
  },
  {
    icon: FaBrain,
    title: 'Core CS & DSA',
    color: 'text-purple-600 dark:text-purple-400',
    tech: 'System Design, Data Structures, 1,000+ problems, OOP, patterns',
  },
  {
    icon: FaCubes,
    title: 'AI & Automation',
    color: 'text-pink-600 dark:text-pink-400',
    tech: 'ML basics, OpenAI APIs, automation scripts, data workflows',
  },
];

const engineeringFocusItems = [
  {
    icon: FaRocket,
    iconColor: 'text-emerald-500',
    title: 'Performance-First UI',
    desc: 'Ultra-fast load times, fluid 60fps animations, and mobile-first responsive layouts.',
  },
  {
    icon: FaCodeBranch,
    iconColor: 'text-cyan-500',
    title: 'Clean Architecture',
    desc: 'Typed, modular, maintainable code with reusable components and clear folder structure.',
  },
  {
    icon: FaChartLine,
    iconColor: 'text-purple-500',
    title: 'Business Growth',
    desc: 'Conversion-focused design with strong SEO, accessibility, and analytics integration.',
  },
  {
    icon: FaLightbulb,
    iconColor: 'text-amber-500',
    title: 'End-to-End Delivery',
    desc: 'Wireframes to production — design, build, deploy, monitor, and iterate with clarity.',
  },
  {
    icon: FaServer,
    iconColor: 'text-sky-500',
    title: 'Scalable Systems',
    desc: 'APIs and apps built to handle growth — caching, pagination, and efficient data flow.',
  },
  {
    icon: FaUserCheck,
    iconColor: 'text-indigo-500',
    title: 'Security & Quality',
    desc: 'Input validation, auth best practices, error handling, and production-ready testing.',
  },
];

const METRIC_THEMES = {
  cyan: {
    spotlightRgb: '14, 165, 233',
    dark: {
      shell: 'border-sky-500/50 hover:border-sky-400/80 bg-gradient-to-br from-sky-950/55 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(14,165,233,0.18)] hover:shadow-[0_14px_42px_rgba(14,165,233,0.32)]',
      accentBar: 'bg-gradient-to-b from-sky-300 via-sky-400 to-cyan-500 shadow-[0_0_14px_rgba(14,165,233,0.75)]',
      glow: 'from-sky-400/25 via-sky-500/10 to-transparent',
      icon: 'bg-gradient-to-br from-sky-500/35 to-cyan-600/10 border-sky-400/55 text-sky-300 shadow-[0_0_24px_rgba(14,165,233,0.35)]',
      title: 'text-sky-400',
    },
    light: {
      shell: 'border-sky-300/90 hover:border-sky-400 bg-gradient-to-br from-sky-50 via-white to-cyan-50 shadow-[0_6px_28px_rgba(14,165,233,0.14)] hover:shadow-[0_12px_38px_rgba(14,165,233,0.24)]',
      accentBar: 'bg-gradient-to-b from-sky-400 to-cyan-500 shadow-[0_0_8px_rgba(14,165,233,0.45)]',
      glow: 'from-sky-100/90 via-cyan-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-sky-100 to-cyan-100 border-sky-300 text-sky-600 shadow-sm',
      title: 'text-sky-700',
    },
  },
  indigo: {
    spotlightRgb: '99, 102, 241',
    dark: {
      shell: 'border-indigo-500/45 hover:border-indigo-400/80 bg-gradient-to-br from-indigo-950/50 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(99,102,241,0.12)] hover:shadow-[0_14px_42px_rgba(99,102,241,0.28)]',
      accentBar: 'bg-gradient-to-b from-indigo-300 via-indigo-400 to-blue-500 shadow-[0_0_12px_rgba(99,102,241,0.6)]',
      glow: 'from-indigo-400/20 via-indigo-500/8 to-transparent',
      icon: 'bg-gradient-to-br from-indigo-500/30 to-indigo-600/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_24px_rgba(99,102,241,0.3)]',
      title: 'text-indigo-300',
    },
    light: {
      shell: 'border-indigo-300/90 hover:border-indigo-400 bg-gradient-to-br from-indigo-50 via-white to-blue-50 shadow-[0_6px_28px_rgba(99,102,241,0.1)] hover:shadow-[0_12px_38px_rgba(99,102,241,0.2)]',
      accentBar: 'bg-gradient-to-b from-indigo-400 to-blue-500',
      glow: 'from-indigo-100/90 via-blue-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-indigo-100 to-blue-100 border-indigo-300 text-indigo-600 shadow-sm',
      title: 'text-indigo-700',
    },
  },
  emerald: {
    spotlightRgb: '16, 185, 129',
    dark: {
      shell: 'border-emerald-500/45 hover:border-emerald-400/80 bg-gradient-to-br from-emerald-950/50 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(16,185,129,0.12)] hover:shadow-[0_14px_42px_rgba(16,185,129,0.28)]',
      accentBar: 'bg-gradient-to-b from-emerald-300 via-emerald-400 to-teal-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]',
      glow: 'from-emerald-400/20 via-emerald-500/8 to-transparent',
      icon: 'bg-gradient-to-br from-emerald-500/30 to-emerald-600/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.3)]',
      title: 'text-emerald-300',
    },
    light: {
      shell: 'border-emerald-300/90 hover:border-emerald-400 bg-gradient-to-br from-emerald-50 via-white to-teal-50 shadow-[0_6px_28px_rgba(16,185,129,0.1)] hover:shadow-[0_12px_38px_rgba(16,185,129,0.2)]',
      accentBar: 'bg-gradient-to-b from-emerald-400 to-teal-500',
      glow: 'from-emerald-100/90 via-teal-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-emerald-100 to-teal-100 border-emerald-300 text-emerald-600 shadow-sm',
      title: 'text-emerald-700',
    },
  },
  amber: {
    spotlightRgb: '245, 158, 11',
    dark: {
      shell: 'border-amber-500/45 hover:border-amber-400/80 bg-gradient-to-br from-amber-950/40 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(245,158,11,0.12)] hover:shadow-[0_14px_42px_rgba(245,158,11,0.28)]',
      accentBar: 'bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 shadow-[0_0_12px_rgba(245,158,11,0.6)]',
      glow: 'from-amber-400/20 via-amber-500/8 to-transparent',
      icon: 'bg-gradient-to-br from-amber-500/30 to-amber-600/10 border-amber-400/50 text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.3)]',
      title: 'text-amber-300',
    },
    light: {
      shell: 'border-amber-300/90 hover:border-amber-400 bg-gradient-to-br from-amber-50 via-white to-orange-50 shadow-[0_6px_28px_rgba(245,158,11,0.1)] hover:shadow-[0_12px_38px_rgba(245,158,11,0.2)]',
      accentBar: 'bg-gradient-to-b from-amber-400 to-orange-500',
      glow: 'from-amber-100/90 via-orange-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-amber-100 to-orange-100 border-amber-300 text-amber-600 shadow-sm',
      title: 'text-amber-700',
    },
  },
  violet: {
    spotlightRgb: '139, 92, 246',
    dark: {
      shell: 'border-violet-500/45 hover:border-violet-400/80 bg-gradient-to-br from-violet-950/50 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(139,92,246,0.12)] hover:shadow-[0_14px_42px_rgba(139,92,246,0.28)]',
      accentBar: 'bg-gradient-to-b from-violet-300 via-violet-400 to-purple-500 shadow-[0_0_12px_rgba(139,92,246,0.6)]',
      glow: 'from-violet-400/20 via-violet-500/8 to-transparent',
      icon: 'bg-gradient-to-br from-violet-500/30 to-violet-600/10 border-violet-400/50 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.3)]',
      title: 'text-violet-300',
    },
    light: {
      shell: 'border-violet-300/90 hover:border-violet-400 bg-gradient-to-br from-violet-50 via-white to-purple-50 shadow-[0_6px_28px_rgba(139,92,246,0.1)] hover:shadow-[0_12px_38px_rgba(139,92,246,0.2)]',
      accentBar: 'bg-gradient-to-b from-violet-400 to-purple-500',
      glow: 'from-violet-100/90 via-purple-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-violet-100 to-purple-100 border-violet-300 text-violet-600 shadow-sm',
      title: 'text-violet-700',
    },
  },
};

const coreMetrics = [
  { icon: FaBriefcase, theme: 'cyan', value: '1.5+ Yrs', count: { target: 1.5, decimals: 1, suffix: '+ Yrs' }, title: 'Experience', sub: 'Full-Stack & UI' },
  { icon: FaRocket, theme: 'indigo', value: '20+', count: { target: 20, decimals: 0, suffix: '+' }, title: 'Projects Done', sub: 'Web & AI Apps' },
  { icon: FaHandshake, theme: 'emerald', value: '15+', count: { target: 15, decimals: 0, suffix: '+' }, title: 'Happy Clients', sub: '100% Client Rating' },
  { icon: FaFire, theme: 'amber', value: '1,000+', count: { target: 1000, decimals: 0, suffix: '+', comma: true }, title: 'LeetCode Solved', sub: 'Top 8% Worldwide' },
  { icon: FaGraduationCap, theme: 'violet', value: '7.0 CGPA', count: { target: 7.0, decimals: 1, suffix: ' CGPA' }, title: 'B.Tech IT IGEC', sub: 'Class of 2024 (MP)' },
];

function MetricCard({ metric, dark, compact = false, index = 0 }) {
  const Icon = metric.icon;
  const themeGroup = METRIC_THEMES[metric.theme];
  const t = themeGroup[dark ? 'dark' : 'light'];
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: '300px 0px' });

  const [displayValue, setDisplayValue] = useState(compact ? metric.value : '0');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, x: 50, y: 50, hovered: false });

  useEffect(() => {
    if (compact) {
      setDisplayValue(metric.value);
      return undefined;
    }
    if (!inView || !metric.count) return undefined;

    const { target, decimals, suffix, comma } = metric.count;
    const duration = 1150;
    let rafId;
    let delayId;
    let startTime = null;

    const formatNum = (val) => {
      const fixed = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
      if (!comma) return `${fixed}${suffix}`;
      const [intPart, decPart] = fixed.split('.');
      const formattedInt = Number(intPart).toLocaleString('en-US');
      return decPart ? `${formattedInt}.${decPart}${suffix}` : `${formattedInt}${suffix}`;
    };

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(formatNum(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(metric.value);
      }
    };

    delayId = window.setTimeout(() => {
      rafId = requestAnimationFrame(tick);
    }, index * 90);

    return () => {
      window.clearTimeout(delayId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, compact, metric, index]);

  const handleMouseMove = (e) => {
    if (compact || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const rx = -((py - rect.height / 2) / (rect.height / 2)) * 7;
    const ry = ((px - rect.width / 2) / (rect.width / 2)) * 7;
    setTilt({ rx, ry, x: px, y: py, hovered: true });
  };

  const handleMouseLeave = () => {
    if (compact) return;
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovered: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        !compact
          ? {
            transform: tilt.hovered
              ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-5px) scale(1.02)`
              : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
            transition: tilt.hovered
              ? 'transform 0.12s ease-out, box-shadow 0.3s ease, border-color 0.3s ease'
              : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease',
          }
          : undefined
      }
      className={`group rounded-2xl flex items-center text-left relative overflow-hidden border ${t.shell} ${compact ? 'p-3 gap-2.5 w-[180px] shrink-0 transition-all duration-300' : 'p-4 lg:p-3.5 xl:p-4.5 2xl:p-6 gap-3.5 lg:gap-2.5 xl:gap-3.5 2xl:gap-4 pl-4 lg:pl-3.5 xl:pl-4.5 2xl:pl-6'}`}
    >
      {/* Left Accent Bar */}
      <div
        className={`absolute left-0 top-2.5 bottom-2.5 w-[4px] rounded-r-full z-[2] ${t.accentBar}`}
      />

      {/* Base Ambient Tint */}
      <div className={`absolute inset-0 bg-gradient-to-br ${t.glow} pointer-events-none rounded-2xl z-[1]`} />

      {/* Interactive Cursor-Tracking Spotlight Glow */}
      {!compact && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] rounded-2xl transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `radial-gradient(220px circle at ${tilt.x}px ${tilt.y}px, rgba(${themeGroup.spotlightRgb}, ${dark ? 0.25 : 0.16}), transparent 72%)`,
          }}
        />
      )}

      {/* Hover Light Sweep */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[150%] skew-x-[-20deg] z-[2] bg-gradient-to-r from-transparent ${dark ? 'via-white/20' : 'via-white/70'} to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[260%]`}
      />

      {/* Icon Badge */}
      <div
        className={`relative z-[3] rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${t.icon} ${compact ? 'w-9 h-9' : 'w-11 h-11 lg:w-10 lg:h-10 xl:w-11 xl:h-11 2xl:w-14 2xl:h-14'}`}
      >
        <Icon className={compact ? 'text-sm' : 'text-lg lg:text-base xl:text-lg 2xl:text-2xl'} />
      </div>

      <div className="relative z-[3] min-w-0 flex-1">
        <span className={`font-extrabold font-mono tracking-tight block leading-none ${compact ? 'text-base' : 'text-xl lg:text-lg xl:text-2xl 2xl:text-3xl'} ${dark ? 'text-white' : 'text-slate-900'}`}>
          {displayValue}
        </span>
        <span className={`font-bold block truncate mt-1 ${compact ? 'text-[10px]' : 'text-xs lg:text-[11px] xl:text-sm 2xl:text-base'} ${t.title}`}>
          {metric.title}
        </span>
        <span className={`block truncate mt-0.5 ${compact ? 'text-[9px]' : 'text-[10px] xl:text-xs 2xl:text-sm'} ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          {metric.sub}
        </span>
      </div>
    </div>
  );
}

function LeetCodeBrandIcon({ dark = false, className = 'h-4 w-4' }) {
  const clipId = `lc-slash-${useId().replace(/:/g, '')}`;
  const mainBracket =
    'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z';
  const centerBar =
    'M10.617 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z';

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <polygon points="0,0 16.5,0 16.5,2.2 12.2,6.4 8.95,8.05 7.12,6.23 5.5,7.9 0,7.9" />
        </clipPath>
      </defs>
      {/* Official LeetCode amber C-bracket */}
      <path d={mainBracket} fill="#FFA116" />
      {/* Official LeetCode top diagonal cap (dark in light mode, white in dark mode) */}
      <path d={mainBracket} fill={dark ? '#FFFFFF' : '#070706'} clipPath={`url(#${clipId})`} />
      {/* Official LeetCode horizontal bar */}
      <path d={centerBar} fill={dark ? '#9CA3AF' : '#B3B1B0'} />
    </svg>
  );
}

function LeetCodeDonut({
  dark,
  totalSolved = 0,
  totalQuestions = 3500,
  totalLabel = '0',
  easy = 0,
  medium = 0,
  hard = 0,
}) {
  const donutRef = useRef(null);
  const inView = useInView(donutRef, { once: true, margin: '80px 0px' });
  const [displayCount, setDisplayCount] = useState(0);

  const size = 122;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const rawSum = Math.max(totalSolved, easy + medium + hard);
  const denom = Math.max(1, totalQuestions);
  const completionRatio = Math.min(1, rawSum / denom);
  const completionPct = rawSum === 0 ? '0%' : completionRatio < 0.01 ? `${(completionRatio * 100).toFixed(2)}%` : `${(completionRatio * 100).toFixed(1)}%`;

  // Honest arc sizing: proportional to totalQuestions so 1/3500 shows a crisp visible arc instead of a full circle
  const activeSegments = [easy, medium, hard].filter((v) => v > 0).length;
  const gap = activeSegments > 1 ? 5 : 0;
  const minArc = 14;
  const rawEasyArc = easy > 0 ? Math.max(minArc, (easy / denom) * circumference) : 0;
  const rawMedArc = medium > 0 ? Math.max(minArc, (medium / denom) * circumference) : 0;
  const rawHardArc = hard > 0 ? Math.max(minArc, (hard / denom) * circumference) : 0;
  const rawTotalArc = rawEasyArc + rawMedArc + rawHardArc + gap * activeSegments;
  const scale = rawTotalArc > circumference ? circumference / rawTotalArc : 1;

  const easyLen = rawEasyArc * scale;
  const medLen = rawMedArc * scale;
  const hardLen = rawHardArc * scale;

  const easyOffset = 0;
  const medOffset = easy > 0 ? -(easyLen + gap * scale) : 0;
  const hardOffset = -(easyLen + medLen + (easy > 0 ? gap * scale : 0) + (medium > 0 ? gap * scale : 0));

  useEffect(() => {
    if (!inView) return undefined;
    if (rawSum === 0) {
      setDisplayCount(0);
      return undefined;
    }
    const duration = 1000;
    const startTime = performance.now();
    let rafId;
    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.round(eased * rawSum));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, rawSum]);

  const trackBg = dark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.08)';

  return (
    <div
      ref={donutRef}
      className="relative flex items-center justify-center shrink-0 w-[94px] h-[94px] sm:w-[122px] sm:h-[122px]"
      aria-label={`${totalLabel} of ${totalQuestions.toLocaleString()} problems solved (${completionPct})`}
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
        {/* Background Full Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackBg}
          strokeWidth={stroke}
          fill="none"
        />

        {/* Easy Segment — Animated Start-to-End */}
        {easy > 0 && (
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={dark ? '#34D399' : '#10B981'}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={
              inView
                ? { strokeDasharray: `${easyLen} ${circumference}` }
                : { strokeDasharray: `0 ${circumference}` }
            }
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            strokeDashoffset={easyOffset}
          />
        )}

        {/* Medium Segment — Animated Start-to-End */}
        {medium > 0 && (
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={dark ? '#FBBF24' : '#F59E0B'}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={
              inView
                ? { strokeDasharray: `${medLen} ${circumference}` }
                : { strokeDasharray: `0 ${circumference}` }
            }
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            strokeDashoffset={medOffset}
          />
        )}

        {/* Hard Segment — Animated Start-to-End */}
        {hard > 0 && (
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={dark ? '#FB7185' : '#F43F5E'}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={
              inView
                ? { strokeDasharray: `${hardLen} ${circumference}` }
                : { strokeDasharray: `0 ${circumference}` }
            }
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            strokeDashoffset={hardOffset}
          />
        )}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className={`text-lg sm:text-2xl font-extrabold font-mono leading-none tabular-nums ${dark ? 'text-white' : 'text-slate-900'}`}>
          {inView ? displayCount.toLocaleString() : '0'}
        </span>
        <span className={`mt-0.5 sm:mt-1 text-[8px] sm:text-[9.5px] font-mono font-bold uppercase tracking-wider ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
          Solved
        </span>
        <span className={`mt-0.5 text-[8px] sm:text-[9px] font-mono tabular-nums ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          {completionPct}
        </span>
      </div>
    </div>
  );
}

const GITHUB_PROFILE = {
  handle: '@ErAbhishekNamdev',
  url: 'https://github.com/ErAbhishekNamdev',
  totalCount: '263',
  subtitle: 'public contributions in 2026',
  badgeLabel: 'Open Source',
  // 44-week cadence matching @ErAbhishekNamdev: focused Jul/Aug cluster, Oct, and Nov/Dec bursts
  weekIntensity: [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1,
    0, 0, 1, 0, 1, 0, 3, 2, 3, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 2, 3, 2,
  ],
  stackLabel: 'Public Repos & Stack',
  stackSummary: 'Gemini-Clone • Split-the-Bills • STARTUP-2027',
  segments: [
    { label: 'JavaScript', pct: 62, color: 'bg-amber-400' },
    { label: 'React UI', pct: 26, color: 'bg-sky-500' },
    { label: 'Tailwind / CSS', pct: 12, color: 'bg-violet-500' },
  ],
  stats: [
    { label: '2026 Contribs', value: '263', tone: 'emerald' },
    { label: 'Achievements', value: 'Pull Shark ×2', tone: 'purple' },
    { label: 'Focus', value: 'Open Source', tone: 'cyan' },
  ],
};

const GITHUB_USERNAME = 'ErAbhishekNamdev';
const LEETCODE_USERNAME = 'code_until_die';
const LEETCODE_PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

const LANGUAGE_COLOR_MAP = {
  JavaScript: 'bg-amber-400',
  TypeScript: 'bg-blue-500',
  Python: 'bg-emerald-500',
  CSS: 'bg-violet-500',
  HTML: 'bg-orange-400',
  Shell: 'bg-teal-500',
  Dockerfile: 'bg-sky-500',
};

const FALLBACK_SEGMENT_COLORS = ['bg-amber-400', 'bg-sky-500', 'bg-violet-500'];

export default function About() {
  const [terminalTab, setTerminalTab] = useState('profile');
  const [selectedSkillCategory, setSelectedSkillCategory] = useState('All Stack');
  const { dark } = useTheme();
  const skillsSectionRef = useRef(null);
  const skillsInView = useInView(skillsSectionRef, { once: true, margin: '300px 0px' });
  const [activeGithub, setActiveGithub] = useState(GITHUB_PROFILE);
  const [activeLeetcode, setActiveLeetcode] = useState(null);
  const [leetcodeStatus, setLeetcodeStatus] = useState('loading');
  const [leetcodeRetry, setLeetcodeRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadLeetcodeData() {
      setLeetcodeStatus('loading');
      const endpoints = [
        `https://leetcode-api-faisalshohag.vercel.app/${LEETCODE_USERNAME}`,
        `https://leetcode-stats-api.herokuapp.com/${LEETCODE_USERNAME}`,
      ];

      for (const url of endpoints) {
        try {
          const res = await fetch(url, { signal: controller.signal });
          if (!res.ok) continue;
          const data = await res.json();
          if (typeof data?.totalSolved === 'number') {
            const easy = data.easySolved ?? 0;
            const medium = data.mediumSolved ?? 0;
            const hard = data.hardSolved ?? 0;
            const totalEasy = Math.max(1, data.totalEasy || 0);
            const totalMedium = Math.max(1, data.totalMedium || 0);
            const totalHard = Math.max(1, data.totalHard || 0);
            const totalQuestions = data.totalQuestions || totalEasy + totalMedium + totalHard;

            const easyPct = easy > 0 ? Math.min(100, Math.max(4, Math.round((easy / totalEasy) * 100))) : 0;
            const mediumPct = medium > 0 ? Math.min(100, Math.max(4, Math.round((medium / totalMedium) * 100))) : 0;
            const hardPct = hard > 0 ? Math.min(100, Math.max(4, Math.round((hard / totalHard) * 100))) : 0;

            const acAll = data.matchedUserStats?.acSubmissionNum?.find((item) => item.difficulty === 'All')?.submissions;
            const totalAll = data.matchedUserStats?.totalSubmissionNum?.find((item) => item.difficulty === 'All')?.submissions;
            const acceptanceRate =
              typeof data.acceptanceRate === 'number'
                ? `${data.acceptanceRate.toFixed(1).replace(/\.0$/, '')}%`
                : typeof acAll === 'number' && typeof totalAll === 'number' && totalAll > 0
                  ? `${Math.round((acAll / totalAll) * 100)}%`
                  : '—';

            const hasRank = typeof data.ranking === 'number' && data.ranking > 0;
            const formattedRank = hasRank ? `#${data.ranking.toLocaleString()}` : 'Unranked';
            const activeDays = data.submissionCalendar ? Object.keys(data.submissionCalendar).length : 0;
            const recentSubmissions = Array.isArray(data.recentSubmissions)
              ? data.recentSubmissions.slice(0, 4).map((sub) => ({
                title: sub.title,
                titleSlug: sub.titleSlug,
                statusDisplay: sub.statusDisplay || 'Submitted',
                lang: sub.lang || '',
              }))
              : [];

            setActiveLeetcode({
              totalSolvedNum: data.totalSolved,
              totalQuestionsNum: totalQuestions,
              totalLabel: data.totalSolved.toLocaleString(),
              totalQuestions: totalQuestions.toLocaleString(),
              easy,
              medium,
              hard,
              easyPct,
              mediumPct,
              hardPct,
              easyMeta: `${easy}/${totalEasy} solved`,
              mediumMeta: `${medium}/${totalMedium} solved`,
              hardMeta: `${hard}/${totalHard} solved`,
              badgeText: hasRank ? `Rank ${formattedRank}` : 'Unranked',
              rank: formattedRank,
              contributionPoints: `${data.contributionPoint ?? 0} Pts`,
              reputation: `${data.reputation ?? 0} Rep`,
              acceptanceRate,
              activeDays,
              recentSubmissions,
            });
            setLeetcodeStatus('loaded');
            return;
          }
        } catch (err) {
          if (err?.name === 'AbortError') return;
        }
      }
      setLeetcodeStatus('error');
    }

    loadLeetcodeData();
    return () => controller.abort();
  }, [leetcodeRetry]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGithubData() {
      try {
        const [contribRes, reposRes] = await Promise.allSettled([
          fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=15`, {
            signal: controller.signal,
          }),
        ]);

        let nextPatch = {};

        if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
          const contribData = await contribRes.value.json();
          const allDays = Array.isArray(contribData?.contributions) ? contribData.contributions : [];
          if (allDays.length > 0) {
            const recentDays = allDays.slice(-308);
            const total =
              typeof contribData?.total?.lastYear === 'number'
                ? contribData.total.lastYear
                : allDays.reduce((acc, d) => acc + (d.count || 0), 0);

            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const months = [];
            for (let col = 0; col < 44; col += 4) {
              const day = recentDays[col * 7];
              if (day?.date) {
                const mIdx = new Date(`${day.date}T00:00:00Z`).getUTCMonth();
                months.push(monthNames[mIdx] || '');
              }
            }

            nextPatch = {
              ...nextPatch,
              totalCount: String(total),
              subtitle: 'public contributions (last 12 mos)',
              days: recentDays,
              months: months.length === 11 ? [...months, monthNames[new Date().getUTCMonth()]] : undefined,
            };
          }
        }

        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const repos = await reposRes.value.json();
          if (Array.isArray(repos) && repos.length > 0) {
            const ownRepos = repos.filter((r) => !r.fork);
            const sourceRepos = ownRepos.length > 0 ? ownRepos : repos;
            const topThreeNames = sourceRepos
              .slice(0, 3)
              .map((r) => r.name)
              .filter(Boolean);

            const langCounts = {};
            for (const repo of sourceRepos) {
              if (repo.language) {
                langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
              }
            }

            const sortedLangs = Object.entries(langCounts)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 3);
            const totalLangRepos = sortedLangs.reduce((acc, [, count]) => acc + count, 0);

            const segments =
              totalLangRepos > 0
                ? sortedLangs.map(([label, count], idx) => {
                  const pct =
                    idx === sortedLangs.length - 1
                      ? Math.max(
                        1,
                        100 -
                        sortedLangs
                          .slice(0, -1)
                          .reduce((sum, [, c]) => sum + Math.round((c / totalLangRepos) * 100), 0),
                      )
                      : Math.round((count / totalLangRepos) * 100);
                  return {
                    label,
                    pct,
                    color: LANGUAGE_COLOR_MAP[label] || FALLBACK_SEGMENT_COLORS[idx] || 'bg-cyan-500',
                  };
                })
                : GITHUB_PROFILE.segments;

            nextPatch = {
              ...nextPatch,
              stackSummary: topThreeNames.length > 0 ? topThreeNames.join(' • ') : GITHUB_PROFILE.stackSummary,
              segments,
              repoCount: sourceRepos.length,
              topLanguage: sortedLangs[0]?.[0] || 'JavaScript',
            };
          }
        }

        if (Object.keys(nextPatch).length > 0) {
          setActiveGithub((prev) => {
            const updatedTotal = nextPatch.totalCount || prev.totalCount;
            const updatedRepos = nextPatch.repoCount ? `${nextPatch.repoCount}+` : prev.stats[1]?.value;
            const updatedTopLang = nextPatch.topLanguage || prev.stats[2]?.value;
            return {
              ...prev,
              ...nextPatch,
              stats: [
                { label: 'Last 12 Mos', value: updatedTotal, tone: 'emerald' },
                { label: 'Public Repos', value: updatedRepos, tone: 'purple' },
                { label: 'Top Stack', value: updatedTopLang, tone: 'cyan' },
              ],
            };
          });
        }
      } catch (err) {
        if (err?.name !== 'AbortError') {
          // Keep static fallback GITHUB_PROFILE if offline or rate-limited
        }
      }
    }

    loadGithubData();
    return () => controller.abort();
  }, []);

  const subtext = dark ? 'text-slate-400' : 'text-slate-500';
  const heading = dark ? 'text-white' : 'text-slate-900';
  const innerBg = dark ? 'bg-[#1E293B]/80 border-white/15 hover:border-cyan-400/50 shadow-sm' : 'bg-slate-50/90 border-slate-200 hover:border-sky-500/40';

  const skillCategories = ['All Stack', 'Frontend & UI', 'Backend & APIs', 'Cloud & DevOps', 'AI & Core CS'];

  const filteredSkills = selectedSkillCategory === 'All Stack'
    ? skillsMatrix
    : skillsMatrix.filter(s => s.category === selectedSkillCategory);

  return (
    <section id="about" className={`py-16 md:py-24 section-spotlight transition-colors duration-300 relative overflow-x-hidden ${dark ? 'bg-[#05070E]' : 'bg-[#F4F6FB]'}`}>
      {/* Enhanced Background Ambient Glowing Spotlights (pure radial gradients — zero blur cost) */}
      <div className="absolute top-0 -left-24 w-[620px] h-[620px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.14) 0%, transparent 68%)' }} />
      <div className="absolute bottom-0 -right-24 w-[620px] h-[620px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(147,51,234,0.14) 0%, transparent 68%)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 68%)' }} />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 md:space-y-14">
        {/* Section Header */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '300px 0px' }}
          transition={{ duration: 0.25 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] 2xl:text-5xl font-bold font-inter tracking-tight leading-[1.15]">
            <span className={heading}>About </span>
            {/* <span className="gradient-text-cyan-purple">Me</span> */}
          </h2>
          <p
            className={`max-w-2xl mx-auto mt-3 text-sm sm:text-base 2xl:text-lg font-inter font-medium leading-relaxed ${subtext}`}
          >
            Driven Software Engineer specializing in{' '}
            <span
              className={`font-semibold bg-clip-text text-transparent ${dark
                ? 'bg-gradient-to-r from-[#00D4FF] via-[#818CF8] to-[#00D4FF]'
                : 'bg-gradient-to-r from-[#0284C7] via-[#4F46E5] to-[#0284C7]'
                }`}
            >
              scalable full-stack web applications
            </span>
            , interactive UI components, microservices, and{' '}
            <span
              className={`font-semibold bg-clip-text text-transparent ${dark
                ? 'bg-gradient-to-r from-[#A855F7] via-[#F472B6] to-[#A855F7]'
                : 'bg-gradient-to-r from-[#7C3AED] via-[#DB2777] to-[#7C3AED]'
                }`}
            >
              algorithmic problem solving
            </span>
            .
          </p>
        </motion.div>

        {/* Metric cards — mobile continuous smooth carousel */}
        <div className="sm:hidden -mx-4 py-1 overflow-hidden">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={12}
            slidesPerView="auto"
            loop={true}
            speed={12000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            grabCursor={true}
            className="w-full !px-0 [&_.swiper-wrapper]:!ease-linear [&_.swiper-wrapper]:![transition-timing-function:linear]"
          >
            {[...coreMetrics, ...coreMetrics, ...coreMetrics].map((m, idx) => (
              <SwiperSlide key={idx} className="!w-auto">
                <MetricCard metric={m} dark={dark} compact index={idx % coreMetrics.length} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-5 gap-3.5 xl:gap-5 2xl:gap-6">
          {coreMetrics.map((m, idx) => (
            <div key={idx}>
              <MetricCard metric={m} dark={dark} index={idx} />
            </div>
          ))}
        </div>

        {/* UNIFIED 2×2 BENTO GRID: TOP (ORBIT + CONFIG) & BOTTOM (LEETCODE + GITHUB) */}
        <div className="space-y-5 md:space-y-6">
          {/* 2. MAIN SPLIT SECTION: ORBIT ON LEFT, DEVELOPER_CONFIG.TS ON RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6 items-stretch">

            {/* LEFT SIDE: INTERACTIVE TECH ORBIT CARD */}
            <div
              className="w-full h-full bento-card rounded-3xl p-5 sm:p-6 md:p-7 flex flex-col items-center justify-between relative overflow-hidden min-h-0 lg:min-h-[460px] 2xl:min-h-[540px]"
            >
              {/* Background Ambient Radial Glow */}
              <div
                className={`absolute inset-0 pointer-events-none ${dark
                  ? 'bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.12)_0%,transparent_70%)]'
                  : 'bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.14)_0%,transparent_70%)]'
                  }`}
                aria-hidden
              />
              {/* Orbit Card Top Title Bar - Centered on Mobile */}
              <div className="w-full flex items-center justify-center sm:justify-start mb-2 z-10 border-b pb-3 border-slate-500/20">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  <h3 className={`font-bold font-inter tracking-tight text-base md:text-lg text-center sm:text-left ${heading}`}>
                    Interactive Tech Orbit
                  </h3>
                </div>
              </div>

              {/* Orbit Ring Container - Centered */}
              <div className="tech-orbit-ring relative z-10 mx-auto flex items-center justify-center w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] md:w-[380px] md:h-[380px] lg:w-[410px] lg:h-[410px] 2xl:w-[460px] 2xl:h-[460px] my-auto">

                {/* Soft Radial Center Glow */}
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] rounded-full blur-2xl pointer-events-none ${dark ? 'bg-cyan-500/15' : 'bg-sky-400/25'}`}
                  aria-hidden
                />

                {/* Orbiting Track SVG (420x420 viewBox with r=180) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-[1]" viewBox="0 0 420 420" aria-hidden>
                  <defs>
                    <linearGradient id="aboutOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={dark ? '#00D4FF' : '#0284C7'} stopOpacity={dark ? '0.9' : '0.85'} />
                      <stop offset="50%" stopColor={dark ? '#9B59FF' : '#7C3AED'} stopOpacity={dark ? '0.8' : '0.75'} />
                      <stop offset="100%" stopColor={dark ? '#FF6EC7' : '#DB2777'} stopOpacity={dark ? '0.7' : '0.65'} />
                    </linearGradient>
                  </defs>

                  {/* Inner Decorative Dashed Pulse Line */}
                  <circle
                    cx="210"
                    cy="210"
                    r="135"
                    fill="none"
                    stroke={dark ? 'rgba(0,212,255,0.18)' : 'rgba(14,165,233,0.3)'}
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                  />

                  {/* Main Orbit Path */}
                  <circle
                    cx="210"
                    cy="210"
                    r="180"
                    fill="none"
                    stroke="url(#aboutOrbitGrad)"
                    strokeWidth={dark ? '2.5' : '3'}
                  />
                </svg>

                {/* Center Hub Avatar / Tech Nexus Core */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group">
                  {/* Outer Breathing Pulse Halo */}
                  <div
                    className={`absolute -inset-3 rounded-full blur-xl opacity-60 animate-pulse transition-opacity duration-300 group-hover:opacity-90 ${dark ? 'bg-gradient-to-r from-cyan-500/35 via-indigo-500/25 to-pink-500/35' : 'bg-gradient-to-r from-sky-400/30 to-indigo-400/30'
                      }`}
                    aria-hidden
                  />

                  {/* Rotating Tech Ring just around the hub */}
                  <div
                    className="absolute -inset-1.5 rounded-full border border-dashed pointer-events-none animate-spin-slow opacity-40 group-hover:opacity-80 transition-opacity"
                    style={{
                      borderColor: dark ? 'rgba(0, 212, 255, 0.45)' : 'rgba(14, 165, 233, 0.5)',
                      animationDuration: '24s'
                    }}
                    aria-hidden
                  />

                  <div
                    className={`relative w-[145px] h-[145px] sm:w-[155px] sm:h-[155px] md:w-[165px] md:h-[165px] 2xl:w-[175px] 2xl:h-[175px] rounded-full flex flex-col items-center justify-center text-center px-2 py-2.5 sm:px-3 sm:py-3 overflow-hidden transition-all duration-300 group-hover:scale-105 ${dark
                      ? 'bg-gradient-to-b from-[#141f38]/95 via-[#0e1629]/95 to-[#080d19]/98 border-2 border-cyan-400/40 shadow-[0_0_40px_rgba(0,212,255,0.3),inset_0_1px_2px_rgba(255,255,255,0.25)]'
                      : 'bg-gradient-to-b from-white/95 via-sky-50/95 to-indigo-50/90 border-2 border-sky-300 shadow-[0_12px_40px_rgba(14,165,233,0.25),inset_0_1px_2px_rgba(255,255,255,0.9)]'
                      }`}
                  >
                    {/* Top glass reflection highlight */}
                    <div
                      className={`absolute inset-0 pointer-events-none ${dark
                        ? 'bg-[radial-gradient(circle_at_50%_12%,rgba(0,212,255,0.25),transparent_60%)]'
                        : 'bg-[radial-gradient(circle_at_50%_12%,rgba(14,165,233,0.18),transparent_60%)]'
                        }`}
                    />

                    {/* Central Branded Avatar / Logo Badge */}
                    <div className="relative mb-1">
                      <div
                        className="relative w-12 h-12 sm:w-13 sm:h-13 md:w-14 md:h-14 rounded-full p-[2px] shadow-lg transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background: 'linear-gradient(135deg, #00D4FF 0%, #7C3AED 50%, #F472B6 100%)',
                          boxShadow: dark ? '0 0 20px rgba(0, 212, 255, 0.45)' : '0 4px 16px rgba(14, 165, 233, 0.35)'
                        }}
                      >
                        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0A0D14] flex items-center justify-center">
                          <img
                            src={logoicons}
                            alt="Abhishek Namdev"
                            className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
                          />
                          {/* Shimmer sweep */}
                          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-out pointer-events-none" />
                        </div>

                        {/* Live Online Pulse Dot badge */}
                        <span className="absolute bottom-0 right-0 flex h-3.5 w-3.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className={`relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 ${dark ? 'border-[#0e1629]' : 'border-white'}`} />
                        </span>
                      </div>
                    </div>

                    {/* Full Name clearly visible in both dark & light mode */}
                    <span
                      className={`relative text-[11.5px] sm:text-[13px] md:text-[14px] font-bold font-inter tracking-tight leading-tight block w-full whitespace-nowrap text-center ${dark
                        ? 'text-white drop-shadow-[0_2px_8px_rgba(0,212,255,0.4)]'
                        : 'text-slate-900'
                        }`}
                    >
                      Abhishek Namdev
                    </span>

                    {/* Role Subtitle Badge */}
                    <div className="relative mt-1 flex items-center justify-center gap-1">
                      <span
                        className={`text-[8px] sm:text-[9px] font-mono font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border ${dark
                          ? 'bg-cyan-500/10 border-cyan-400/30 text-cyan-300 shadow-[0_0_10px_rgba(0,212,255,0.2)]'
                          : 'bg-sky-50 border-sky-200 text-sky-700'
                          }`}
                      >
                        Frontend Specialist
                      </span>
                    </div>
                  </div>
                </div>

                {/* Orbiting Technology Icons */}
                {orbitIcons.map((item, i) => (
                  <div
                    key={item.id}
                    className="absolute top-1/2 left-1/2 z-30 animate-orbit tech-orbit-icon"
                    style={{ animationDelay: `${-(i / orbitIcons.length) * 36}s` }}
                  >
                    <div
                      className="w-full h-full animate-orbit-reverse flex items-center justify-center"
                      style={{ animationDelay: `${-(i / orbitIcons.length) * 36}s` }}
                    >
                      <div
                        className={`tech-orbit-icon-inner w-full h-full rounded-full border flex items-center justify-center text-base sm:text-lg md:text-xl cursor-pointer ${dark
                          ? 'bg-[#141c2e] border-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.4)]'
                          : 'bg-white border-sky-300 text-slate-800 shadow-md shadow-sky-500/15 ring-1 ring-sky-100 hover:border-sky-500'
                          }`}
                        title={item.name}
                      >
                        {item.icon}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE: DEVELOPER_CONFIG.TS TERMINAL CARD */}
            <div
              className="w-full h-full bento-card hover:!transform-none rounded-3xl flex flex-col justify-between relative overflow-hidden min-h-0 lg:min-h-[460px] 2xl:min-h-[540px]"
            >
              {/* Background Ambient Radial Glow */}
              <div
                className={`absolute inset-0 pointer-events-none ${dark
                  ? 'bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.08)_0%,transparent_70%)]'
                  : 'bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.1)_0%,transparent_70%)]'
                  }`}
                aria-hidden
              />

              {/* Header: macOS dots + filename on left, Tabs on right */}
              <div className={`flex items-center justify-between gap-1.5 sm:gap-3 px-3.5 sm:px-5 py-3 sm:py-3.5 border-b z-10 ${dark ? 'border-slate-500/20 bg-white/[0.02]' : 'border-slate-200/80 bg-slate-100/60'}`}>
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56] shadow-sm" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FEBC2E] shadow-sm" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C840] shadow-sm" />
                  <span className={`ml-1.5 sm:ml-2.5 text-[11px] sm:text-xs font-mono font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                    <span className="sm:hidden">config.ts</span>
                    <span className="hidden sm:inline">developer_config.ts</span>
                  </span>
                </div>

                {/* Tab switcher on the right side */}
                <LayoutGroup id="about-terminal-tabs">
                  <div className={`flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-lg sm:rounded-xl shrink-0 ${dark ? 'bg-black/30 border border-white/10' : 'bg-slate-200/70 border border-slate-300'}`}>
                    {[
                      { id: 'profile', label: 'Profile', fullLabel: 'Profile.json' },
                      { id: 'architecture', label: 'Stack', fullLabel: 'Stack' },
                      { id: 'philosophy', label: 'Focus', fullLabel: 'Focus' },
                    ].map(t => {
                      const isActive = terminalTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTerminalTab(t.id)}
                          className={`relative px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-mono whitespace-nowrap transition-colors duration-200 ${isActive
                            ? dark
                              ? 'text-white font-bold'
                              : 'text-sky-700 font-bold'
                            : dark
                              ? 'text-[#8B949E] hover:text-white font-medium'
                              : 'text-slate-500 hover:text-slate-800 font-medium'
                            }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="aboutTerminalTabPill"
                              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                              className={`absolute inset-0 rounded-md sm:rounded-lg ${dark
                                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                                : 'bg-white shadow-sm border border-sky-200'
                                }`}
                            />
                          )}
                          <span className="relative z-10 sm:hidden">{t.label}</span>
                          <span className="relative z-10 hidden sm:inline">{t.fullLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </LayoutGroup>
              </div>

              {/* Row 3: Tab content via AnimatePresence */}
              <div className="flex-1 flex flex-col justify-center overflow-hidden z-10">
                <AnimatePresence mode="wait">
                  {terminalTab === 'profile' && (
                    <motion.div
                      key="prof"
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                      variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
                      className="flex-1 flex flex-col justify-center"
                    >
                      {/* Code body */}
                      <div className="flex flex-1 overflow-hidden">
                        {/* Line numbers */}
                        <div className={`select-none font-mono text-[9px] sm:text-[11px] text-right pt-3 sm:pt-4 pb-3 sm:pb-4 px-2 sm:px-3 border-r leading-[1.5rem] sm:leading-[1.75rem] shrink-0 ${dark ? 'text-slate-500 border-slate-500/20' : 'text-slate-400 border-slate-200'}`}>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(n => <div key={n}>{n}</div>)}
                        </div>

                        {/* Animated code lines */}
                        <div className={`font-mono text-[9px] sm:text-[13px] leading-[1.5rem] sm:leading-[1.75rem] pt-2.5 sm:pt-4 pb-2.5 sm:pb-4 pl-2.5 sm:pl-5 pr-2.5 sm:pr-4 w-full break-words whitespace-normal sm:whitespace-pre ${dark ? 'text-[#C9D1D9]' : 'text-slate-700'}`}>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }}>
                            <span className={dark ? 'text-[#FF7B72]' : 'text-pink-600'}>export const </span>
                            <span className={dark ? 'text-[#79C0FF]' : 'text-blue-600'}>developer</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-700'}> = {'{'}</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>name</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#A5D6FF]' : 'text-sky-700'}>"Abhishek Namdev"</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>role</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#A5D6FF]' : 'text-sky-700'}>"Specialist Frontend Developer"</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>location</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#A5D6FF]' : 'text-sky-700'}>"India 🇮🇳 · Open to Global Remote Work"</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>education</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#A5D6FF]' : 'text-sky-700'}>"B.Tech IT · IGEC Sagar '24"</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>experience</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#FFA657] font-semibold' : 'text-amber-600 font-semibold'}>"1.5+ Years · 20+ Projects Shipped"</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>

                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>specialties</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#A5D6FF]' : 'text-sky-700'}>["Interactive Web Apps","Website Designing"]</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>leetcode</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#FFA657] font-bold' : 'text-amber-600 font-bold'}>1000+</span>
                            <span className={`ml-1.5 italic text-[9px] sm:text-[11px] ${dark ? 'text-slate-400' : 'text-slate-400'}`}>{'//'} Top 8% Worldwide Ranking</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>coreFocus</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#A5D6FF]' : 'text-sky-700'}>"High-Performance Web Apps & Pixel-Perfect UI/UX"</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>architecture</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#A5D6FF]' : 'text-sky-700'}>"Modular Component Design & State Management"</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>commitment</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>: </span>
                            <span className={dark ? 'text-[#A5D6FF]' : 'text-sky-700'}>"Delivering Production-Ready Applications On Time"</span>
                            <span className={dark ? 'text-[#484F58]' : 'text-slate-400'}>,</span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }} className="pl-3 sm:pl-6 flex items-center gap-1.5 flex-wrap">
                            <span className={dark ? 'text-[#7EE787]' : 'text-teal-600'}>status</span>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-600'}>:</span>
                            <span className={`inline-flex items-center gap-1.5 text-[9px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md border ${dark
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-300'
                              }`}>
                              <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                              </span>
                              Open to New Opportunities
                            </span>
                          </motion.div>
                          <motion.div variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.3 } } }}>
                            <span className={dark ? 'text-[#C9D1D9]' : 'text-slate-700'}>{'};'}</span>
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {terminalTab === 'architecture' && (
                    <motion.div
                      key="arch"
                      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-3 text-xs sm:text-sm p-4 sm:p-6 flex-1 flex flex-col justify-start"
                    >
                      <div className="flex items-start  justify-between gap-2">
                        <h4 className={`font-bold font-inter tracking-tight text-sm sm:text-base ${heading}`}>Core Tech Stack</h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                        {stackItems.map((item, idx) => {
                          const StackIcon = item.icon;
                          return (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, y: 12, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 22,
                                delay: idx * 0.055,
                              }}
                              whileHover={{ y: -3, scale: 1.015 }}
                              className={`group/stack relative overflow-hidden p-3 sm:p-3.5 rounded-2xl border transition-colors duration-200 hover:border-cyan-400/40 ${innerBg}`}
                            >
                              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover/stack:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent" />
                              <span className={`font-bold inline-flex items-center gap-2 mb-1 text-xs sm:text-sm ${item.color}`}>
                                <StackIcon className="shrink-0 transition-transform duration-300 group-hover/stack:scale-110" /> {item.title}
                              </span>
                              <span className={`block text-[11px] sm:text-xs leading-relaxed ${subtext}`}>{item.tech}</span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {terminalTab === 'philosophy' && (
                    <motion.div
                      key="phil"
                      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-3 text-xs sm:text-sm p-4 sm:p-6 flex-1 flex flex-col justify-center"
                    >
                      <h4 className={`font-bold font-inter tracking-tight text-sm sm:text-base ${heading}`}>Engineering Focus</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                        {engineeringFocusItems.map((item, idx) => {
                          const FocusIcon = item.icon;
                          return (
                            <motion.li
                              key={idx}
                              initial={{ opacity: 0, y: 12, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 22,
                                delay: idx * 0.055,
                              }}
                              whileHover={{ y: -3, scale: 1.015 }}
                              className={`group/focus relative overflow-hidden flex items-start gap-2.5 p-2.5 sm:p-3 rounded-xl border transition-colors duration-200 hover:border-purple-400/40 ${innerBg}`}
                            >
                              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover/focus:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-purple-400/10 to-transparent" />
                              <FocusIcon className={`${item.iconColor} shrink-0 mt-0.5 text-sm transition-transform duration-300 group-hover/focus:scale-110`} />
                              <span className={subtext}>
                                <strong className={`block mb-0.5 ${heading}`}>{item.title}</strong>
                                {item.desc}
                              </span>
                            </motion.li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* 3. COMBINED BENTO GRID ROW: LEETCODE STATS + GITHUB ACTIVITY */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6 items-stretch">

            {/* LEETCODE MASTERY CARD (EQUAL HEIGHT) */}
            <div
              className="w-full bento-card rounded-3xl p-5 sm:p-6 md:p-7 flex flex-col justify-between h-full"
            >
              <div>
                {/* Header */}
                <div className="mb-3.5 flex flex-nowrap items-center justify-between gap-2">
                  <h3 className={`flex items-center gap-2 font-inter tracking-tight text-sm sm:text-base md:text-lg font-bold min-w-0 truncate ${heading}`}>
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border shadow-2xs ${dark
                        ? 'border-white/15 bg-[#1A1A1A]'
                        : 'border-slate-200 bg-white'
                        }`}
                    >
                      <LeetCodeBrandIcon dark={dark} className="h-4 w-4" />
                    </span>
                    <span className="sm:hidden truncate">LeetCode</span>
                    <span className="hidden sm:inline truncate">Algorithmic Mastery (LeetCode)</span>
                  </h3>
                  <a
                    href={LEETCODE_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LeetCode Profile"
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full border transition-colors ${dark
                      ? 'bg-[#282828] text-white border-[#FFA116]/40 hover:bg-[#333333]'
                      : 'bg-white text-[#1A1A1A] border-[#FFA116]/50 shadow-2xs hover:bg-amber-50/70'
                      }`}
                  >
                    <LeetCodeBrandIcon dark={dark} className="h-3.5 w-3.5 shrink-0" />
                    <span className="sm:hidden">Profile</span>
                    <span className="hidden sm:inline">@{LEETCODE_USERNAME}</span>
                    <FaExternalLinkAlt className="text-[10px] shrink-0 text-[#FFA116]" aria-hidden="true" />
                  </a>
                </div>

                {/* Sub-header summary & Global Rank badge (live API only) */}
                {leetcodeStatus === 'loaded' && activeLeetcode && (
                  <>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className={`font-semibold ${heading}`}>
                        {activeLeetcode.totalLabel} / {activeLeetcode.totalQuestions}{' '}
                        <span className={`font-normal ${subtext}`}>problems solved</span>
                      </span>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap ${dark
                        ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                        : 'bg-sky-50 text-sky-700 border-sky-200'
                        }`}>
                        <FaTrophy className="text-amber-500 text-[10px]" aria-hidden="true" />
                        <span>{activeLeetcode.badgeText}</span>
                      </span>
                    </div>

                    {/* Main Solved Stats: Balanced Side-by-Side Donut + Difficulty Breakdown (Unboxed) */}
                    <div className="flex flex-row items-center gap-3.5 sm:gap-5 py-1 mb-5">
                      <LeetCodeDonut
                        dark={dark}
                        totalSolved={activeLeetcode.totalSolvedNum}
                        totalQuestions={activeLeetcode.totalQuestionsNum}
                        totalLabel={activeLeetcode.totalLabel}
                        easy={activeLeetcode.easy}
                        medium={activeLeetcode.medium}
                        hard={activeLeetcode.hard}
                      />

                      <div
                        className={`flex-1 min-w-0 pl-3.5 sm:pl-5 border-l flex flex-col justify-center gap-2.5 sm:gap-3 ${dark ? 'border-white/10' : 'border-slate-200/90'
                          }`}
                      >
                        {[
                          {
                            label: 'Easy',
                            count: activeLeetcode.easy,
                            meta: activeLeetcode.easyMeta,
                            pct: activeLeetcode.easyPct,
                            dot: 'bg-emerald-500',
                            text: dark ? 'text-emerald-400' : 'text-emerald-600',
                            bar: 'bg-emerald-500',
                            delay: 0.15,
                          },
                          {
                            label: 'Medium',
                            count: activeLeetcode.medium,
                            meta: activeLeetcode.mediumMeta,
                            pct: activeLeetcode.mediumPct,
                            dot: 'bg-amber-500',
                            text: dark ? 'text-amber-400' : 'text-amber-600',
                            bar: 'bg-amber-500',
                            delay: 0.25,
                          },
                          {
                            label: 'Hard',
                            count: activeLeetcode.hard,
                            meta: activeLeetcode.hardMeta,
                            pct: activeLeetcode.hardPct,
                            dot: 'bg-rose-500',
                            text: dark ? 'text-rose-400' : 'text-rose-600',
                            bar: 'bg-rose-500',
                            delay: 0.35,
                          },
                        ].map((row) => (
                          <div key={row.label} className="space-y-1">
                            <div className="flex items-center justify-between gap-2 text-[10.5px] sm:text-xs font-mono leading-none">
                              <span className={`inline-flex items-center gap-1.5 font-bold whitespace-nowrap ${row.text}`}>
                                <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${row.dot}`} aria-hidden="true" />
                                {row.label}
                                <span className={`tabular-nums ${heading}`}>{row.count}</span>
                              </span>
                              <span className={`tabular-nums truncate ${subtext}`}>{row.meta}</span>
                            </div>
                            <div className={`w-full rounded-full h-2 overflow-hidden ${dark ? 'bg-slate-800/90' : 'bg-slate-200/90'}`}>
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${row.pct}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.9, delay: row.delay, ease: [0.22, 1, 0.36, 1] }}
                                className={`${row.bar} h-full rounded-full`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Live Recent Submissions Sub-Panel */}
                    <div
                      className={`p-3.5 rounded-2xl border mb-4 ${dark
                        ? 'bg-[#0D1117]/90 border-white/10'
                        : 'bg-slate-50/90 border-slate-200/90'
                        }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className={`text-[11px] font-bold uppercase tracking-wider ${heading}`}>
                          Recent Submissions
                        </span>
                        <span className={`text-[11px] font-mono font-semibold ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
                          {activeLeetcode.activeDays} {activeLeetcode.activeDays === 1 ? 'active day' : 'active days'}
                        </span>
                      </div>

                      {activeLeetcode.recentSubmissions.length > 0 ? (
                        <div className="space-y-1.5">
                          {activeLeetcode.recentSubmissions.map((sub, idx) => (
                            <a
                              key={`${sub.titleSlug}-${idx}`}
                              href={`https://leetcode.com/problems/${sub.titleSlug}/`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border text-xs transition-colors ${dark
                                ? 'bg-white/[0.03] border-white/10 text-slate-200 hover:border-amber-400/40'
                                : 'bg-white border-slate-200/90 text-slate-700 hover:border-amber-300'
                                }`}
                            >
                              <span className="font-medium truncate min-w-0">{sub.title}</span>
                              <span className="flex items-center gap-1.5 shrink-0">
                                {sub.lang && (
                                  <span className={`hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded ${dark ? 'bg-white/10 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                                    {sub.lang}
                                  </span>
                                )}
                                <span
                                  className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${sub.statusDisplay === 'Accepted'
                                    ? dark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-50 text-emerald-700'
                                    : dark ? 'bg-amber-500/15 text-amber-300' : 'bg-amber-50 text-amber-700'
                                    }`}
                                >
                                  {sub.statusDisplay}
                                </span>
                              </span>
                            </a>
                          ))}
                        </div>
                      ) : (
                        <p className={`text-xs ${subtext}`}>No recent submissions reported by LeetCode yet.</p>
                      )}
                    </div>
                  </>
                )}

                {leetcodeStatus === 'loading' && (
                  <div className="space-y-4 mb-5 animate-pulse" aria-label="Loading live LeetCode stats">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`h-4 w-36 rounded ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />
                      <div className={`h-5 w-24 rounded-full ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-5">
                      <div className={`h-[112px] w-[112px] rounded-full shrink-0 ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />
                      <div className="w-full space-y-3">
                        <div className={`h-3 w-full rounded-full ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />
                        <div className={`h-3 w-full rounded-full ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />
                        <div className={`h-3 w-full rounded-full ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />
                      </div>
                    </div>
                    <div className={`h-24 w-full rounded-2xl ${dark ? 'bg-white/5' : 'bg-slate-100'}`} />
                  </div>
                )}

                {leetcodeStatus === 'error' && (
                  <div
                    className={`mb-5 rounded-2xl border p-5 text-center ${dark
                      ? 'border-white/10 bg-[#0D1117]/90 text-slate-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                  >
                    <p className="text-sm font-semibold">Live LeetCode stats are currently unavailable.</p>
                    <p className={`mt-1 text-xs ${subtext}`}>
                      Unable to reach the LeetCode API right now. View live stats directly on your profile.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setLeetcodeRetry((n) => n + 1)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${dark
                          ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25'
                          : 'border-sky-300 bg-sky-50 text-sky-700 hover:bg-sky-100'
                          }`}
                      >
                        Retry
                      </button>
                      <a
                        href={LEETCODE_PROFILE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${dark
                          ? 'border-[#FFA116]/40 bg-[#282828] text-white hover:bg-[#333333]'
                          : 'border-[#FFA116]/50 bg-white text-[#1A1A1A] hover:bg-amber-50/70'
                          }`}
                      >
                        <LeetCodeBrandIcon dark={dark} className="h-3.5 w-3.5 shrink-0" />
                        <span>Open LeetCode</span>
                        <FaExternalLinkAlt className="text-[10px] text-[#FFA116]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Stat Badges - Live API values only */}
              <div className={`pt-4 border-t grid grid-cols-3 gap-2 sm:gap-3 text-center text-xs mt-auto ${dark ? 'border-slate-500/20' : 'border-slate-200'}`}>
                <div className={`p-2 sm:p-2.5 rounded-xl border min-w-0 ${dark ? 'bg-slate-500/10 border-slate-500/20' : 'bg-slate-100/80 border-slate-200/90'}`}>
                  <span className={`block text-[10px] truncate ${subtext}`}>Global Rank</span>
                  <span className={`block font-mono font-bold text-[11px] sm:text-xs truncate ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
                    {leetcodeStatus === 'loaded' && activeLeetcode ? activeLeetcode.rank : '—'}
                  </span>
                </div>
                <div className={`p-2 sm:p-2.5 rounded-xl border min-w-0 ${dark ? 'bg-slate-500/10 border-slate-500/20' : 'bg-slate-100/80 border-slate-200/90'}`}>
                  <span className={`block text-[10px] truncate ${subtext}`}>Contribution</span>
                  <span className={`block font-mono font-bold text-[11px] sm:text-xs truncate ${dark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                    {leetcodeStatus === 'loaded' && activeLeetcode ? activeLeetcode.contributionPoints : '—'}
                  </span>
                </div>
                <div className={`p-2 sm:p-2.5 rounded-xl border min-w-0 ${dark ? 'bg-slate-500/10 border-slate-500/20' : 'bg-slate-100/80 border-slate-200/90'}`}>
                  <span className={`block text-[10px] truncate ${subtext}`}>Acceptance</span>
                  <span className={`block font-mono font-bold text-[11px] sm:text-xs truncate ${dark ? 'text-amber-400' : 'text-amber-600'}`}>
                    {leetcodeStatus === 'loaded' && activeLeetcode ? activeLeetcode.acceptanceRate : '—'}
                  </span>
                </div>
              </div>
            </div>

            {/* GITHUB ACTIVITY CARD */}
            <div
              className="w-full bento-card rounded-3xl p-5 sm:p-6 md:p-7 flex flex-col justify-between h-full"
            >
              <div>
                <div className="mb-4 flex flex-nowrap items-center justify-between gap-2">
                  <h3 className={`flex items-center gap-2 font-inter tracking-tight text-sm sm:text-base font-bold md:text-lg min-w-0 truncate ${heading}`}>
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border shadow-2xs ${dark
                        ? 'border-white/20 bg-white text-[#181717]'
                        : 'border-[#24292F] bg-[#24292F] text-white'
                        }`}
                    >
                      <FaGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                    <span className="truncate">GitHub Activity</span>
                  </h3>
                  <a
                    href={activeGithub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub Profile"
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full border transition-colors ${dark
                      ? 'bg-[#24292F] text-white border-white/20 hover:bg-[#32383F]'
                      : 'bg-white text-[#24292F] border-[#D0D7DE] shadow-2xs hover:bg-[#F6F8FA]'
                      }`}
                  >
                    <FaGithub className={`text-sm shrink-0 ${dark ? 'text-white' : 'text-[#181717]'}`} aria-hidden="true" />
                    <span className="sm:hidden">GitHub</span>
                    <span className="hidden sm:inline">@{activeGithub.username || 'ErAbhishekNamdev'}</span>
                    <FaExternalLinkAlt className={`text-[10px] shrink-0 ${dark ? 'text-slate-300' : 'text-[#57606A]'}`} aria-hidden="true" />
                  </a>
                </div>

                <div className="mb-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${heading}`}>
                      {activeGithub.totalCount}{' '}
                      <span className={`font-normal ${subtext}`}>{activeGithub.subtitle}</span>
                    </span>
                  </div>

                  <div
                    className={`overflow-x-auto rounded-2xl border p-3 ${dark ? 'border-white/10 bg-[#0D1117]/90' : 'border-slate-200/90 bg-slate-50/90'
                      }`}
                  >
                    <div className="min-w-[390px] sm:min-w-0">
                      <div className={`mb-1.5 grid grid-cols-12 font-mono text-[9px] sm:text-[10px] ${subtext}`}>
                        {(activeGithub.months || ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']).map((m, idx) => (
                          <span key={`${m}-${idx}`}>{m}</span>
                        ))}
                      </div>

                      <div
                        className="grid grid-flow-col grid-rows-7 gap-[2px] sm:gap-[2.5px]"
                        style={{ gridTemplateColumns: 'repeat(44, minmax(0, 1fr))' }}
                      >
                        {Array.from({ length: 308 }).map((_, idx) => {
                          const liveDay = activeGithub.days?.[idx];
                          const col = Math.floor(idx / 7);
                          const row = idx % 7;
                          const intensity = activeGithub.weekIntensity[col] ?? 0;
                          const seed = (col * 17 + row * 31 + 9) % 10;
                          let level = 0;

                          if (liveDay) {
                            level = Math.min(4, Math.max(0, liveDay.level ?? 0));
                          } else if (intensity === 4) {
                            level = seed === 0 ? 1 : seed < 3 ? 2 : seed < 7 ? 3 : 4;
                          } else if (intensity === 3) {
                            level = seed < 2 ? 1 : seed < 5 ? 2 : seed < 8 ? 3 : 4;
                          } else if (intensity === 2) {
                            level = seed < 3 ? 0 : seed < 6 ? 1 : seed < 9 ? 2 : 3;
                          } else if (intensity === 1) {
                            level = seed < 6 ? 0 : seed < 9 ? 1 : 2;
                          }

                          const cellColors = dark
                            ? ['bg-[#161B22]', 'bg-[#0E4429]', 'bg-[#006D32]', 'bg-[#26A641]', 'bg-[#39D353]']
                            : ['bg-[#EBEDF0]', 'bg-[#9BE9A8]', 'bg-[#40C463]', 'bg-[#30A14E]', 'bg-[#216E39]'];

                          const tooltip = liveDay
                            ? `${liveDay.date}: ${liveDay.count} ${liveDay.count === 1 ? 'contribution' : 'contributions'}`
                            : level === 0
                              ? 'No contributions'
                              : `${level * 3 + (seed % 4)} contributions`;

                          return (
                            <div
                              key={idx}
                              className={`aspect-square w-full cursor-pointer rounded-[2px] transition-transform duration-150 hover:scale-125 ${cellColors[level]}`}
                              title={tooltip}
                            />
                          );
                        })}
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[10px]">
                        <span className={`font-medium ${subtext}`}>{activeGithub.badgeLabel}</span>
                        <div className={`flex items-center gap-1 font-medium ${subtext}`}>
                          <span>Less</span>
                          {[0, 1, 2, 3, 4].map((lvl) => {
                            const legendColors = dark
                              ? ['bg-[#161B22]', 'bg-[#0E4429]', 'bg-[#006D32]', 'bg-[#26A641]', 'bg-[#39D353]']
                              : ['bg-[#EBEDF0]', 'bg-[#9BE9A8]', 'bg-[#40C463]', 'bg-[#30A14E]', 'bg-[#216E39]'];
                            return <span key={lvl} className={`h-2.5 w-2.5 rounded-[2px] ${legendColors[lvl]}`} />;
                          })}
                          <span>More</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[11px]">
                    <span className={subtext}>{activeGithub.stackLabel}</span>
                    <span className={`max-w-full truncate font-semibold ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
                      {activeGithub.stackSummary}
                    </span>
                  </div>
                  <div className={`flex h-2 gap-0.5 overflow-hidden rounded-full ${dark ? 'bg-slate-800/80' : 'bg-slate-200/80'}`}>
                    {activeGithub.segments.map((seg, idx) => (
                      <div
                        key={seg.label}
                        style={{ width: `${seg.pct}%` }}
                        className={`${seg.color} h-full transition-all duration-500 ${idx === 0 ? 'rounded-l-full' : ''} ${idx === activeGithub.segments.length - 1 ? 'rounded-r-full' : ''}`}
                        title={`${seg.label} (${seg.pct}%)`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px]">
                    {activeGithub.segments.map((seg) => (
                      <span key={seg.label} className={`inline-flex items-center gap-1.5 ${subtext}`}>
                        <span className={`h-2 w-2 rounded-full ${seg.color}`} />
                        {seg.label} {seg.pct}%
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Stat Badges - Aligned & Matched with LeetCode Card */}
              <div className={`pt-4 border-t grid grid-cols-3 gap-2.5 sm:gap-3 text-center text-xs mt-auto ${dark ? 'border-slate-500/20' : 'border-slate-200'}`}>
                {activeGithub.stats.map((st) => {
                  const valueColor =
                    st.tone === 'emerald'
                      ? dark ? 'text-emerald-400' : 'text-emerald-600'
                      : st.tone === 'purple'
                        ? dark ? 'text-purple-400' : 'text-violet-600'
                        : dark ? 'text-cyan-400' : 'text-sky-600';
                  return (
                    <div
                      key={st.label}
                      className={`p-2 sm:p-2.5 rounded-xl border ${dark ? 'bg-slate-500/10 border-slate-500/20' : 'bg-slate-100/80 border-slate-200/90'}`}
                    >
                      <span className={`block text-[10px] ${subtext}`}>{st.label}</span>
                      <span className={`font-mono font-bold ${valueColor}`}>{st.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 4. CORE COMPETENCIES & TECHNICAL SKILLS FILTER (HIDDEN ON MOBILE SCREEN DEVICES) */}
        <div
          ref={skillsSectionRef}
          className={`hidden sm:block w-full rounded-2xl p-5 md:p-6 border transition-colors duration-300 ${dark
            ? 'bg-gradient-to-br from-[#0F172A]/95 via-[#111C35]/95 to-[#0B1120] border-white/[0.12] shadow-[0_14px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)]'
            : 'bg-white border-slate-200/90 shadow-sm'
            }`}
        >
          <div className={`flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b ${dark ? 'border-white/[0.08]' : 'border-slate-200/80'}`}>
            <div>
              <h3 className={`text-base md:text-lg font-bold font-inter tracking-tight ${heading}`}>
                Core Competencies &amp; Technical Skills
              </h3>
              <p className={`text-xs mt-0.5 ${subtext}`}>
                Technical toolkit filtered by specialization
              </p>
            </div>

            {/* Clean Segmented Filter Pills */}
            <LayoutGroup id="about-skills-filter-group">
              <div
                className={`flex flex-wrap items-center gap-1 p-1 rounded-xl shrink-0 max-w-full border ${dark
                  ? 'bg-[#090E1B]/90 border-white/10'
                  : 'bg-slate-100 border-slate-200/80'
                  }`}
              >
                {skillCategories.map(cat => {
                  const isActive = selectedSkillCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedSkillCategory(cat)}
                      className={`relative px-2.5 sm:px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-medium whitespace-nowrap transition-colors duration-200 ${isActive
                        ? dark
                          ? 'text-slate-950 font-bold'
                          : 'text-white font-semibold'
                        : dark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aboutSkillFilterPill"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                          className={`absolute inset-0 rounded-lg ${dark
                            ? 'bg-gradient-to-r from-[#00D4FF] to-[#3B82F6] shadow-[0_0_14px_rgba(0,212,255,0.35)]'
                            : 'bg-gradient-to-r from-sky-600 to-indigo-600 shadow-sm'
                            }`}
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          {/* Clean Minimal Skill Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkillCategory}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
            >
              {filteredSkills.map((s, idx) => {
                const catStyle = SKILL_CATEGORY_STYLES[s.category] || SKILL_CATEGORY_STYLES['Frontend & UI'];
                return (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.025 }}
                    className={`group p-3.5 rounded-xl border flex flex-col justify-between gap-3 transition-all duration-200 ${dark
                      ? 'bg-[#141E36]/85 border-white/[0.1] hover:bg-[#182440] hover:border-cyan-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
                      : 'bg-slate-50/75 border-slate-200/85 hover:bg-white hover:border-sky-300 hover:shadow-sm'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`text-base sm:text-lg w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${dark
                            ? 'bg-[#0C1324] border-white/10'
                            : 'bg-white border-slate-200/90 shadow-sm'
                            }`}
                        >
                          {s.icon}
                        </div>
                        <h4 className={`text-xs xl:text-[13px] font-semibold leading-snug truncate ${heading}`}>
                          {s.name}
                        </h4>
                      </div>
                      <span
                        className={`text-[11px] font-mono font-bold shrink-0 tabular-nums ${dark ? 'text-cyan-300' : 'text-sky-700'
                          }`}
                      >
                        {s.level}
                      </span>
                    </div>

                    {/* Vibrant Gradient Progress Bar */}
                    <div className={`w-full h-1.5 rounded-full overflow-hidden ${dark ? 'bg-slate-800/90' : 'bg-slate-200/80'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: skillsInView ? s.level : 0 }}
                        transition={{ duration: 0.7, delay: 0.05 + idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full bg-gradient-to-r ${dark ? `${catStyle.barDark} shadow-[0_0_8px_rgba(56,189,248,0.4)]` : catStyle.barLight}`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
