import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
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
    dark: {
      shell: 'border-sky-500/50 hover:border-sky-400/75 bg-gradient-to-br from-sky-950/55 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(14,165,233,0.18)] hover:shadow-[0_12px_40px_rgba(14,165,233,0.28)]',
      accentBar: 'bg-gradient-to-b from-sky-300 via-sky-400 to-cyan-500 shadow-[0_0_14px_rgba(14,165,233,0.75)]',
      glow: 'from-sky-400/25 via-sky-500/10 to-transparent',
      icon: 'bg-gradient-to-br from-sky-500/35 to-cyan-600/10 border-sky-400/55 text-sky-300 shadow-[0_0_24px_rgba(14,165,233,0.35)]',
      title: 'text-sky-400',
    },
    light: {
      shell: 'border-sky-300/90 hover:border-sky-400 bg-gradient-to-br from-sky-50 via-white to-cyan-50 shadow-[0_6px_28px_rgba(14,165,233,0.14)] hover:shadow-[0_10px_36px_rgba(14,165,233,0.2)]',
      accentBar: 'bg-gradient-to-b from-sky-400 to-cyan-500 shadow-[0_0_8px_rgba(14,165,233,0.45)]',
      glow: 'from-sky-100/90 via-cyan-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-sky-100 to-cyan-100 border-sky-300 text-sky-600 shadow-sm',
      title: 'text-sky-700',
    },
  },
  indigo: {
    dark: {
      shell: 'border-indigo-500/45 hover:border-indigo-400/70 bg-gradient-to-br from-indigo-950/50 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(99,102,241,0.12)] hover:shadow-[0_12px_40px_rgba(99,102,241,0.22)]',
      accentBar: 'bg-gradient-to-b from-indigo-300 via-indigo-400 to-blue-500 shadow-[0_0_12px_rgba(99,102,241,0.6)]',
      glow: 'from-indigo-400/20 via-indigo-500/8 to-transparent',
      icon: 'bg-gradient-to-br from-indigo-500/30 to-indigo-600/10 border-indigo-400/50 text-indigo-300 shadow-[0_0_24px_rgba(99,102,241,0.3)]',
      title: 'text-indigo-300',
    },
    light: {
      shell: 'border-indigo-300/90 hover:border-indigo-400 bg-gradient-to-br from-indigo-50 via-white to-blue-50 shadow-[0_6px_28px_rgba(99,102,241,0.1)]',
      accentBar: 'bg-gradient-to-b from-indigo-400 to-blue-500',
      glow: 'from-indigo-100/90 via-blue-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-indigo-100 to-blue-100 border-indigo-300 text-indigo-600 shadow-sm',
      title: 'text-indigo-700',
    },
  },
  emerald: {
    dark: {
      shell: 'border-emerald-500/45 hover:border-emerald-400/70 bg-gradient-to-br from-emerald-950/50 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(16,185,129,0.12)] hover:shadow-[0_12px_40px_rgba(16,185,129,0.22)]',
      accentBar: 'bg-gradient-to-b from-emerald-300 via-emerald-400 to-teal-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]',
      glow: 'from-emerald-400/20 via-emerald-500/8 to-transparent',
      icon: 'bg-gradient-to-br from-emerald-500/30 to-emerald-600/10 border-emerald-400/50 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.3)]',
      title: 'text-emerald-300',
    },
    light: {
      shell: 'border-emerald-300/90 hover:border-emerald-400 bg-gradient-to-br from-emerald-50 via-white to-teal-50 shadow-[0_6px_28px_rgba(16,185,129,0.1)]',
      accentBar: 'bg-gradient-to-b from-emerald-400 to-teal-500',
      glow: 'from-emerald-100/90 via-teal-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-emerald-100 to-teal-100 border-emerald-300 text-emerald-600 shadow-sm',
      title: 'text-emerald-700',
    },
  },
  amber: {
    dark: {
      shell: 'border-amber-500/45 hover:border-amber-400/70 bg-gradient-to-br from-amber-950/40 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(245,158,11,0.12)] hover:shadow-[0_12px_40px_rgba(245,158,11,0.22)]',
      accentBar: 'bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 shadow-[0_0_12px_rgba(245,158,11,0.6)]',
      glow: 'from-amber-400/20 via-amber-500/8 to-transparent',
      icon: 'bg-gradient-to-br from-amber-500/30 to-amber-600/10 border-amber-400/50 text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.3)]',
      title: 'text-amber-300',
    },
    light: {
      shell: 'border-amber-300/90 hover:border-amber-400 bg-gradient-to-br from-amber-50 via-white to-orange-50 shadow-[0_6px_28px_rgba(245,158,11,0.1)]',
      accentBar: 'bg-gradient-to-b from-amber-400 to-orange-500',
      glow: 'from-amber-100/90 via-orange-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-amber-100 to-orange-100 border-amber-300 text-amber-600 shadow-sm',
      title: 'text-amber-700',
    },
  },
  violet: {
    dark: {
      shell: 'border-violet-500/45 hover:border-violet-400/70 bg-gradient-to-br from-violet-950/50 via-[#101929] to-[#0a101c] shadow-[0_8px_32px_rgba(139,92,246,0.12)] hover:shadow-[0_12px_40px_rgba(139,92,246,0.22)]',
      accentBar: 'bg-gradient-to-b from-violet-300 via-violet-400 to-purple-500 shadow-[0_0_12px_rgba(139,92,246,0.6)]',
      glow: 'from-violet-400/20 via-violet-500/8 to-transparent',
      icon: 'bg-gradient-to-br from-violet-500/30 to-violet-600/10 border-violet-400/50 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.3)]',
      title: 'text-violet-300',
    },
    light: {
      shell: 'border-violet-300/90 hover:border-violet-400 bg-gradient-to-br from-violet-50 via-white to-purple-50 shadow-[0_6px_28px_rgba(139,92,246,0.1)]',
      accentBar: 'bg-gradient-to-b from-violet-400 to-purple-500',
      glow: 'from-violet-100/90 via-purple-50/50 to-transparent',
      icon: 'bg-gradient-to-br from-violet-100 to-purple-100 border-violet-300 text-violet-600 shadow-sm',
      title: 'text-violet-700',
    },
  },
};

