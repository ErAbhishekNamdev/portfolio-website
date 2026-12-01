import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import {
  FaEye,
  FaGithub,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
  FaLock,
  FaExternalLinkAlt,
  FaArrowRight,
  FaExpand,
  FaTimes,
} from 'react-icons/fa';
import { useTheme } from '../ThemeContext';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const projects = [
  {
    category: 'Healthcare & Telemedicine',
    title: 'MediBook',
    desc: 'A complete doctor appointment booking and digital prescription management platform with doctor search, specialty filters, verified profiles, and instant consultation scheduling.',
    features: [
      'Doctor search & specialty filtering',
      'Real-time appointment slot booking',
      'Digital prescription management',
      'Verified doctor profiles & rating system',
      'Patient consultation dashboard',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    color: '#00D4FF',
    lightColor: '#0284C7',
    image: '/project/projectimage1.png',
    live: 'https://docter-prescriptions.netlify.app/',
    github: 'https://github.com/BookDocter/frontend',
  },
  {
    category: 'Doctor Appointment Portal',
    title: 'Prescripto',
    desc: 'A modern medical consultation portal that connects patients with trusted healthcare specialists, offering seamless doctor discovery, slot booking, and profile management.',
    features: [
      'Browse trusted doctors by specialty',
      'Interactive appointment booking flow',
      'Responsive mobile & desktop UI',
      'Doctor profile & availability management',
      'Hassle-free consultation scheduling',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'REST API', 'Vite'],
    color: '#4F46E5',
    lightColor: '#4338CA',
    image: '/project/projectImage2.png',
    live: 'https://docter-prescriptions.netlify.app/',
    github: 'https://github.com/BookDocter/frontend',
  },
  {
    category: 'Food Delivery Platform',
    title: 'Tomato',
    desc: 'A vibrant online food ordering platform featuring interactive cuisine menus, dynamic food cart calculation, real-time checkout, and responsive restaurant dish exploration.',
    features: [
      'Interactive multi-cuisine menu with category filters',
      'Real-time cart calculation & state management',
      'User authentication & order placement flow',
      'Responsive restaurant interface optimized for mobile',
      'Visual dish showcase & culinary menu explorer',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    color: '#FF6347',
    lightColor: '#E11D48',
    image: '/project/projectimage3.png',
    live: '#',
    github: 'https://github.com/ErAbhishekNamdev',
  },
  {
    category: 'Mental Wellness & Health',
    title: 'MindLeap',
    desc: 'A holistic mental wellness web application providing guided mindfulness exercises, stress management pathways, therapy consultation scheduling, and wellness progress tracking.',
    features: [
      'Mindful meditation & stress reduction guides',
      'Therapist consultation & service booking',
      'Interactive client testimonials & wellness tracking',
      'Calming aesthetic with accessibility-first design',
      'Responsive modern layout with interactive animations',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    color: '#10B981',
    lightColor: '#059669',
    image: '/project/projectimage4.png',
    live: '#',
    github: 'https://github.com/ErAbhishekNamdev',
  },
  {
    category: 'EdTech & AI Learning Platform',
    title: 'Astra Academy',
    desc: 'An interactive tech learning platform combining project-based masterclasses with curated pattern-wise DSA sheets, coding arena practice, AI engineering hubs, and verified certifications.',
    features: [
      '50+ interactive courses & project-based masterclasses',
      'Curated pattern-wise DSA Sheet & coding Arena',
      'Course Domains & Interactive Learning Hubs',
      'Autonomous AI & Engineering tracks with certifications',
      'Responsive modern interface with live support widget',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    color: '#3B82F6',
    lightColor: '#2563EB',
    image: '/project/projectimage5.png',
    live: 'https://astra-learning-platform.netlify.app/',
    github: 'https://github.com/ErAbhishekNamdev',
  },
];

export default function Projects() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomProject, setZoomProject] = useState(null);
  const { dark } = useTheme();

  useEffect(() => {
    if (!zoomProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomProject]);

  const shellInnerBg = dark ? 'bg-[#0D1322]' : 'bg-white';
  const frameBg = dark ? 'bg-[#090D18] border-white/12' : 'bg-slate-50 border-slate-200/90';
  const subtext = dark ? 'text-slate-400' : 'text-slate-600';
  const heading = dark ? 'text-white' : 'text-slate-900';

  const handlePrev = () => {
    if (!swiperRef.current) return;
    const prevIdx = activeIndex === 0 ? projects.length - 1 : activeIndex - 1;
    swiperRef.current.slideTo(prevIdx);
  };

  const handleNext = () => {
    if (!swiperRef.current) return;
    const nextIdx = activeIndex === projects.length - 1 ? 0 : activeIndex + 1;
    swiperRef.current.slideTo(nextIdx);
  };

  return (
    <section id="projects" className={`relative py-24 px-4 section-spotlight transition-colors duration-300 ${dark ? 'bg-[#0A0F1C]' : 'bg-[#F4F6FB]'}`}>
      <div className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-2 sm:px-4 md:px-6 2xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10"
        >
          <span className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] tracking-[2.5px] uppercase font-semibold ${dark
            ? 'bg-[#00D4FF]/10 border-[#00D4FF]/25 text-[#00D4FF]'
            : 'bg-sky-50 border-sky-200 text-[#0284C7]'
            }`}>
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl 2xl:text-6xl font-bold mt-3 font-syne tracking-tight">
            <span className={heading}>Selected </span>
            <span className="gradient-text-cyan-purple">Projects</span>
          </h2>
          <p className={`mt-3 max-w-xl 2xl:max-w-2xl mx-auto text-sm 2xl:text-base ${subtext}`}>
            Production-ready web applications engineered with clean architecture, responsive interfaces, and high performance.
          </p>
        </motion.div>

        {/* Glass Segmented Dock: Interactive Tabs + Prev/Next Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div
            className={`inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border backdrop-blur-md ${dark
              ? 'bg-[#101729]/90 border-white/10'
              : 'bg-white/90 border-slate-200/90'
              }`}
          >
            {projects.map((proj, idx) => {
              const isActive = activeIndex === idx;
              const tabAccent = dark ? proj.color : proj.lightColor;
              const tabHasLive = Boolean(proj.live && proj.live !== '#');
              return (
                <button
                  key={proj.title}
                  type="button"
                  onClick={() => swiperRef.current?.slideTo(idx)}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors duration-200 ${isActive
                    ? dark
                      ? 'text-white'
                      : 'text-slate-950'
                    : dark
                      ? 'text-slate-400 hover:text-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectTabPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-xl border ${dark
                        ? 'bg-[#19233D] border-white/15'
                        : 'bg-slate-100/95 border-slate-300/80'
                        }`}
                      style={{ borderColor: `${tabAccent}55` }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full transition-transform duration-300 ${isActive ? 'scale-110' : 'opacity-65'}`}
                      style={{ backgroundColor: tabAccent }}
                    />
                    <span className="font-fira text-[11px] opacity-65">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{proj.title}</span>
                    {tabHasLive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                        title="Live Deployment Available"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className={`inline-flex items-center gap-1.5 p-1.5 rounded-full border ml-auto ${dark
              ? 'bg-[#101729]/90 border-white/10'
              : 'bg-white/90 border-slate-200/90'
              }`}
          >
            <button
              type="button"
              onClick={handlePrev}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${dark
                ? 'bg-white/[0.04] text-slate-200 hover:bg-[#00D4FF]/15 hover:text-[#00D4FF]'
                : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-[#0284C7]'
                }`}
              aria-label="Previous Project"
            >
              <FaChevronLeft size={11} />
            </button>
            <span className={`px-1.5 text-[11px] font-fira font-semibold ${subtext}`}>
              {String(activeIndex + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${dark
                ? 'bg-white/[0.04] text-slate-200 hover:bg-[#00D4FF]/15 hover:text-[#00D4FF]'
                : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-[#0284C7]'
                }`}
              aria-label="Next Project"
            >
              <FaChevronRight size={11} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={28}
          slidesPerView={1}
          pagination={{ clickable: true, dynamicBullets: true }}
          onSwiper={(s) => { swiperRef.current = s; }}
          onSlideChange={(s) => setActiveIndex(s.activeIndex)}
          className="pb-12"
        >
          {projects.map((p, i) => {
            const activeAccent = dark ? p.color : p.lightColor;
            const isLive = Boolean(p.live && p.live !== '#');
            const slideNum = String(i + 1).padStart(2, '0');
            const totalNum = String(projects.length).padStart(2, '0');
            const githubUrl = p.github && p.github !== '#' ? p.github : 'https://github.com/ErAbhishekNamdev';

            return (
              <SwiperSlide key={p.title}>
                {/* 1.5px Gradient Border Showcase Wrapper (zero external clipped shadow) */}
                <div
                  className="rounded-[26px] p-[1.5px]"
                  style={{
                    background: dark
                      ? `linear-gradient(135deg, ${activeAccent}55 0%, rgba(255,255,255,0.1) 45%, rgba(124,58,237,0.35) 100%)`
                      : `linear-gradient(135deg, ${activeAccent}45 0%, rgba(203,213,225,0.85) 50%, rgba(124,58,237,0.25) 100%)`,
                  }}
                >
                  <div className={`relative rounded-[24.5px] p-4 sm:p-6 lg:p-7 overflow-hidden transition-colors duration-300 ${shellInnerBg}`}>
                    {/* Contained Subtle Ambient Mesh Glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-28 -left-24 w-80 h-80 rounded-full blur-3xl ${dark ? 'opacity-15' : 'opacity-10'}`}
                      style={{ backgroundColor: activeAccent }}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-28 -right-20 w-72 h-72 rounded-full blur-3xl ${dark ? 'opacity-10' : 'opacity-[0.06]'}`}
                      style={{ backgroundColor: '#9B59FF' }}
                    />

                    {/* Subtle Micro Grid Pattern inside dark showcase */}
                    {dark && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.035]"
                        style={{
                          backgroundImage: 'radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)',
                          backgroundSize: '22px 22px',
                        }}
                      />
                    )}

                    <div className="relative z-10 grid lg:grid-cols-[1.28fr_1fr] xl:grid-cols-[1.32fr_1fr] gap-6 lg:gap-8 2xl:gap-10 items-center">
                      {/* Left Column — Premium Browser Mockup Window */}
                      <div
                        className={`relative w-full rounded-2xl overflow-hidden border group transition-colors duration-300 ${frameBg}`}
                        style={{
                          borderColor: dark ? 'rgba(255,255,255,0.12)' : 'rgba(226,232,240,0.95)',
                        }}
                      >
                        {/* Browser Chrome Header */}
                        <div
                          className={`flex items-center justify-between gap-2.5 px-3.5 sm:px-4 py-2.5 sm:py-3 border-b ${dark ? 'border-white/10 bg-[#0B101D]' : 'border-slate-200/80 bg-slate-50/90'
                            }`}
                        >
                          {/* Traffic lights */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56] inline-block" />
                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFBD2E] inline-block" />
                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F] inline-block" />
                          </div>

                          {/* Address Bar with Live Pill */}
                          <div
                            className={`flex-1 max-w-[260px] sm:max-w-[350px] flex items-center justify-between gap-2 px-3 py-1 rounded-lg border text-[11px] font-fira select-none ${dark
                              ? 'bg-black/40 border-white/10 text-slate-300'
                              : 'bg-white border-slate-200 text-slate-600'
                              }`}
                          >
                            <span className="flex items-center gap-1.5 min-w-0">
                              <FaLock className="text-[9px] text-emerald-500 shrink-0" />
                              <span className="truncate">
                                {isLive
                                  ? p.live.replace('https://', '').replace(/\/$/, '')
                                  : `${p.title.toLowerCase()}.dev`}
                              </span>
                            </span>
                            {isLive ? (
                              <span className="inline-flex items-center gap-1 shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wider uppercase bg-emerald-500/15 text-emerald-500">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Live
                              </span>
                            ) : (
                              <span className={`shrink-0 text-[9px] font-bold tracking-wider uppercase opacity-60 ${subtext}`}>
                                UI
                              </span>
                            )}
                          </div>

                          {/* Header Actions: Fullscreen Preview + External Link */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setZoomProject(p)}
                              title="Expand Screenshot"
                              aria-label={`Expand ${p.title} preview`}
                              className={`p-1.5 rounded-md transition-colors ${dark
                                ? 'text-slate-400 hover:text-white hover:bg-white/10'
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/70'
                                }`}
                            >
                              <FaExpand className="text-[11px]" />
                            </button>
                            <a
                              href={isLive ? p.live : githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={isLive ? 'Open Live Site' : 'Open GitHub Repository'}
                              aria-label={isLive ? `Open ${p.title} live site` : `Open ${p.title} repository`}
                              className={`p-1.5 rounded-md transition-colors ${dark
                                ? 'text-slate-400 hover:text-[#00D4FF] hover:bg-white/10'
                                : 'text-slate-500 hover:text-[#0284C7] hover:bg-slate-200/70'
                                }`}
                            >
                              <FaExternalLinkAlt className="text-[11px]" />
                            </a>
                          </div>
                        </div>

                        {/* Edge-to-Edge Screenshot Viewport */}
                        <a
                          href={isLive ? p.live : githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`block w-full relative overflow-hidden ${dark ? 'bg-[#090D18]' : 'bg-slate-100'}`}
                        >
                          <img
                            src={p.image}
                            alt={p.title}
                            className="w-full h-auto block select-none transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                            decoding="async"
                          />

                          {/* Refined Hover Action Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 pointer-events-none">
                            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/85 text-white text-xs font-semibold border border-white/15 backdrop-blur-md">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeAccent }} />
                              {p.title}
                            </span>
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/90 text-cyan-300 text-xs font-bold border border-cyan-400/40 backdrop-blur-md transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                              <FaEye className="text-xs" />
                              {isLive ? 'Open Live Preview' : 'View Source Code'}
                            </span>
                          </div>
                        </a>
                      </div>

                      {/* Right Column — Structured Editorial Details */}
                      <div className="w-full">
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <span
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold"
                            style={{
                              backgroundColor: `${activeAccent}15`,
                              borderColor: `${activeAccent}40`,
                              color: activeAccent,
                            }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: activeAccent }} />
                            <span>{p.category}</span>
                          </span>
                          <span className={`text-xs font-fira font-semibold px-2.5 py-1 rounded-md border ${dark
                            ? 'bg-white/[0.03] border-white/10 text-slate-300'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                            }`}>
                            {slideNum} / {totalNum}
                          </span>
                        </div>

                        <h3 className={`text-2xl sm:text-3xl lg:text-[32px] font-bold font-syne tracking-tight mb-2 ${heading}`}>
                          {p.title}
                        </h3>
                        <div
                          className="w-14 h-[3px] rounded-full mb-3.5"
                          style={{ background: `linear-gradient(90deg, ${activeAccent}, #9B59FF, transparent)` }}
                        />

                        <p className={`text-[13.5px] sm:text-sm leading-relaxed mb-4 ${subtext}`}>{p.desc}</p>

                        {/* Frosted Key Highlights Container */}
                        <div
                          className={`rounded-2xl border p-3.5 sm:p-4 mb-4 ${dark
                            ? 'bg-white/[0.025] border-white/[0.08]'
                            : 'bg-slate-50/85 border-slate-200/80'
                            }`}
                        >
                          <p className={`text-[11px] font-bold tracking-[2px] uppercase mb-2.5 ${subtext}`}>
                            Key Highlights
                          </p>
                          <ul className="space-y-1.5">
                            {p.features.map((f) => (
                              <li key={f} className={`flex items-start gap-2.5 text-[13px] font-medium ${heading}`}>
                                <FaCheckCircle className="mt-1 text-xs shrink-0" style={{ color: activeAccent }} />
                                <span className="leading-snug">{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Stack Pills */}
                        <div className="mb-5">
                          <p className={`text-[11px] font-bold tracking-[2px] uppercase mb-2 ${subtext}`}>
                            Tech Stack
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {p.stack.map((s) => (
                              <span
                                key={s}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] sm:text-xs font-fira font-medium transition-colors ${dark
                                  ? 'bg-[#090D18] border-white/10 text-slate-200 hover:border-white/25'
                                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                                  }`}
                              >
                                <span className="w-1.5 h-1.5 rounded-full opacity-80" style={{ backgroundColor: activeAccent }} />
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Balanced Action Buttons */}
                        <div className="flex flex-wrap items-center gap-3">
                          {isLive ? (
                            <a
                              href={p.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`group/btn relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${dark
                                ? 'bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#818CF8] text-slate-950 font-bold'
                                : 'bg-gradient-to-r from-[#0284C7] to-[#7C3AED] text-white hover:opacity-95'
                                }`}
                            >
                              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[120%] group-hover/btn:translate-x-[120%] transition-transform duration-700 ease-out pointer-events-none" />
                              <FaEye className="relative z-10 text-xs" />
                              <span className="relative z-10">Live Demo</span>
                              <FaArrowRight className="relative z-10 text-[11px] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setZoomProject(p)}
                              className={`group/btn relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${dark
                                ? 'bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#818CF8] text-slate-950 font-bold'
                                : 'bg-gradient-to-r from-[#0284C7] to-[#7C3AED] text-white hover:opacity-95'
                                }`}
                            >
                              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[120%] group-hover/btn:translate-x-[120%] transition-transform duration-700 ease-out pointer-events-none" />
                              <FaExpand className="relative z-10 text-xs" />
                              <span className="relative z-10">Full Preview</span>
                              <FaArrowRight className="relative z-10 text-[11px] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                            </button>
                          )}

                          <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${dark
                              ? 'border-white/15 bg-[#090D18] text-slate-200 hover:border-white/40 hover:bg-white/10'
                              : 'border-slate-300 text-slate-800 bg-slate-50 hover:border-slate-400 hover:bg-slate-100'
                              }`}
                          >
                            <FaGithub /> Source Code
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/* Fullscreen Screenshot Lightbox Modal */}
      <AnimatePresence>
        {zoomProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-5xl rounded-2xl border overflow-hidden ${dark
                ? 'bg-[#0D1322] border-white/15'
                : 'bg-white border-slate-200'
                }`}
            >
              <div className={`flex items-center justify-between gap-3 px-4 py-3 border-b ${dark ? 'border-white/10 bg-[#090D18]' : 'border-slate-200 bg-slate-50'}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: dark ? zoomProject.color : zoomProject.lightColor }}
                  />
                  <span className={`font-syne font-bold text-sm sm:text-base truncate ${heading}`}>
                    {zoomProject.title}
                  </span>
                  <span className={`hidden sm:inline text-xs ${subtext}`}>— {zoomProject.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomProject(null)}
                  aria-label="Close Preview"
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${dark
                    ? 'border-white/15 text-slate-300 hover:text-white hover:bg-white/10'
                    : 'border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-200/70'
                    }`}
                >
                  <FaTimes size={13} />
                </button>
              </div>
              <div className="max-h-[82vh] overflow-auto">
                <img
                  src={zoomProject.image}
                  alt={zoomProject.title}
                  className="w-full h-auto block select-none"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