const coreMetrics = [
  { icon: FaBriefcase, theme: 'cyan', value: '1.5+ Yrs', title: 'Experience', sub: 'Full-Stack & UI' },
  { icon: FaRocket, theme: 'indigo', value: '20+', title: 'Projects Done', sub: 'Web & AI Apps' },
  { icon: FaHandshake, theme: 'emerald', value: '15+', title: 'Happy Clients', sub: '100% Client Rating' },
  { icon: FaFire, theme: 'amber', value: '1,000+', title: 'LeetCode Solved', sub: 'Top 8% Worldwide' },
  { icon: FaGraduationCap, theme: 'violet', value: '7.0 CGPA', title: 'B.Tech IT IGEC', sub: 'Class of 2024 (MP)' },
];

function MetricCard({ metric, dark, compact = false }) {
  const Icon = metric.icon;
  const t = METRIC_THEMES[metric.theme][dark ? 'dark' : 'light'];

  return (
    <div
      className={`group rounded-2xl flex items-center text-left transition-all duration-300 relative overflow-hidden border backdrop-blur-md hover:-translate-y-1 ${t.shell} ${compact ? 'p-3 gap-2.5 w-[180px] shrink-0' : 'p-4 md:p-5 2xl:p-6 gap-3.5 2xl:gap-4 pl-4 md:pl-5 2xl:pl-6'}`}
    >
      <div className={`absolute left-0 top-2.5 bottom-2.5 w-[4px] rounded-r-full z-[2] ${t.accentBar}`} />
      <div className={`absolute inset-0 bg-gradient-to-br ${t.glow} pointer-events-none rounded-2xl z-[1]`} />

      <div className={`relative z-[3] rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-110 ${t.icon} ${compact ? 'w-9 h-9' : 'w-11 h-11 2xl:w-14 2xl:h-14'}`}>
        <Icon className={compact ? 'text-sm' : 'text-lg 2xl:text-2xl'} />
      </div>
      <div className="relative z-[3] min-w-0 flex-1">
        <span className={`font-extrabold font-mono tracking-tight block leading-none ${compact ? 'text-base' : 'text-xl md:text-2xl 2xl:text-3xl'} ${dark ? 'text-white' : 'text-slate-900'}`}>
          {metric.value}
        </span>
        <span className={`font-bold block truncate mt-1 ${compact ? 'text-[10px]' : 'text-xs md:text-sm 2xl:text-base'} ${t.title}`}>
          {metric.title}
        </span>
        <span className={`block truncate mt-0.5 ${compact ? 'text-[9px]' : 'text-[10px] md:text-xs 2xl:text-sm'} ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          {metric.sub}
        </span>
      </div>
    </div>
  );
}

function LeetCodeDonut({ dark }) {
  const size = 112;
  const stroke = 9;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  // Segments matching Easy (420), Medium (460), Hard (120) = 1,000+ solved
  const gap = 5;
  const easyLen = circumference * 0.42 - gap;
  const medLen = circumference * 0.46 - gap;
  const hardLen = circumference * 0.12 - gap;

  const trackBg = dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.07)';

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke={trackBg} strokeWidth={stroke} fill="none" />
        {/* Easy Segment */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={dark ? '#34D399' : '#10B981'}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${easyLen} ${circumference}`}
          strokeDashoffset={0}
        />
        {/* Medium Segment */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={dark ? '#FBBF24' : '#F59E0B'}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${medLen} ${circumference}`}
          strokeDashoffset={-(circumference * 0.42)}
        />
        {/* Hard Segment */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={dark ? '#FB7185' : '#F43F5E'}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${hardLen} ${circumference}`}
          strokeDashoffset={-(circumference * 0.88)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className={`text-xl font-extrabold font-mono leading-none ${dark ? 'text-white' : 'text-slate-900'}`}>1,000+</span>
        <span className={`mt-1 text-[10px] font-mono font-bold uppercase tracking-wider ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
          Solved
        </span>
      </div>
    </div>
  );
}

const GITHUB_PROFILES = {
  company: {
    id: 'company',
    tabLabel: 'Company',
    handle: '@abhishek2234',
    url: 'https://github.com/abhishek2234',
    totalCount: '3,361',
    subtitle: 'contributions in 2026',
    badgeLabel: 'Company Repos',
    // 44-week cadence matching @abhishek2234: active Jan/Mar, dip Apr, ramp May-Jun, peak Jul-Oct, steady Nov
    weekIntensity: [
      0, 0, 1, 2, 2, 1, 1, 0, 1, 2, 2, 1, 1, 2, 1, 0, 1, 1, 2, 2, 2, 3,
      2, 2, 3, 2, 3, 3, 4, 3, 4, 4, 4, 4, 4, 3, 4, 3, 3, 2, 2, 2, 1, 1,
    ],
    stackLabel: 'Company Codebase Stack',
    stackSummary: 'React / Next.js • TS • Node • Tailwind',
    segments: [
      { label: 'React / Next', pct: 48, color: 'bg-sky-500' },
      { label: 'TS / JS', pct: 28, color: 'bg-blue-500' },
      { label: 'Node / APIs', pct: 14, color: 'bg-emerald-500' },
      { label: 'Tailwind', pct: 10, color: 'bg-violet-500' },
    ],
    stats: [
      { label: 'Company (2026)', value: '3,361', tone: 'emerald' },
      { label: 'Peak Sprint', value: 'Jul – Oct', tone: 'purple' },
      { label: 'Visibility', value: 'Private Repos', tone: 'cyan' },
    ],
  },
  personal: {
    id: 'personal',
    tabLabel: 'Personal',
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
      { label: 'Personal (2026)', value: '263', tone: 'emerald' },
      { label: 'Achievements', value: 'Pull Shark ×2', tone: 'purple' },
      { label: 'Combined 2026', value: '3,624+', tone: 'cyan' },
    ],
  },
};

export default function About() {
  const [terminalTab, setTerminalTab] = useState('profile');
  const [githubMode, setGithubMode] = useState('company');
  const [selectedSkillCategory, setSelectedSkillCategory] = useState('All Stack');
  const { dark } = useTheme();
  const activeGithub = GITHUB_PROFILES[githubMode];

  const subtext = dark ? 'text-slate-400' : 'text-slate-500';
  const heading = dark ? 'text-white' : 'text-slate-900';
  const innerBg = dark ? 'bg-[#1E293B]/80 border-white/15 hover:border-cyan-400/50 shadow-sm' : 'bg-slate-50/90 border-slate-200 hover:border-sky-500/40';

  const skillCategories = ['All Stack', 'Frontend & UI', 'Backend & APIs', 'Cloud & DevOps', 'AI & Core CS'];

  const filteredSkills = selectedSkillCategory === 'All Stack'
    ? skillsMatrix
    : skillsMatrix.filter(s => s.category === selectedSkillCategory);

  return (
    <section id="about" className={`py-16 md:py-24 px-4 section-spotlight transition-colors duration-300 relative overflow-x-hidden ${dark ? 'bg-[#05070E]' : 'bg-[#F4F6FB]'}`}>
      {/* Enhanced Background Ambient Glowing Spotlights */}
      <div className="absolute top-10 -left-20 w-[500px] h-[500px] bg-cyan-500/20 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[500px] h-[500px] bg-purple-600/20 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-container mx-auto px-4 md:px-6 2xl:px-12 relative z-10 space-y-10 md:space-y-14 2xl:space-y-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-extrabold font-syne tracking-tight">
            <span className={heading}>About </span>
            {/* <span className="gradient-text-cyan-purple">Me</span> */}
          </h2>
          <p className={`max-w-2xl 2xl:max-w-3xl mx-auto mt-4 text-sm md:text-base 2xl:text-lg font-medium ${subtext}`}>
            Driven Software Engineer specializing in scalable full-stack web applications, interactive UI components, microservices, and algorithmic problem solving.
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
                <MetricCard metric={m} dark={dark} compact />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5 2xl:gap-6">
          {coreMetrics.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
            >
              <MetricCard metric={m} dark={dark} />
            </motion.div>
          ))}
        </div>

        {/* 2. MAIN SPLIT SECTION: ORBIT ON LEFT, DEVELOPER_CONFIG.TS ON RIGHT */}
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 2xl:gap-10 w-full items-stretch">

          {/* LEFT SIDE: INTERACTIVE TECH ORBIT CARD */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 bento-card rounded-3xl p-5 md:p-7 2xl:p-9 flex flex-col items-center justify-between relative overflow-hidden min-h-0 lg:min-h-[460px] 2xl:min-h-[540px]"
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
                <h3 className={`font-bold font-syne text-base md:text-lg 2xl:text-xl text-center sm:text-left ${heading}`}>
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
                  className={`relative w-[145px] h-[145px] sm:w-[155px] sm:h-[155px] md:w-[165px] md:h-[165px] 2xl:w-[175px] 2xl:h-[175px] rounded-full flex flex-col items-center justify-center text-center px-2 py-2.5 sm:px-3 sm:py-3 overflow-hidden backdrop-blur-2xl transition-all duration-300 group-hover:scale-105 ${dark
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
                    className={`relative text-[11.5px] sm:text-[13px] md:text-[14px] font-bold tracking-tight leading-tight block w-full whitespace-nowrap text-center ${dark
                      ? 'text-white drop-shadow-[0_2px_8px_rgba(0,212,255,0.4)]'
                      : 'text-slate-900'
                      }`}
                    style={{ fontFamily: "'Syne', sans-serif" }}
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
          </motion.div>

          {/* RIGHT SIDE: DEVELOPER_CONFIG.TS TERMINAL CARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 bento-card rounded-3xl flex flex-col justify-between relative overflow-hidden min-h-0 lg:min-h-[460px] 2xl:min-h-[540px]"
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
              <div className={`flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-lg sm:rounded-xl shrink-0 ${dark ? 'bg-black/30 border border-white/10' : 'bg-slate-200/70 border border-slate-300'}`}>
                {[
                  { id: 'profile', label: 'Profile', fullLabel: 'Profile.json' },
                  { id: 'architecture', label: 'Stack', fullLabel: 'Stack' },
                  { id: 'philosophy', label: 'Focus', fullLabel: 'Focus' },
                ].map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTerminalTab(t.id)}
                    className={`px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-mono whitespace-nowrap transition-all duration-200 ${terminalTab === t.id
                      ? dark
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                        : 'bg-white text-sky-700 font-bold shadow-sm border border-sky-200'
                      : dark
                        ? 'text-[#8B949E] hover:text-white font-medium'
                        : 'text-slate-500 hover:text-slate-800 font-medium'
                      }`}
                  >
                    <span className="sm:hidden">{t.label}</span>
                    <span className="hidden sm:inline">{t.fullLabel}</span>
                  </button>
                ))}
              </div>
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
                  <motion.div key="arch" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-3 text-xs sm:text-sm p-4 sm:p-6 flex-1 flex flex-col justify-center">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`font-bold font-syne text-sm sm:text-base ${heading}`}>Core Tech Stack</h4>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                      {stackItems.map((item, idx) => {
                        const StackIcon = item.icon;
                        return (
                          <div
                            key={idx}
                            className={`p-3 sm:p-3.5 rounded-2xl border transition-colors duration-200 hover:border-cyan-400/30 ${innerBg}`}
                          >
                            <span className={`font-bold inline-flex items-center gap-2 mb-1 text-xs sm:text-sm ${item.color}`}>
                              <StackIcon className="shrink-0" /> {item.title}
                            </span>
                            <span className={`block text-[11px] sm:text-xs leading-relaxed ${subtext}`}>{item.tech}</span>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {terminalTab === 'philosophy' && (
                  <motion.div key="phil" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-3 text-xs sm:text-sm p-4 sm:p-6 flex-1 flex flex-col justify-center">
                    <h4 className={`font-bold font-syne text-sm sm:text-base ${heading}`}>Engineering Focus</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                      {engineeringFocusItems.map((item, idx) => {
                        const FocusIcon = item.icon;
                        return (
                          <li key={idx} className={`flex items-start gap-2.5 p-2.5 sm:p-3 rounded-xl border ${innerBg}`}>
                            <FocusIcon className={`${item.iconColor} shrink-0 mt-0.5 text-sm`} />
                            <span className={subtext}>
                              <strong className={`block mb-0.5 ${heading}`}>{item.title}</strong>
                              {item.desc}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* 3. COMBINED BENTO GRID ROW: LEETCODE STATS (6 COLS) + GITHUB ACTIVITY (6 COLS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">

          {/* LEETCODE MASTERY CARD (6 COLS - EQUAL HEIGHT) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="col-span-12 lg:col-span-6 bento-card rounded-3xl p-5 sm:p-6 md:p-7 flex flex-col justify-between h-full"
          >
            <div>
              {/* Header */}
              <div className="flex flex-wrap justify-between items-center gap-2 mb-5">
                <h3 className={`font-bold text-base md:text-lg font-syne flex items-center gap-2.5 ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
                  <FaCode className="text-xl shrink-0" />
                  <span>Algorithmic Mastery (LeetCode)</span>
                </h3>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border flex items-center gap-1.5 ${dark
                  ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                  : 'bg-sky-50 text-sky-700 border-sky-200'
                  }`}>
                  <FaTrophy className="text-amber-500 text-xs" /> Top 8% Global
                </span>
              </div>

              {/* Main Solved Stats: 3-Segment Donut + Difficulty Bars */}
              <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 mb-5">
                <LeetCodeDonut dark={dark} />

                <div className="w-full space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className={`font-bold ${dark ? 'text-emerald-400' : 'text-emerald-600'}`}>Easy (420)</span>
                      <span className={subtext}>Beats 84%</span>
                    </div>
                    <div className={`w-full rounded-full h-2 overflow-hidden ${dark ? 'bg-slate-800/80' : 'bg-slate-200/80'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '84%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="bg-emerald-500 h-full rounded-full"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className={`font-bold ${dark ? 'text-amber-400' : 'text-amber-600'}`}>Medium (460)</span>
                      <span className={subtext}>Beats 92%</span>
                    </div>
                    <div className={`w-full rounded-full h-2 overflow-hidden ${dark ? 'bg-slate-800/80' : 'bg-slate-200/80'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '92%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="bg-amber-500 h-full rounded-full"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className={`font-bold ${dark ? 'text-rose-400' : 'text-rose-600'}`}>Hard (120)</span>
                      <span className={subtext}>Beats 78%</span>
                    </div>
                    <div className={`w-full rounded-full h-2 overflow-hidden ${dark ? 'bg-slate-800/80' : 'bg-slate-200/80'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '78%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="bg-rose-500 h-full rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Core DSA Focus Areas Sub-Panel (fills dead space cleanly & balances GitHub card) */}
              <div
                className={`p-3.5 rounded-2xl border mb-4 ${dark
                  ? 'bg-[#0D1117]/90 border-white/10'
                  : 'bg-slate-50/90 border-slate-200/90'
                  }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${heading}`}>
                    Core DSA Patterns
                  </span>
                  <span className={`text-[11px] font-mono font-semibold ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
                    O(n) / Optimal Focus
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { name: 'Arrays & Hashing', count: '220+' },
                    { name: 'Trees & Graphs', count: '185+' },
                    { name: 'Dynamic Prog.', count: '160+' },
                    { name: 'Sliding Window', count: '135+' },
                    { name: 'Binary Search', count: '120+' },
                    { name: 'Backtracking', count: '95+' },
                  ].map((topic) => (
                    <div
                      key={topic.name}
                      className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] ${dark
                        ? 'bg-white/[0.03] border-white/10 text-slate-200'
                        : 'bg-white border-slate-200/90 text-slate-700'
                        }`}
                    >
                      <span className="truncate font-medium">{topic.name}</span>
                      <span className={`font-mono font-bold shrink-0 ${dark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        {topic.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stat Badges - Matched with GitHub Card */}
            <div className={`pt-4 border-t grid grid-cols-3 gap-2.5 sm:gap-3 text-center text-xs mt-auto ${dark ? 'border-slate-500/20' : 'border-slate-200'}`}>
              <div className={`p-2 sm:p-2.5 rounded-xl border ${dark ? 'bg-slate-500/10 border-slate-500/20' : 'bg-slate-100/80 border-slate-200/90'}`}>
                <span className={`block text-[10px] ${subtext}`}>Max Streak</span>
                <span className={`font-mono font-bold ${dark ? 'text-emerald-400' : 'text-emerald-600'}`}>45 Days</span>
              </div>
              <div className={`p-2 sm:p-2.5 rounded-xl border ${dark ? 'bg-slate-500/10 border-slate-500/20' : 'bg-slate-100/80 border-slate-200/90'}`}>
                <span className={`block text-[10px] ${subtext}`}>Global Rating</span>
                <span className={`font-mono font-bold ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>1,850+</span>
              </div>
              <div className={`p-2 sm:p-2.5 rounded-xl border ${dark ? 'bg-slate-500/10 border-slate-500/20' : 'bg-slate-100/80 border-slate-200/90'}`}>
                <span className={`block text-[10px] ${subtext}`}>Contest Badge</span>
                <span className={`font-mono font-bold ${dark ? 'text-amber-400' : 'text-amber-600'}`}>Knight 🏅</span>
              </div>
            </div>
          </motion.div>

          {/* GITHUB ACTIVITY CARD — COMPANY & PERSONAL SWITCHER (6 COLS - EQUAL HEIGHT) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="col-span-12 lg:col-span-6 bento-card rounded-3xl p-5 sm:p-6 md:p-7 flex flex-col justify-between h-full"
          >
            <div>
              {/* Header + Company / Personal Switcher */}
              <div className="flex flex-wrap justify-between items-center gap-2.5 mb-4">
                <h3 className={`font-bold text-base md:text-lg font-syne flex items-center gap-2.5 ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
                  <FaGithub className="text-xl shrink-0" />
                  <span>GitHub Activity</span>
                </h3>

                {/* Account Mode Switcher: Company vs Personal */}
                <div
                  className={`inline-flex items-center gap-1 p-1 rounded-xl border ${dark
                    ? 'bg-[#0D1117] border-[#30363D]'
                    : 'bg-slate-200/75 border-slate-300'
                    }`}
                >
                  {[
                    { key: 'company', label: 'Company', Icon: FaBriefcase },
                    { key: 'personal', label: 'Personal', Icon: FaUserCheck },
                  ].map(({ key, label, Icon }) => {
                    const isActive = githubMode === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setGithubMode(key)}
                        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-[11px] font-semibold transition-all duration-200 ${isActive
                          ? dark
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                            : 'bg-white text-sky-700 border border-slate-200 shadow-sm'
                          : dark
                            ? 'text-slate-400 hover:text-slate-200 border border-transparent'
                            : 'text-slate-600 hover:text-slate-900 border border-transparent'
                          }`}
                      >
                        <Icon className="text-[10px]" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Account Meta Row + Heatmap */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGithub.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="space-y-2.5 mb-5">
                    <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
                      <span className={`font-semibold ${heading}`}>
                        {activeGithub.totalCount}{' '}
                        <span className={`font-normal ${subtext}`}>{activeGithub.subtitle}</span>
                      </span>
                      <a
                        href={activeGithub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1.5 transition-transform hover:scale-105 ${dark
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:border-emerald-400/60'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-300'
                          }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>{activeGithub.handle} ↗</span>
                      </a>
                    </div>

                    <div
                      className={`p-3 rounded-2xl border overflow-x-auto ${dark
                        ? 'bg-[#0D1117]/90 border-white/10'
                        : 'bg-slate-50/90 border-slate-200/90'
                        }`}
                    >
                      <div className="min-w-[390px] sm:min-w-0">
                        {/* Aligned Month Labels Row */}
                        <div className={`grid grid-cols-12 text-[9px] sm:text-[10px] font-mono mb-1.5 ${subtext}`}>
                          {['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map((m) => (
                            <span key={m}>{m}</span>
                          ))}
                        </div>

                        {/* Crisp 7-Row x 44-Col Authentic GitHub Heatmap */}
                        <div
                          className="grid grid-flow-col grid-rows-7 gap-[2px] sm:gap-[2.5px]"
                          style={{ gridTemplateColumns: 'repeat(44, minmax(0, 1fr))' }}
                        >
                          {Array.from({ length: 308 }).map((_, idx) => {
                            const col = Math.floor(idx / 7);
                            const row = idx % 7;
                            const intensity = activeGithub.weekIntensity[col] ?? 0;
                            const seed = (col * 17 + row * 31 + (githubMode === 'personal' ? 9 : 5)) % 10;
                            let level = 0;
                            if (intensity === 4) {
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

                            return (
                              <div
                                key={idx}
                                className={`aspect-square w-full rounded-[2px] ${cellColors[level]} transition-transform duration-150 hover:scale-125 cursor-pointer`}
                                title={level === 0 ? 'No contributions' : `${level * 3 + (seed % 4)} contributions`}
                              />
                            );
                          })}
                        </div>

                        {/* Authentic Bottom Legend Row */}
                        <div className="mt-2 flex items-center justify-between text-[10px]">
                          <span className={`font-medium ${subtext}`}>{activeGithub.badgeLabel}</span>
                          <div className={`flex items-center gap-1 font-medium ${subtext}`}>
                            <span>Less</span>
                            {[0, 1, 2, 3, 4].map((lvl) => {
                              const legendColors = dark
                                ? ['bg-[#161B22]', 'bg-[#0E4429]', 'bg-[#006D32]', 'bg-[#26A641]', 'bg-[#39D353]']
                                : ['bg-[#EBEDF0]', 'bg-[#9BE9A8]', 'bg-[#40C463]', 'bg-[#30A14E]', 'bg-[#216E39]'];
                              return <span key={lvl} className={`w-2.5 h-2.5 rounded-[2px] ${legendColors[lvl]}`} />;
                            })}
                            <span>More</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stack / Pinned Highlights Breakdown */}
                  <div className="space-y-2 text-xs mb-4">
                    <div className="flex flex-wrap justify-between items-center gap-1 font-mono text-[11px]">
                      <span className={subtext}>{activeGithub.stackLabel}</span>
                      <span className={`font-semibold truncate max-w-full ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
                        {activeGithub.stackSummary}
                      </span>
                    </div>
                    <div className={`flex h-2 rounded-full overflow-hidden gap-0.5 ${dark ? 'bg-slate-800/80' : 'bg-slate-200/80'}`}>
                      {activeGithub.segments.map((seg, idx) => (
                        <div
                          key={seg.label}
                          style={{ width: `${seg.pct}%` }}
                          className={`${seg.color} h-full transition-all duration-500 ${idx === 0 ? 'rounded-l-full' : ''} ${idx === activeGithub.segments.length - 1 ? 'rounded-r-full' : ''}`}
                          title={`${seg.label} (${seg.pct}%)`}
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-mono">
                      {activeGithub.segments.map((seg) => (
                        <span key={seg.label} className={`inline-flex items-center gap-1.5 ${subtext}`}>
                          <span className={`w-2 h-2 rounded-full ${seg.color}`} />
                          {seg.label} {seg.pct}%
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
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
          </motion.div>

          {/* 4. CORE COMPETENCIES & TECHNICAL SKILLS FILTER (HIDDEN ON MOBILE SCREEN DEVICES) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="hidden sm:block col-span-12 bento-card rounded-3xl p-6 md:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className={`text-xl font-bold font-syne ${heading}`}>
                  Core Competencies & Technical Skills
                </h3>
                <p className={`text-xs ${subtext}`}>Explore Abhishek's technical toolkit filtered by specialization</p>
              </div>

              {/* Filter Pills — styled to match the IDE card tab switcher */}
              <div className={`flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-lg sm:rounded-xl shrink-0 ${dark ? 'bg-[#0D1117] border border-[#30363D]' : 'bg-slate-200/70 border border-slate-300'}`}>
                {skillCategories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedSkillCategory(cat)}
                    className={`px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-mono whitespace-nowrap transition-all duration-200 ${selectedSkillCategory === cat
                      ? dark
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                        : 'bg-white text-sky-700 font-bold shadow-sm border border-sky-200'
                      : dark
                        ? 'text-[#8B949E] hover:text-white font-medium'
                        : 'text-slate-500 hover:text-slate-800 font-medium'
                      }`}
                  >
                    <span>{cat}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Filtered Skill Grid (1 col on mobile, 2 sm, 3 md, 4 lg) */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              <AnimatePresence>
                {filteredSkills.map((s) => (
                  <motion.div
                    key={s.name}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all hover:scale-[1.02] ${innerBg}`}
                  >
                    <div className="text-xl p-2.5 rounded-xl bg-slate-500/10 border border-slate-500/20 shrink-0">
                      {s.icon}
                    </div>
                    <div className="overflow-hidden">
                      <h4 className={`text-xs sm:text-sm font-bold truncate ${heading}`}>{s.name}</h4>
                      <span className={`text-[10px] block font-mono font-semibold ${dark ? 'text-cyan-400' : 'text-sky-600'}`}>
                        {s.level} • {s.category}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
